"use client"

import type { UnderstandingTab as UData } from "@/lib/course-data"
import { useCourse } from "@/lib/course-context"
import { TabCompletion } from "./tab-completion"
import { Target, TableProperties, Lightbulb } from "lucide-react"

interface Props {
  data: UData
  sectionId: string
  nextTabLabel?: string
  onNextTab?: () => void
}

export function UnderstandingTab({ data, sectionId, nextTabLabel, onNextTab }: Props) {
  const { dispatch, progress } = useCourse()
  const isCompleted = progress.sections[sectionId]?.tabs.understanding?.completed

  function handleMarkComplete() {
    dispatch({ type: "COMPLETE_TAB", sectionId, tabKey: "understanding" })
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8 py-6">
      {/* Essential Understanding -- the single big-picture takeaway */}
      {data.essentialUnderstanding?.trim() && (
        <div className="rounded-xl border-2 border-accent/40 bg-accent/5 p-6">
          <div className="mb-3 flex items-center gap-2">
            <Lightbulb className="h-6 w-6 text-accent" />
            <h3 className="font-serif text-lg font-bold text-foreground">Essential Understanding</h3>
          </div>
          <p className="font-serif text-xl leading-relaxed text-foreground/90">
            {data.essentialUnderstanding}
          </p>
        </div>
      )}

      {/* Enduring Understandings -- supporting bullet points */}
      {data.enduring?.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-foreground">Enduring Understandings</h3>
          <div className="mt-4 space-y-3">
            {data.enduring.map((u, i) => (
              <div key={i} className="flex items-start gap-3 rounded-lg border border-border bg-card p-4">
                <Target className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <p className="text-sm text-foreground leading-relaxed">{u}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {data.rubric?.length > 0 && (
        <div>
          <div className="mb-4 flex items-center gap-2">
            <TableProperties className="h-5 w-5 text-primary" />
            <h3 className="text-xl font-semibold text-foreground">Rubric</h3>
          </div>
          <div className="space-y-6">
            {data.rubric.map((item, i) => (
              <div key={i} className="overflow-hidden rounded-lg border border-border">
                <div className="bg-primary px-4 py-2">
                  <h4 className="text-sm font-semibold text-primary-foreground">{item.criterion}</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4">
                  {(["emerging", "developing", "proficient", "distinguished"] as const).map((level) => (
                    <div key={level} className="border-b border-r border-border p-3 last:border-r-0 md:border-b-0">
                      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {level}
                      </p>
                      <p className="text-xs text-foreground leading-relaxed">{item.levels[level]}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!isCompleted && (
        <button
          onClick={handleMarkComplete}
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          I understand the expectations
        </button>
      )}
      {isCompleted && (
        <TabCompletion nextTabLabel={nextTabLabel} onNextTab={onNextTab} />
      )}
    </div>
  )
}
