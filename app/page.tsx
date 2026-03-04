export const dynamic = "force-dynamic"

import { loadActiveCourse } from "@/lib/course-loader"
import { CourseHero } from "@/components/landing/course-hero"
import { JourneyArc } from "@/components/landing/journey-arc"
import { ModuleOverview } from "@/components/landing/module-overview"
import Link from "next/link"

export default async function CourseLanding() {
  const course = await loadActiveCourse()

  return (
    <main className="min-h-screen bg-background">
      <CourseHero course={course} />
      <JourneyArc course={course} />
      <ModuleOverview course={course} />
      <footer className="border-t border-border bg-secondary py-8 text-center">
        <p className="text-sm text-muted-foreground">
          Professional Development Course Platform
        </p>
        <div className="mt-2 flex items-center justify-center gap-4">
          <Link
            href="/guide"
            className="text-xs text-muted-foreground/60 transition-colors hover:text-primary"
          >
            User Guide
          </Link>
          <Link
            href="/admin"
            className="text-xs text-muted-foreground/60 transition-colors hover:text-primary"
          >
            Course Editor
          </Link>
        </div>
      </footer>
    </main>
  )
}
