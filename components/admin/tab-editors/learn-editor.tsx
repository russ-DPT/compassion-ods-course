"use client"

import type { LearnTab } from "@/lib/course-data"
import { Plus, X } from "lucide-react"

interface Props {
  data: LearnTab
  onChange: (data: LearnTab) => void
}

export function LearnEditor({ data, onChange }: Props) {
  function updateKeyTerm(index: number, field: "term" | "definition", value: string) {
    const keyTerms = [...data.keyTerms]
    keyTerms[index] = { ...keyTerms[index], [field]: value }
    onChange({ ...data, keyTerms })
  }

  function addKeyTerm() {
    onChange({ ...data, keyTerms: [...data.keyTerms, { term: "", definition: "" }] })
  }

  function removeKeyTerm(index: number) {
    if (data.keyTerms.length <= 1) return
    onChange({ ...data, keyTerms: data.keyTerms.filter((_, i) => i !== index) })
  }

  return (
    <div className="space-y-5">
      <div>
        <label className="mb-1 block text-sm font-medium text-foreground">
          Content (Markdown)
        </label>
        <p className="mb-2 text-xs text-muted-foreground">
          Use markdown formatting: **bold**, *italic*, ## headings, - bullet lists, etc.
        </p>
        <textarea
          value={data.content}
          onChange={(e) => onChange({ ...data, content: e.target.value })}
          rows={14}
          placeholder="Write or paste your lesson content here using markdown..."
          className="w-full rounded-lg border border-input bg-background px-3 py-2 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">Key Terms</label>
        <div className="space-y-2">
          {data.keyTerms.map((kt, i) => (
            <div key={i} className="flex items-start gap-2">
              <input
                value={kt.term}
                onChange={(e) => updateKeyTerm(i, "term", e.target.value)}
                placeholder="Term"
                className="w-40 shrink-0 rounded-lg border border-input bg-background px-3 py-2 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
              />
              <input
                value={kt.definition}
                onChange={(e) => updateKeyTerm(i, "definition", e.target.value)}
                placeholder="Definition"
                className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
              />
              <button
                type="button"
                onClick={() => removeKeyTerm(i)}
                disabled={data.keyTerms.length <= 1}
                className="mt-2 shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-30"
                aria-label="Remove term"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addKeyTerm}
          className="mt-2 flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
        >
          <Plus className="h-3.5 w-3.5" /> Add Term
        </button>
      </div>
    </div>
  )
}
