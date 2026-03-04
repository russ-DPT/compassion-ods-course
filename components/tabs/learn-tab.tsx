"use client"

import type { LearnTab as LData } from "@/lib/course-data"
import { useCourse } from "@/lib/course-context"
import { TabCompletion } from "./tab-completion"
import { BookOpen } from "lucide-react"

interface Props {
  data: LData
  sectionId: string
  nextTabLabel?: string
  onNextTab?: () => void
}

function renderMarkdown(content: string) {
  // Minimal markdown renderer for learn content
  const lines = content.split("\n")
  const elements: React.ReactNode[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]

    if (line.startsWith("## ")) {
      elements.push(
        <h2 key={i} className="mt-8 mb-3 text-xl font-bold text-foreground font-serif">
          {line.slice(3)}
        </h2>
      )
    } else if (line.startsWith("### ")) {
      elements.push(
        <h3 key={i} className="mt-6 mb-2 text-lg font-semibold text-foreground">
          {line.slice(4)}
        </h3>
      )
    } else if (line.trim() === "") {
      // skip blank lines
    } else {
      // Process bold text
      const processed = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      elements.push(
        <p key={i} className="mb-3 text-sm text-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: processed }} />
      )
    }
    i++
  }

  return elements
}

export function LearnTab({ data, sectionId, nextTabLabel, onNextTab }: Props) {
  const { dispatch, progress } = useCourse()
  const isCompleted = progress.sections[sectionId]?.tabs.learn?.completed

  function handleMarkComplete() {
    dispatch({ type: "COMPLETE_TAB", sectionId, tabKey: "learn" })
  }

  return (
    <div className="mx-auto max-w-2xl py-6">
      <div className="prose-like">{renderMarkdown(data.content)}</div>

      {data.keyTerms?.length > 0 && (
        <div className="mt-10">
          <div className="mb-4 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Key Terms</h3>
          </div>
          <div className="space-y-3">
            {data.keyTerms.map((kt, i) => (
              <div key={i} className="rounded-lg border border-border bg-card p-4">
                <dt className="text-sm font-semibold text-foreground">{kt.term}</dt>
                <dd className="mt-1 text-sm text-muted-foreground leading-relaxed">{kt.definition}</dd>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8">
        {!isCompleted && (
          <button
            onClick={handleMarkComplete}
            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            I have completed the reading
          </button>
        )}
        {isCompleted && (
          <TabCompletion nextTabLabel={nextTabLabel} onNextTab={onNextTab} />
        )}
      </div>
    </div>
  )
}
