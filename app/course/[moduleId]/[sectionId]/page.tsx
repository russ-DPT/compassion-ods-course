export const dynamic = "force-dynamic"

import { loadActiveCourse } from "@/lib/course-loader"
import { SectionViewer } from "@/components/course/section-viewer"
import { notFound } from "next/navigation"

export default async function SectionPage(
  props: { params: Promise<{ moduleId: string; sectionId: string }> }
) {
  const { moduleId, sectionId } = await props.params
  const course = await loadActiveCourse()

  const mod = course.modules.find((m) => m.id === moduleId)
  if (!mod) notFound()

  const section = mod.sections.find((s) => s.id === sectionId)
  if (!section) notFound()

  // Build a flat list of all section IDs across the course for completion checking
  const allSectionIds = course.modules.flatMap((m) => m.sections.map((s) => s.id))

  // Find the next section (within this module or the next module)
  const modIndex = course.modules.indexOf(mod)
  const secIndex = mod.sections.indexOf(section)
  let nextHref: string | undefined
  let nextLabel: string | undefined

  if (secIndex < mod.sections.length - 1) {
    // Next section in same module
    const next = mod.sections[secIndex + 1]
    nextHref = `/course/${mod.id}/${next.id}`
    nextLabel = next.title
  } else if (modIndex < course.modules.length - 1) {
    // First section of next module
    const nextMod = course.modules[modIndex + 1]
    if (nextMod.sections.length > 0) {
      nextHref = `/course/${nextMod.id}/${nextMod.sections[0].id}`
      nextLabel = `${nextMod.title}: ${nextMod.sections[0].title}`
    }
  }

  return (
    <SectionViewer
      section={section}
      module={mod}
      certificateConfig={course.certificateConfig}
      courseTitle={course.title}
      allSectionIds={allSectionIds}
      nextSectionHref={nextHref}
      nextSectionLabel={nextLabel}
    />
  )
}
