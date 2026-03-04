"use client"

import type { WatchTab } from "@/lib/course-data"
import { Plus, X } from "lucide-react"

interface Props {
  data: WatchTab
  onChange: (data: WatchTab) => void
}

export function WatchEditor({ data, onChange }: Props) {
  function updateVideo(index: number, field: string, value: string) {
    const videos = [...data.videos]
    videos[index] = { ...videos[index], [field]: value }
    onChange({ ...data, videos })
  }

  function addVideo() {
    onChange({
      ...data,
      videos: [...data.videos, { title: "", url: "", duration: "", description: "" }],
    })
  }

  function removeVideo(index: number) {
    if (data.videos.length <= 1) return
    onChange({ ...data, videos: data.videos.filter((_, i) => i !== index) })
  }

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-foreground">Videos</label>
      {data.videos.map((v, i) => (
        <div key={i} className="rounded-lg border border-border bg-card p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Video {i + 1}
            </span>
            <button
              type="button"
              onClick={() => removeVideo(i)}
              disabled={data.videos.length <= 1}
              className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-30"
              aria-label="Remove video"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              value={v.title}
              onChange={(e) => updateVideo(i, "title", e.target.value)}
              placeholder="Video title"
              className="rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
            />
            <input
              value={v.url}
              onChange={(e) => updateVideo(i, "url", e.target.value)}
              placeholder="YouTube or video embed URL"
              className="rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
            />
            <input
              value={v.duration}
              onChange={(e) => updateVideo(i, "duration", e.target.value)}
              placeholder="Duration (e.g. 12 min)"
              className="rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
            />
            <input
              value={v.description}
              onChange={(e) => updateVideo(i, "description", e.target.value)}
              placeholder="Brief description"
              className="rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={addVideo}
        className="flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
      >
        <Plus className="h-3.5 w-3.5" /> Add Video
      </button>
    </div>
  )
}
