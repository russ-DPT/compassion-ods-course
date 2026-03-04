"use client"

import type { ExternalTool } from "@/lib/course-data"
import { useCourse } from "@/lib/course-context"
import { TabCompletion } from "./tab-completion"
import { Puzzle, ExternalLink } from "lucide-react"
import { useState } from "react"

interface Props {
  data: ExternalTool[]
  sectionId: string
  nextTabLabel?: string
  onNextTab?: () => void
}

export function ExternalToolsTab({ data, sectionId, nextTabLabel, onNextTab }: Props) {
  const { dispatch, progress } = useCourse()
  const isCompleted = progress.sections[sectionId]?.tabs.externalTools?.completed
  const [activeTool, setActiveTool] = useState(0)

  function handleMarkComplete() {
    dispatch({ type: "COMPLETE_TAB", sectionId, tabKey: "externalTools" })
  }

  if (!data || data.length === 0) {
    return (
      <div className="mx-auto max-w-2xl space-y-4 py-6">
        <h3 className="text-xl font-semibold text-foreground">External Tools</h3>
        <p className="text-sm text-muted-foreground">
          No external tools have been added for this section.
        </p>
      </div>
    )
  }

  const tool = data[activeTool]

  return (
    <div className="mx-auto max-w-4xl space-y-6 py-6">
      <div className="flex items-center gap-2">
        <Puzzle className="h-5 w-5 text-primary" />
        <h3 className="text-xl font-semibold text-foreground">External Tools</h3>
      </div>

      {/* Tool selector if multiple tools */}
      {data.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {data.map((t, i) => (
            <button
              key={i}
              onClick={() => setActiveTool(i)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                activeTool === i
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {t.title || `Tool ${i + 1}`}
            </button>
          ))}
        </div>
      )}

      {/* Active tool card */}
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="px-5 py-5">
          <h4 className="text-base font-semibold text-foreground">{tool.title}</h4>
          {tool.description && (
            <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
              {tool.description}
            </p>
          )}
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <ExternalLink className="h-4 w-4" />
            Open {tool.title || "Tool"}
          </a>
          <p className="mt-2 text-xs text-muted-foreground">
            Opens in a new browser window. Return here when finished to mark this activity complete.
          </p>
        </div>
      </div>

      <div className="mt-8">
        {!isCompleted && (
          <button
            onClick={handleMarkComplete}
            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            I have completed this activity
          </button>
        )}
        {isCompleted && (
          <TabCompletion nextTabLabel={nextTabLabel} onNextTab={onNextTab} />
        )}
      </div>
    </div>
  )
}
