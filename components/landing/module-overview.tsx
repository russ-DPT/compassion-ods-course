import type { Course } from "@/lib/course-data"
import { BookOpen, Layers } from "lucide-react"
import Link from "next/link"

export function ModuleOverview({ course }: { course: Course }) {
  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <h2 className="mb-2 text-center text-2xl font-bold tracking-tight text-foreground text-balance">
        Course Modules
      </h2>
      <p className="mx-auto mb-10 max-w-2xl text-center text-muted-foreground leading-relaxed">
        Each module builds on the last, guiding you from foundational principles through deep
        application to transformative practice.
      </p>
      <div className="flex flex-col gap-6">
        {course.modules.map((mod, i) => (
          <div
            key={mod.id}
            className="rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <span className="text-sm font-bold">{i + 1}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground">{mod.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                  {mod.description}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Layers className="h-3.5 w-3.5" />
                    <span>
                      {mod.sections.length} {mod.sections.length === 1 ? "section" : "sections"}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>8 learning tabs per section</span>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {mod.sections.map((section) => (
                    <Link
                      key={section.id}
                      href={`/course/${mod.id}/${section.id}`}
                      className="rounded-md bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      {section.title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
