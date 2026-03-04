"use client"

import type { ResourcesTab as RData } from "@/lib/course-data"
import { useCourse } from "@/lib/course-context"
import { TabCompletion } from "./tab-completion"
import { BookOpen, FileText, Link as LinkIcon, ExternalLink } from "lucide-react"

interface Props {
  data: RData
  sectionId: string
  nextTabLabel?: string
  onNextTab?: () => void
}

const typeIcons: Record<string, React.ReactNode> = {
  book: <BookOpen className="h-4 w-4" />,
  article: <FileText className="h-4 w-4" />,
  link: <LinkIcon className="h-4 w-4" />,
}

export function ResourcesTab({ data, sectionId, nextTabLabel, onNextTab }: Props) {
  const { dispatch, progress } = useCourse()
  const isCompleted = progress.sections[sectionId]?.tabs.resources?.completed

  function handleMarkComplete() {
    dispatch({ type: "COMPLETE_TAB", sectionId, tabKey: "resources" })
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8 py-6">
      <h3 className="text-xl font-semibold text-foreground">Resources</h3>
      {data.items?.length === 0 && (
        <p className="text-sm text-muted-foreground">No resources for this section.</p>
      )}
      <div className="space-y-3">
        {data.items?.map((item, i) => {
          const hasUrl = item.url && item.url !== "#" && item.url.startsWith("http")

          const content = (
            <>
              <div className="mt-0.5 text-primary">{typeIcons[item.type] ?? <LinkIcon className="h-4 w-4" />}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-semibold text-foreground">{item.title}</h4>
                  {hasUrl && <ExternalLink className="h-3 w-3 text-muted-foreground" />}
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                <span className="mt-1 inline-block rounded-md bg-secondary px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                  {item.type}
                </span>
              </div>
            </>
          )

          return hasUrl ? (
            <a
              key={i}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/40"
            >
              {content}
            </a>
          ) : (
            <div
              key={i}
              className="flex items-start gap-3 rounded-lg border border-border bg-card p-4"
            >
              {content}
            </div>
          )
        })}
      </div>

      {!isCompleted && (
        <button
          onClick={handleMarkComplete}
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          I have reviewed the resources
        </button>
      )}
      {isCompleted && (
        <TabCompletion nextTabLabel={nextTabLabel} onNextTab={onNextTab} />
      )}
    </div>
  )
}
