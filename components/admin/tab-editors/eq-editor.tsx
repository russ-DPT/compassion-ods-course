"use client"

import type { EssentialQuestionsTab } from "@/lib/course-data"
import { Plus, X } from "lucide-react"

interface Props {
  data: EssentialQuestionsTab
  onChange: (data: EssentialQuestionsTab) => void
}

export function EQEditor({ data, onChange }: Props) {
  function updateOverview(overview: string) {
    onChange({ ...data, overview })
  }

  function updateQuestion(index: number, value: string) {
    const questions = [...data.questions]
    questions[index] = value
    onChange({ ...data, questions })
  }

  function addQuestion() {
    onChange({ ...data, questions: [...data.questions, ""] })
  }

  function removeQuestion(index: number) {
    if (data.questions.length <= 1) return
    onChange({ ...data, questions: data.questions.filter((_, i) => i !== index) })
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium text-foreground">Overview</label>
        <textarea
          value={data.overview}
          onChange={(e) => updateOverview(e.target.value)}
          rows={3}
          placeholder="Brief overview of the guiding questions for this section..."
          className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">Questions</label>
        <div className="space-y-2">
          {data.questions.map((q, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="mt-2.5 text-xs font-medium text-muted-foreground">{i + 1}.</span>
              <textarea
                value={q}
                onChange={(e) => updateQuestion(i, e.target.value)}
                rows={2}
                placeholder="Enter a guiding question..."
                className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
              />
              <button
                type="button"
                onClick={() => removeQuestion(i)}
                disabled={data.questions.length <= 1}
                className="mt-2 shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-30"
                aria-label="Remove question"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addQuestion}
          className="mt-2 flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
        >
          <Plus className="h-3.5 w-3.5" /> Add Question
        </button>
      </div>
    </div>
  )
}
