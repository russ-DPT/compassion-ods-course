"use client"

import { useState, useRef } from "react"
import type { Course } from "@/lib/course-data"
import { Sparkles, Upload, X, FileText, AlertCircle } from "lucide-react"

interface Props {
  open: boolean
  onClose: () => void
  onImport: (course: Course) => void
}

export function AIImportDialog({ open, onClose, onImport }: Props) {
  const [text, setText] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [fileName, setFileName] = useState("")
  const fileRef = useRef<HTMLInputElement>(null)

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setFileName(file.name)
    try {
      const content = await file.text()
      setText(content)
    } catch {
      setError("Could not read that file. Try pasting the text directly.")
    }
    if (fileRef.current) fileRef.current.value = ""
  }

  async function handleSubmit() {
    if (!text.trim()) return
    setLoading(true)
    setError("")
    try {
      const res = await fetch("/api/import-course", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text.trim() }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Import failed")
      if (!data.course) throw new Error("No course data returned")
      onImport(data.course)
      setText("")
      setFileName("")
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Try again.")
    } finally {
      setLoading(false)
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 backdrop-blur-sm">
      <div className="relative mx-4 flex max-h-[85vh] w-full max-w-2xl flex-col rounded-xl border border-border bg-card shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent" />
            <h2 className="text-lg font-bold text-foreground">AI Course Import</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground disabled:opacity-50"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
            Paste your course content below -- notes, outlines, syllabi, or any text
            describing what the course should cover. AI will parse it into a fully
            structured course with modules, sections, and all 8 tabs populated.
          </p>

          {/* File upload */}
          <label className="mb-3 flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-border px-4 py-3 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary">
            <Upload className="h-4 w-4 shrink-0" />
            {fileName ? (
              <span className="flex items-center gap-1.5">
                <FileText className="h-4 w-4" />
                {fileName}
              </span>
            ) : (
              "Upload a .txt or .md file"
            )}
            <input
              ref={fileRef}
              type="file"
              accept=".txt,.md,.text"
              onChange={handleFileUpload}
              className="sr-only"
            />
          </label>

          {/* Text area */}
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={`Example:

Course: Transforming Instructional Practice
A course for educators on evidence-based teaching.

Module 1: Foundations of Effective Teaching
- What makes teaching effective?
- The role of reflection in professional growth

Module 2: Designing for Understanding
- Backward design principles
- Creating meaningful assessments

... (paste as much detail as you have)`}
            rows={14}
            disabled={loading}
            className="w-full rounded-lg border border-input bg-background px-3 py-3 font-mono text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring disabled:opacity-50"
          />

          <p className="mt-2 text-xs text-muted-foreground">
            {text.length.toLocaleString()} characters
            {text.length > 0 && text.length < 50 && " -- add more detail for better results"}
          </p>

          {error && (
            <div className="mt-3 flex items-start gap-2 rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              {error}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border px-6 py-4">
          <p className="text-xs text-muted-foreground">
            Uses OpenAI to structure your content. May take 15-30 seconds.
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading || text.trim().length < 20}
              className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
                  Parsing with AI...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Import with AI
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
