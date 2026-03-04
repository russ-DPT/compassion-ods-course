"use client"

import type { Course } from "@/lib/course-data"
import { journeyStages as defaultStages } from "@/lib/course-data"
import { useEffect, useRef } from "react"

export function JourneyArc({ course }: { course: Course }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const stages = course.journeyStages?.length ? course.journeyStages : defaultStages

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    ctx.scale(dpr, dpr)

    const w = rect.width
    const h = rect.height
    const padX = 60
    const padTop = 40
    const padBottom = 50

    const points = stages.map((stage, i) => ({
      x: padX + (i / (stages.length - 1)) * (w - padX * 2),
      y: padTop + (stage.position / 100) * (h - padTop - padBottom),
      label: stage.label,
    }))

    // Draw curve
    ctx.beginPath()
    ctx.moveTo(points[0].x, points[0].y)
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1]
      const curr = points[i]
      const cpx = (prev.x + curr.x) / 2
      ctx.quadraticCurveTo(prev.x + (cpx - prev.x) * 0.6, prev.y, cpx, (prev.y + curr.y) / 2)
      ctx.quadraticCurveTo(curr.x - (curr.x - cpx) * 0.6, curr.y, curr.x, curr.y)
    }
    ctx.strokeStyle = "oklch(0.45 0.1 195)"
    ctx.lineWidth = 3
    ctx.stroke()

    // Draw dots and labels
    points.forEach((pt, i) => {
      ctx.beginPath()
      ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2)
      ctx.fillStyle = i === points.length - 1 ? "oklch(0.72 0.12 75)" : "oklch(0.45 0.1 195)"
      ctx.fill()
      ctx.strokeStyle = "white"
      ctx.lineWidth = 2
      ctx.stroke()

      ctx.fillStyle = "oklch(0.18 0.02 250)"
      ctx.font = "600 13px system-ui, sans-serif"
      ctx.textAlign = "center"
      const labelY = pt.y < h / 2 ? pt.y - 16 : pt.y + 24
      ctx.fillText(pt.label, pt.x, labelY)
    })

    // Axis label
    ctx.fillStyle = "oklch(0.5 0.02 250)"
    ctx.font = "italic 11px system-ui, sans-serif"
    ctx.textAlign = "center"
    ctx.save()
    ctx.translate(16, h / 2)
    ctx.rotate(-Math.PI / 2)
    ctx.fillText("Challenge", 0, 0)
    ctx.restore()
  }, [stages])

  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <h2 className="mb-2 text-center text-2xl font-bold tracking-tight text-foreground text-balance">
        Your Learning Journey
      </h2>
      <p className="mx-auto mb-8 max-w-2xl text-center text-muted-foreground leading-relaxed">
        Every meaningful transformation follows a pattern: you leave the comfort zone, descend into
        genuine challenge, and emerge with new understanding. This course follows that arc
        intentionally.
      </p>
      <div className="rounded-xl border border-border bg-card p-4">
        <canvas ref={canvasRef} className="h-64 w-full md:h-80" />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {stages.map((stage) => (
          <div key={stage.label} className="rounded-lg border border-border bg-card p-4">
            <h3 className="mb-1 text-sm font-semibold text-primary">{stage.label}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{stage.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
