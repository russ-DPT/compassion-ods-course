"use client"

import type { AssessmentTab, AssessmentQuestion } from "@/lib/course-data"
import { emptyQuestion } from "@/lib/editor-utils"
import { Plus, X, CircleDot } from "lucide-react"

interface Props {
  data: AssessmentTab
  onChange: (data: AssessmentTab) => void
}

export function AssessmentEditor({ data, onChange }: Props) {
  function updateQuestion(index: number, q: AssessmentQuestion) {
    const questions = [...data.questions]
    questions[index] = q
    onChange({ ...data, questions })
  }

  function addQuestionItem() {
    onChange({ ...data, questions: [...data.questions, emptyQuestion()] })
  }

  function removeQuestion(index: number) {
    if (data.questions.length <= 1) return
    onChange({ ...data, questions: data.questions.filter((_, i) => i !== index) })
  }

  function updateOption(qi: number, oi: number, value: string) {
    const q = { ...data.questions[qi], options: [...data.questions[qi].options] }
    q.options[oi] = value
    updateQuestion(qi, q)
  }

  function addOption(qi: number) {
    const q = { ...data.questions[qi], options: [...data.questions[qi].options, ""] }
    updateQuestion(qi, q)
  }

  function removeOption(qi: number, oi: number) {
    const q = { ...data.questions[qi] }
    if (q.options.length <= 2) return
    q.options = q.options.filter((_, i) => i !== oi)
    if (q.correctIndex >= q.options.length) q.correctIndex = 0
    updateQuestion(qi, q)
  }

  return (
    <div className="space-y-6">
      {/* Settings */}
      <div className="flex flex-wrap gap-4">
        <div>
          <label className="mb-1 block text-xs font-medium text-foreground">
            Passing Score (%)
          </label>
          <input
            type="number"
            min={1}
            max={100}
            value={data.passingScore}
            onChange={(e) => onChange({ ...data, passingScore: Number(e.target.value) })}
            className="w-24 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-foreground">
            Max Attempts
          </label>
          <input
            type="number"
            min={1}
            max={10}
            value={data.maxAttempts}
            onChange={(e) => onChange({ ...data, maxAttempts: Number(e.target.value) })}
            className="w-24 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>
      </div>

      {/* Questions */}
      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">Questions</label>
        <div className="space-y-4">
          {data.questions.map((q, qi) => (
            <div key={q.id} className="rounded-lg border border-border bg-card p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Question {qi + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removeQuestion(qi)}
                  disabled={data.questions.length <= 1}
                  className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-30"
                  aria-label="Remove question"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <textarea
                value={q.question}
                onChange={(e) => updateQuestion(qi, { ...q, question: e.target.value })}
                rows={2}
                placeholder="Enter the question..."
                className="mb-3 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
              />

              <div className="mb-3 space-y-2">
                <span className="text-xs font-medium text-muted-foreground">
                  Options (select the correct answer)
                </span>
                {q.options.map((opt, oi) => (
                  <div key={oi} className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateQuestion(qi, { ...q, correctIndex: oi })}
                      className={`shrink-0 rounded-full p-0.5 transition-colors ${
                        q.correctIndex === oi
                          ? "text-chart-3"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                      aria-label={`Mark option ${oi + 1} as correct`}
                    >
                      <CircleDot className="h-4 w-4" />
                    </button>
                    <input
                      value={opt}
                      onChange={(e) => updateOption(qi, oi, e.target.value)}
                      placeholder={`Option ${oi + 1}`}
                      className={`flex-1 rounded-lg border px-3 py-1.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring ${
                        q.correctIndex === oi
                          ? "border-chart-3/50 bg-chart-3/5"
                          : "border-input bg-background"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => removeOption(qi, oi)}
                      disabled={q.options.length <= 2}
                      className="shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-30"
                      aria-label="Remove option"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addOption(qi)}
                  className="flex items-center gap-1 text-xs font-medium text-primary transition-colors hover:text-primary/80"
                >
                  <Plus className="h-3 w-3" /> Add Option
                </button>
              </div>

              <textarea
                value={q.explanation}
                onChange={(e) => updateQuestion(qi, { ...q, explanation: e.target.value })}
                rows={2}
                placeholder="Explanation shown after answering..."
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addQuestionItem}
          className="mt-2 flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
        >
          <Plus className="h-3.5 w-3.5" /> Add Question
        </button>
      </div>
    </div>
  )
}
