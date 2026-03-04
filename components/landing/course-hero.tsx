import Image from "next/image"
import Link from "next/link"
import type { Course } from "@/lib/course-data"
import { ArrowRight } from "lucide-react"

export function CourseHero({ course }: { course: Course }) {

  return (
    <section className="relative overflow-hidden bg-[#0e1f24]">
      {/* Logo bar */}
      <div className="relative z-10 mx-auto flex max-w-5xl items-center justify-between px-6 pt-6">
        <Image
          src="/images/pi-logo-long-dark.png"
          alt="Practical Innovations"
          width={260}
          height={80}
          className="h-10 w-auto md:h-12"
          priority
        />
      </div>

      {/* Hero content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 pb-16 pt-12 md:pb-20 md:pt-16">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:gap-12">
          {/* Text side */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-3xl font-bold tracking-tight text-[#f0f0f0] md:text-4xl lg:text-5xl text-balance font-serif">
              {course.title}
            </h1>
            <p className="mt-3 text-lg font-medium text-[#c0c8ca] md:text-xl">
              {course.subtitle}
            </p>
            <p className="mt-6 max-w-2xl text-[#9ba8ac] leading-relaxed lg:text-lg">
              {course.description}
            </p>
            <div className="mt-8">
              <Link
                href={`/course/${course.modules[0].id}/${course.modules[0].sections[0].id}`}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
              >
                Begin the Course
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Course hero image */}
          <div className="relative w-full max-w-sm shrink-0 overflow-hidden rounded-xl border border-[#1e3a40] lg:max-w-md">
            <Image
              src={course.heroImage}
              alt={`${course.title} course banner`}
              width={480}
              height={320}
              className="h-auto w-full object-cover"
              priority
            />
          </div>
        </div>
      </div>

      {/* Subtle bottom gradient fade into background */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
