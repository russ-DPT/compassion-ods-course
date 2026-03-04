"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import type { Course, Module, CEUApproval } from "@/lib/course-data"
import { demoCourse } from "@/lib/course-data"
import type { JourneyStage } from "@/lib/course-data"
import {
  emptyCourse,
  emptyModule,
  emptyJourneyStages,
  loadEditorData,
  saveEditorData,
  exportAsJSON,
  courseToTypeScript,
  importFromJSON,
} from "@/lib/editor-utils"
import { ModuleEditor } from "./module-editor"
import { AIImportDialog } from "./ai-import-dialog"
import Link from "next/link"
import {
  Download,
  Upload,
  ClipboardCopy,
  Plus,
  Trash2,
  ChevronDown,
  Save,
  AlertCircle,
  ArrowLeft,
  Rocket,
  CheckCircle,
  Sparkles,
} from "lucide-react"

export function CourseEditor() {
  const [course, setCourse] = useState<Course>(emptyCourse)
  const [loaded, setLoaded] = useState(false)
  const [activeModule, setActiveModule] = useState<number>(0)
  const [copied, setCopied] = useState(false)
  const [importError, setImportError] = useState("")
  const [aiImportOpen, setAiImportOpen] = useState(false)
  const [publishing, setPublishing] = useState(false)
  const [publishStatus, setPublishStatus] = useState<{ ok: boolean; msg: string } | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  // Load from localStorage on mount
  useEffect(() => {
    const saved = loadEditorData()
    if (saved) setCourse(saved)
    setLoaded(true)
  }, [])

  // Auto-save on change (debounced)
  const saveTimeout = useRef<ReturnType<typeof setTimeout>>()
  const debouncedSave = useCallback(
    (data: Course) => {
      if (saveTimeout.current) clearTimeout(saveTimeout.current)
      saveTimeout.current = setTimeout(() => saveEditorData(data), 500)
    },
    []
  )

  function updateCourse(updates: Partial<Course>) {
    const updated = { ...course, ...updates }
    setCourse(updated)
    debouncedSave(updated)
  }

  function updateModule(index: number, mod: Module) {
    const modules = [...course.modules]
    modules[index] = mod
    updateCourse({ modules })
  }

  function addModule() {
    const modules = [...course.modules, emptyModule(course.modules.length)]
    updateCourse({ modules })
    setActiveModule(modules.length - 1)
  }

  function removeModule(index: number) {
    if (course.modules.length <= 1) return
    const modules = course.modules.filter((_, i) => i !== index)
    updateCourse({ modules })
    if (activeModule >= modules.length) setActiveModule(modules.length - 1)
  }

  function updateJourneyStage(index: number, updates: Partial<JourneyStage>) {
    const stages = [...(course.journeyStages || emptyJourneyStages())]
    stages[index] = { ...stages[index], ...updates }
    updateCourse({ journeyStages: stages })
  }

  function addJourneyStage() {
    const stages = [...(course.journeyStages || emptyJourneyStages())]
    stages.push({ label: "", description: "", position: 50 })
    updateCourse({ journeyStages: stages })
  }

  function removeJourneyStage(index: number) {
    const stages = (course.journeyStages || []).filter((_, i) => i !== index)
    updateCourse({ journeyStages: stages })
  }

  function updateCEU(index: number, updates: Partial<CEUApproval>) {
    const cc = course.certificateConfig ?? { instructorName: "", instructorSignatureUrl: "", directorName: "", directorSignatureUrl: "" }
    const approvals = [...(cc.ceuApprovals || [])]
    approvals[index] = { ...approvals[index], ...updates }
    updateCourse({ certificateConfig: { ...cc, ceuApprovals: approvals } })
  }

  function addCEU() {
    const cc = course.certificateConfig ?? { instructorName: "", instructorSignatureUrl: "", directorName: "", directorSignatureUrl: "" }
    const approvals = [...(cc.ceuApprovals || []), { profession: "", state: "", hours: 0, approvalNumber: "" }]
    updateCourse({ certificateConfig: { ...cc, ceuApprovals: approvals } })
  }

  function removeCEU(index: number) {
    const cc = course.certificateConfig ?? { instructorName: "", instructorSignatureUrl: "", directorName: "", directorSignatureUrl: "" }
    const approvals = (cc.ceuApprovals || []).filter((_, i) => i !== index)
    updateCourse({ certificateConfig: { ...cc, ceuApprovals: approvals } })
  }

  function handleAIImport(imported: Course) {
    setCourse(imported)
    saveEditorData(imported)
    setActiveModule(0)
  }

  function handleLoadDemo() {
    setCourse(structuredClone(demoCourse))
    saveEditorData(structuredClone(demoCourse))
    setActiveModule(0)
  }

  async function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setImportError("")
    try {
      const data = await importFromJSON(file)
      setCourse(data)
      saveEditorData(data)
      setActiveModule(0)
    } catch (err) {
      setImportError(err instanceof Error ? err.message : "Failed to parse JSON file.")
    }
    // Reset file input
    if (fileRef.current) fileRef.current.value = ""
  }

  async function handlePublish() {
    setPublishing(true)
    setPublishStatus(null)
    try {
      const res = await fetch("/api/course", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ course }),
      })
      if (!res.ok) {
        let detail = `HTTP ${res.status}`
        try {
          const errData = await res.json()
          detail = errData.error || detail
        } catch { /* ignore parse error */ }
        throw new Error(detail)
      }
      const data = await res.json()
      setPublishStatus({ ok: true, msg: `Published at ${new Date(data.publishedAt).toLocaleTimeString()}` })
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Publish failed"
      setPublishStatus({ ok: false, msg })
    } finally {
      setPublishing(false)
    }
  }

  function handleCopyTS() {
    const ts = courseToTypeScript(course)
    navigator.clipboard.writeText(ts)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!loaded) {
    return (
      <div className="flex h-64 items-center justify-center text-muted-foreground">
        Loading editor...
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl">
      {/* Top bar */}
      <header className="sticky top-0 z-20 border-b border-border bg-background/95 px-4 py-3 backdrop-blur-sm sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-1 rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Back to course"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <h1 className="text-lg font-bold text-foreground">Course Editor</h1>
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
              {course.modules.length} module{course.modules.length !== 1 ? "s" : ""}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setAiImportOpen(true)}
              className="flex items-center gap-1.5 rounded-lg border border-accent/50 bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent-foreground transition-colors hover:bg-accent/20"
            >
              <Sparkles className="h-3.5 w-3.5 text-accent" /> AI Import
            </button>
            <label className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted">
              <Upload className="h-3.5 w-3.5" /> Import JSON
              <input
                ref={fileRef}
                type="file"
                accept=".json"
                onChange={handleImport}
                className="sr-only"
              />
            </label>
            <button
              type="button"
              onClick={() => exportAsJSON(course)}
              className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
            >
              <Download className="h-3.5 w-3.5" /> Export JSON
            </button>
            <button
              type="button"
              onClick={handleCopyTS}
              className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
            >
              <ClipboardCopy className="h-3.5 w-3.5" />
              {copied ? "Copied!" : "Copy as TypeScript"}
            </button>
            <button
              type="button"
              onClick={handlePublish}
              disabled={publishing}
              className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
            >
              {publishing ? (
                <>
                  <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
                  Publishing...
                </>
              ) : (
                <>
                  <Rocket className="h-3.5 w-3.5" />
                  Publish to Live Site
                </>
              )}
            </button>
          </div>
        </div>
        {importError && (
          <div className="mt-2 flex items-center gap-2 rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {importError}
          </div>
        )}
        {publishStatus && (
          <div
            className={`mt-2 flex items-center gap-2 rounded-lg px-3 py-2 text-xs ${
              publishStatus.ok
                ? "bg-chart-3/10 text-chart-3"
                : "bg-destructive/10 text-destructive"
            }`}
          >
            {publishStatus.ok ? (
              <CheckCircle className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            {publishStatus.msg}
            {publishStatus.ok && (
              <span className="ml-1 text-muted-foreground">
                -- Live site will update on next page load.
              </span>
            )}
          </div>
        )}
      </header>

      <div className="flex flex-col lg:flex-row">
        {/* Sidebar -- Module navigation */}
        <nav className="shrink-0 border-b border-border bg-card p-4 lg:w-64 lg:border-b-0 lg:border-r lg:p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Modules
            </h2>
            <button
              type="button"
              onClick={addModule}
              className="flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </button>
          </div>
          <button
            type="button"
            onClick={handleLoadDemo}
            className="mb-3 w-full rounded-lg border border-dashed border-border px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Load Demo Course
          </button>
          <div className="space-y-1">
            {course.modules.map((mod, mi) => (
              <div key={mi} className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setActiveModule(mi)}
                  className={`flex-1 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                    activeModule === mi
                      ? "bg-primary/10 font-medium text-primary"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  <span className="text-xs text-muted-foreground">Module {mi + 1}</span>
                  <br />
                  {mod.title || "(untitled)"}
                </button>
                <button
                  type="button"
                  onClick={() => removeModule(mi)}
                  disabled={course.modules.length <= 1}
                  className="shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive disabled:opacity-30"
                  aria-label="Remove module"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </nav>

        {/* Main editor area */}
        <main className="flex-1 p-4 sm:p-6">
          {/* Course-level fields */}
          <details open className="mb-6 rounded-lg border border-border">
            <summary className="flex cursor-pointer items-center gap-2 px-4 py-3 text-sm font-semibold text-foreground">
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
              Course Details
            </summary>
            <div className="border-t border-border px-4 py-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">
                    Course Title
                  </label>
                  <input
                    value={course.title}
                    onChange={(e) => updateCourse({ title: e.target.value })}
                    placeholder="e.g. Transforming Instructional Practice"
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">
                    Subtitle
                  </label>
                  <input
                    value={course.subtitle}
                    onChange={(e) => updateCourse({ subtitle: e.target.value })}
                    placeholder="e.g. A Professional Development Journey"
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">
                    Description
                  </label>
                  <textarea
                    value={course.description}
                    onChange={(e) => updateCourse({ description: e.target.value })}
                    rows={3}
                    placeholder="Big-picture description of the course..."
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">
                    Hero Image URL
                  </label>
                  <input
                    value={course.heroImage}
                    onChange={(e) => updateCourse({ heroImage: e.target.value })}
                    placeholder="/images/course-hero.jpg"
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">
                    Course ID
                  </label>
                  <input
                    value={course.id}
                    onChange={(e) => updateCourse({ id: e.target.value })}
                    placeholder="course-1"
                    className="w-40 rounded-lg border border-input bg-background px-3 py-2 font-mono text-xs text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                  />
                </div>
              </div>

              {/* Certificate Settings */}
              <div className="mt-6 border-t border-border pt-4">
                <label className="mb-3 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Certificate Settings
                </label>
                <p className="mb-3 text-xs text-muted-foreground">
                  Configure who appears on the completion certificate. Leave a name blank to remove that role from the certificate.
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-muted-foreground">
                      Course Instructor Name
                    </label>
                    <input
                      value={course.certificateConfig?.instructorName ?? ""}
                      onChange={(e) =>
                        updateCourse({
                          certificateConfig: {
                            ...(course.certificateConfig ?? { instructorName: "", instructorSignatureUrl: "", directorName: "", directorSignatureUrl: "" }),
                            instructorName: e.target.value,
                          },
                        })
                      }
                      placeholder="e.g. Dr. Jane Smith, PhD"
                      className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-muted-foreground">
                      Instructor Signature Image URL
                    </label>
                    <input
                      value={course.certificateConfig?.instructorSignatureUrl ?? ""}
                      onChange={(e) =>
                        updateCourse({
                          certificateConfig: {
                            ...(course.certificateConfig ?? { instructorName: "", instructorSignatureUrl: "", directorName: "", directorSignatureUrl: "" }),
                            instructorSignatureUrl: e.target.value,
                          },
                        })
                      }
                      placeholder="https://..."
                      className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-muted-foreground">
                      Program Director Name
                    </label>
                    <input
                      value={course.certificateConfig?.directorName ?? ""}
                      onChange={(e) =>
                        updateCourse({
                          certificateConfig: {
                            ...(course.certificateConfig ?? { instructorName: "", instructorSignatureUrl: "", directorName: "", directorSignatureUrl: "" }),
                            directorName: e.target.value,
                          },
                        })
                      }
                      placeholder="e.g. Dr. John Doe, EdD"
                      className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-muted-foreground">
                      Director Signature Image URL
                    </label>
                    <input
                      value={course.certificateConfig?.directorSignatureUrl ?? ""}
                      onChange={(e) =>
                        updateCourse({
                          certificateConfig: {
                            ...(course.certificateConfig ?? { instructorName: "", instructorSignatureUrl: "", directorName: "", directorSignatureUrl: "" }),
                            directorSignatureUrl: e.target.value,
                          },
                        })
                      }
                      placeholder="https://..."
                      className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                    />
                  </div>
                </div>
                {/* Preview of signatures */}
                <div className="mt-3 flex gap-6">
                  {course.certificateConfig?.instructorSignatureUrl && (
                    <div className="flex flex-col items-center gap-1">
                      <p className="text-[10px] text-muted-foreground">Instructor Preview</p>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={course.certificateConfig.instructorSignatureUrl}
                        alt="Instructor signature preview"
                        className="h-10 w-auto rounded border border-border bg-white p-1"
                      />
                    </div>
                  )}
                  {course.certificateConfig?.directorSignatureUrl && (
                    <div className="flex flex-col items-center gap-1">
                      <p className="text-[10px] text-muted-foreground">Director Preview</p>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={course.certificateConfig.directorSignatureUrl}
                        alt="Director signature preview"
                        className="h-10 w-auto rounded border border-border bg-white p-1"
                      />
                    </div>
                  )}
                </div>

                {/* Certificate Logo */}
                <div className="mt-4">
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">
                    Certificate Logo URL (transparent PNG recommended)
                  </label>
                  <input
                    value={course.certificateConfig?.logoUrl ?? ""}
                    onChange={(e) =>
                      updateCourse({
                        certificateConfig: {
                          ...(course.certificateConfig ?? { instructorName: "", instructorSignatureUrl: "", directorName: "", directorSignatureUrl: "" }),
                          logoUrl: e.target.value,
                        },
                      })
                    }
                    placeholder="https://..."
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                  />
                  {course.certificateConfig?.logoUrl && (
                    <div className="mt-2 flex items-center gap-2">
                      <p className="text-[10px] text-muted-foreground">Logo Preview:</p>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={course.certificateConfig.logoUrl}
                        alt="Certificate logo preview"
                        className="h-12 w-auto rounded border border-border bg-white p-1"
                      />
                    </div>
                  )}
                </div>

                {/* CEU Approvals */}
                <div className="mt-4 border-t border-border pt-4">
                  <div className="mb-3 flex items-center justify-between">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Continuing Education (CEU) Approvals
                    </label>
                    <button
                      type="button"
                      onClick={addCEU}
                      className="flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add CEU
                    </button>
                  </div>
                  <p className="mb-3 text-xs text-muted-foreground">
                    Add continuing education unit approvals that will appear on the certificate. Include profession, state/scope, contact hours, and approval number.
                  </p>
                  <div className="space-y-3">
                    {(course.certificateConfig?.ceuApprovals || []).map((ceu, ci) => (
                      <div key={ci} className="flex items-start gap-2 rounded-lg border border-border bg-card p-3">
                        <div className="flex-1 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                          <input
                            value={ceu.profession}
                            onChange={(e) => updateCEU(ci, { profession: e.target.value })}
                            placeholder="Profession (e.g. Physical Therapy)"
                            className="rounded-md border border-input bg-background px-2 py-1.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                          />
                          <input
                            value={ceu.state}
                            onChange={(e) => updateCEU(ci, { state: e.target.value })}
                            placeholder="State / Scope (e.g. Florida, National)"
                            className="rounded-md border border-input bg-background px-2 py-1.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                          />
                          <input
                            type="number"
                            min={0}
                            step={0.5}
                            value={ceu.hours}
                            onChange={(e) => updateCEU(ci, { hours: Number(e.target.value) })}
                            placeholder="Hours"
                            className="rounded-md border border-input bg-background px-2 py-1.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                          />
                          <input
                            value={ceu.approvalNumber ?? ""}
                            onChange={(e) => updateCEU(ci, { approvalNumber: e.target.value })}
                            placeholder="Approval # (optional)"
                            className="rounded-md border border-input bg-background px-2 py-1.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => removeCEU(ci)}
                          className="mt-1 shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                          aria-label="Remove CEU approval"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                    {(!course.certificateConfig?.ceuApprovals || course.certificateConfig.ceuApprovals.length === 0) && (
                      <p className="text-xs text-muted-foreground italic">No CEU approvals added. Certificate will not show a CEU section.</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Journey Arc Stages */}
              <div className="mt-6 border-t border-border pt-4">
                <div className="mb-3 flex items-center justify-between">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Learning Journey Stages
                  </label>
                  <button
                    type="button"
                    onClick={addJourneyStage}
                    className="flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Stage
                  </button>
                </div>
                <p className="mb-3 text-xs text-muted-foreground">
                  Define the stages of the learning journey shown on the landing page. Position controls vertical placement on the arc (0 = top/comfort, 100 = bottom/challenge).
                </p>
                <div className="space-y-3">
                  {(course.journeyStages || []).map((stage, si) => (
                    <div key={si} className="flex items-start gap-2 rounded-lg border border-border bg-card p-3">
                      <div className="flex-1 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_2fr_80px]">
                        <input
                          value={stage.label}
                          onChange={(e) => updateJourneyStage(si, { label: e.target.value })}
                          placeholder="Stage label"
                          className="rounded-md border border-input bg-background px-2 py-1.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                        />
                        <input
                          value={stage.description}
                          onChange={(e) => updateJourneyStage(si, { description: e.target.value })}
                          placeholder="Description of this stage..."
                          className="rounded-md border border-input bg-background px-2 py-1.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                        />
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={stage.position}
                          onChange={(e) => updateJourneyStage(si, { position: Number(e.target.value) })}
                          className="rounded-md border border-input bg-background px-2 py-1.5 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeJourneyStage(si)}
                        className="mt-1 shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                        aria-label="Remove stage"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </details>

          {/* Active module editor */}
          {course.modules[activeModule] && (
            <div>
              <h3 className="mb-4 text-base font-bold text-foreground">
                Module {activeModule + 1}: {course.modules[activeModule].title || "(untitled)"}
              </h3>
              <ModuleEditor
                module={course.modules[activeModule]}
                moduleIndex={activeModule}
                onChange={(mod) => updateModule(activeModule, mod)}
              />
            </div>
          )}

          {/* Auto-save indicator */}
          <div className="mt-8 flex items-center gap-1.5 text-xs text-muted-foreground">
            <Save className="h-3.5 w-3.5" />
            Changes auto-saved to browser
          </div>
        </main>
      </div>

      <AIImportDialog
        open={aiImportOpen}
        onClose={() => setAiImportOpen(false)}
        onImport={handleAIImport}
      />
    </div>
  )
}
