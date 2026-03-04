"use client"

import { useState } from "react"
import { CourseEditor } from "@/components/admin/course-editor"
import { EnrollmentList } from "@/components/admin/enrollment-list"
import { CompletionReport } from "@/components/admin/completion-report"
import { Users, Award } from "lucide-react"

type Tab = "editor" | "enrollments" | "completions"

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>("editor")

  return (
    <div className="min-h-screen bg-background">
      {tab === "editor" ? (
        <CourseEditor />
      ) : (
        <div className="mx-auto max-w-5xl px-6 py-8">
          <div className="mb-6 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTab("editor")}
              className="rounded-md border border-border px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted"
            >
              Back to Editor
            </button>
          </div>

          {/* Report tab bar */}
          <div className="mb-4 flex items-center gap-1 border-b border-border">
            <button
              type="button"
              onClick={() => setTab("enrollments")}
              className={`flex items-center gap-1.5 border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${
                tab === "enrollments"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <Users className="h-4 w-4" />
              Enrollments
            </button>
            <button
              type="button"
              onClick={() => setTab("completions")}
              className={`flex items-center gap-1.5 border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${
                tab === "completions"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <Award className="h-4 w-4" />
              Completions
            </button>
          </div>

          {tab === "enrollments" ? <EnrollmentList /> : <CompletionReport />}
        </div>
      )}

      {/* Show Reports link when in editor */}
      {tab === "editor" && (
        <div className="mx-auto max-w-5xl px-6 pb-8">
          <button
            type="button"
            onClick={() => setTab("enrollments")}
            className="flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Users className="h-4 w-4" />
            View Enrollments &amp; Completions
          </button>
        </div>
      )}
    </div>
  )
}
