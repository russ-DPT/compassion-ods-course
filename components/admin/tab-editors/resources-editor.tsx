"use client"

import type { ResourcesTab } from "@/lib/course-data"
import { Plus, X } from "lucide-react"

interface Props {
  data: ResourcesTab
  onChange: (data: ResourcesTab) => void
}

export function ResourcesEditor({ data, onChange }: Props) {
  function updateItem(index: number, field: string, value: string) {
    const items = [...data.items]
    items[index] = { ...items[index], [field]: value }
    onChange({ ...data, items })
  }

  function addItem() {
    onChange({
      ...data,
      items: [...data.items, { title: "", url: "", type: "article", description: "" }],
    })
  }

  function removeItem(index: number) {
    if (data.items.length <= 1) return
    onChange({ ...data, items: data.items.filter((_, i) => i !== index) })
  }

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-foreground">Resources</label>
      {data.items.map((item, i) => (
        <div key={i} className="rounded-lg border border-border bg-card p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Resource {i + 1}
            </span>
            <button
              type="button"
              onClick={() => removeItem(i)}
              disabled={data.items.length <= 1}
              className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-30"
              aria-label="Remove resource"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              value={item.title}
              onChange={(e) => updateItem(i, "title", e.target.value)}
              placeholder="Resource title"
              className="rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
            />
            <input
              value={item.url}
              onChange={(e) => updateItem(i, "url", e.target.value)}
              placeholder="URL"
              className="rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
            />
            <select
              value={item.type}
              onChange={(e) => updateItem(i, "type", e.target.value)}
              className="rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
            >
              <option value="article">Article</option>
              <option value="pdf">PDF</option>
              <option value="video">Video</option>
              <option value="tool">Tool</option>
              <option value="book">Book</option>
              <option value="website">Website</option>
            </select>
            <input
              value={item.description}
              onChange={(e) => updateItem(i, "description", e.target.value)}
              placeholder="Brief description"
              className="rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={addItem}
        className="flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
      >
        <Plus className="h-3.5 w-3.5" /> Add Resource
      </button>
    </div>
  )
}
