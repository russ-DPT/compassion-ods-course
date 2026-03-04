"use client"

import { ArrowRight, CheckCircle } from "lucide-react"

interface Props {
  /** Label for the next tab, e.g. "Understanding & Rubrics" */
  nextTabLabel?: string
  /** Callback that switches to the next tab */
  onNextTab?: () => void
}

export function TabCompletion({ nextTabLabel, onNextTab }: Props) {
  if (!nextTabLabel || !onNextTab) {
    // Last tab (assessment) -- no next tab
    return (
      <div className="flex items-center gap-2 text-sm font-medium text-primary">
        <CheckCircle className="h-4 w-4" />
        <span>Section complete.</span>
      </div>
    )
  }

  return (
    <button
      onClick={onNextTab}
      className="group flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/5 px-5 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
    >
      <CheckCircle className="h-4 w-4" />
      <span>
        {"Completed -- continue to "}
        <span className="font-semibold">{nextTabLabel}</span>
      </span>
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </button>
  )
}
