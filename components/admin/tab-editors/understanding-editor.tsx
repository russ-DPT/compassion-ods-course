"use client"

import type { UnderstandingTab, RubricItem } from "@/lib/course-data"
import { emptyRubricItem } from "@/lib/editor-utils"
import { Plus, X } from "lucide-react"

interface Props {
  data: UnderstandingTab
  onChange: (data: UnderstandingTab) => void
}

export function UnderstandingEditor({ data, onChange }: Props) {
  function updateEnduring(index: number, value: string) {
    const enduring = [...data.enduring]
    enduring[index] = value
    onChange({ ...data, enduring })
  }

  function addEnduring() {
    onChange({ ...data, enduring: [...data.enduring, ""] })
  }

  function removeEnduring(index: number) {
    if (data.enduring.length <= 1) return
    onChange({ ...data, enduring: data.enduring.filter((_, i) => i !== index) })
  }

  function updateRubric(index: number, item: RubricItem) {
    const rubric = [...data.rubric]
    rubric[index] = item
    onChange({ ...data, rubric })
  }

  function addRubric() {
    onChange({ ...data, rubric: [...data.rubric, emptyRubricItem()] })
  }

  function removeRubric(index: number) {
    if (data.rubric.length <= 1) return
    onChange({ ...data, rubric: data.rubric.filter((_, i) => i !== index) })
  }

  return (
    <div className="space-y-6">
      {/* Essential Understanding */}
      <div>
        <label className="mb-1 block text-sm font-medium text-foreground">
          Essential Understanding
        </label>
        <p className="mb-2 text-xs text-muted-foreground">
          The single, memorable statement that captures the entire lesson.
        </p>
        <textarea
          value={data.essentialUnderstanding}
          onChange={(e) => onChange({ ...data, essentialUnderstanding: e.target.value })}
          rows={3}
          placeholder="One consolidated statement that sums up the entire lesson..."
          className="w-full rounded-lg border-2 border-accent/30 bg-accent/5 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
        />
      </div>

      {/* Enduring Understandings */}
      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">
          Enduring Understandings
        </label>
        <div className="space-y-2">
          {data.enduring.map((u, i) => (
            <div key={i} className="flex items-start gap-2">
              <textarea
                value={u}
                onChange={(e) => updateEnduring(i, e.target.value)}
                rows={2}
                placeholder="Enter an enduring understanding..."
                className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
              />
              <button
                type="button"
                onClick={() => removeEnduring(i)}
                disabled={data.enduring.length <= 1}
                className="mt-2 shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-30"
                aria-label="Remove"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addEnduring}
          className="mt-2 flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
        >
          <Plus className="h-3.5 w-3.5" /> Add Understanding
        </button>
      </div>

      {/* Rubric */}
      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">Rubric</label>
        <div className="space-y-4">
          {data.rubric.map((item, i) => (
            <div key={i} className="rounded-lg border border-border bg-card p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Criterion {i + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removeRubric(i)}
                  disabled={data.rubric.length <= 1}
                  className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-30"
                  aria-label="Remove rubric"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <input
                value={item.criterion}
                onChange={(e) => updateRubric(i, { ...item, criterion: e.target.value })}
                placeholder="Criterion name..."
                className="mb-3 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
              />
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {(["emerging", "developing", "proficient", "distinguished"] as const).map((level) => (
                  <div key={level}>
                    <label className="mb-1 block text-xs font-medium capitalize text-muted-foreground">
                      {level}
                    </label>
                    <textarea
                      value={item.levels[level]}
                      onChange={(e) =>
                        updateRubric(i, {
                          ...item,
                          levels: { ...item.levels, [level]: e.target.value },
                        })
                      }
                      rows={3}
                      placeholder={`${level} level description...`}
                      className="w-full rounded-lg border border-input bg-background px-2 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addRubric}
          className="mt-2 flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
        >
          <Plus className="h-3.5 w-3.5" /> Add Criterion
        </button>
      </div>
    </div>
  )
}
