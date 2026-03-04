"use client"

import type { ExternalTool } from "@/lib/course-data"
import { Plus, Trash2 } from "lucide-react"

interface Props {
  data: ExternalTool[]
  onChange: (data: ExternalTool[]) => void
}

export function ExternalToolsEditor({ data, onChange }: Props) {
  function updateTool(index: number, updates: Partial<ExternalTool>) {
    const updated = [...data]
    updated[index] = { ...updated[index], ...updates }
    onChange(updated)
  }

  function addTool() {
    onChange([...data, { title: "", url: "", description: "", height: 600 }])
  }

  function removeTool(index: number) {
    onChange(data.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Add external tools, surveys, or interactive activities that will be embedded as iframes
        within the course section. Each tool gets its own card with a title, description, and
        embedded view.
      </p>

      {data.map((tool, i) => (
        <div key={i} className="rounded-lg border border-border bg-card p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <span className="text-xs font-semibold text-muted-foreground">Tool {i + 1}</span>
            <button
              type="button"
              onClick={() => removeTool(i)}
              className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
              aria-label="Remove tool"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Title</label>
              <input
                value={tool.title}
                onChange={(e) => updateTool(i, { title: e.target.value })}
                placeholder="e.g. Well-Being Scan"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">
                Embed Height (px)
              </label>
              <input
                type="number"
                value={tool.height ?? 600}
                onChange={(e) => updateTool(i, { height: Number(e.target.value) })}
                min={200}
                max={2000}
                className="w-32 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">URL</label>
            <input
              value={tool.url}
              onChange={(e) => updateTool(i, { url: e.target.value })}
              placeholder="https://practicalinnovations.org/well-being-scan"
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">
              Description
            </label>
            <textarea
              value={tool.description}
              onChange={(e) => updateTool(i, { description: e.target.value })}
              rows={2}
              placeholder="Brief instructions or context for the learner..."
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addTool}
        className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-border px-4 py-3 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
      >
        <Plus className="h-3.5 w-3.5" /> Add External Tool
      </button>
    </div>
  )
}
