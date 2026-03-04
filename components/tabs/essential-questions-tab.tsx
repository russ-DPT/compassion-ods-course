"use client"

import type { EssentialQuestionsTab as EQData } from "@/lib/course-data"
import { useCourse } from "@/lib/course-context"
import { TabCompletion } from "./tab-completion"
import { HelpCircle } from "lucide-react"

interface Props {
  data: EQData
  sectionId: string
  nextTabLabel?: string
  onNextTab?: () => void
}

export function EssentialQuestionsTab({ data, sectionId, nextTabLabel, onNextTab }: Props) {
  const { dispatch, progress } = useCourse()
  const isCompleted = progress.sections[sectionId]?.tabs.essentialQuestions?.completed

  function handleMarkComplete() {
    dispatch({ type: "COMPLETE_TAB", sectionId, tabKey: "essentialQuestions" })
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8 py-6">
      <div>
        <h3 className="text-xl font-semibold text-foreground">Guiding Questions</h3>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{data.overview}</p>
      </div>
      {data.questions?.length > 0 && (
        <div className="space-y-4">
          {data.questions.map((q, i) => (
            <div key={i} className="flex items-start gap-3 rounded-lg border border-border bg-card p-4">
              <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <p className="text-sm text-foreground leading-relaxed">{q}</p>
            </div>
          ))}
        </div>
      )}
      {!isCompleted && (
        <button
          onClick={handleMarkComplete}
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          I have read the guiding questions
        </button>
      )}
      {isCompleted && (
        <TabCompletion nextTabLabel={nextTabLabel} onNextTab={onNextTab} />
      )}
    </div>
  )
}
