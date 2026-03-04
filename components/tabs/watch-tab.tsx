"use client"

import type { WatchTab as WData } from "@/lib/course-data"
import { useCourse } from "@/lib/course-context"
import { TabCompletion } from "./tab-completion"
import { Play, Clock } from "lucide-react"

interface Props {
  data: WData
  sectionId: string
  nextTabLabel?: string
  onNextTab?: () => void
}

export function WatchTab({ data, sectionId, nextTabLabel, onNextTab }: Props) {
  const { dispatch, progress } = useCourse()
  const isCompleted = progress.sections[sectionId]?.tabs.watch?.completed

  function handleMarkComplete() {
    dispatch({ type: "COMPLETE_TAB", sectionId, tabKey: "watch" })
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8 py-6">
      <h3 className="text-xl font-semibold text-foreground">Watch</h3>
      {data.videos?.length === 0 && (
        <p className="text-sm text-muted-foreground">No videos for this section.</p>
      )}
      <div className="space-y-6">
        {data.videos?.map((video, i) => (
          <div key={i} className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="aspect-video bg-muted">
              <iframe
                src={video.url}
                title={video.title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Play className="h-4 w-4 text-primary" />
                  <h4 className="text-sm font-semibold text-foreground">{video.title}</h4>
                </div>
                <div className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {video.duration}
                </div>
              </div>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{video.description}</p>
            </div>
          </div>
        ))}
      </div>

      {!isCompleted && (
        <button
          onClick={handleMarkComplete}
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          I have watched the videos
        </button>
      )}
      {isCompleted && (
        <TabCompletion nextTabLabel={nextTabLabel} onNextTab={onNextTab} />
      )}
    </div>
  )
}
