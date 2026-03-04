"use client"

import type { PracticeTab } from "@/lib/course-data"

interface Props {
  data: PracticeTab
  onChange: (data: PracticeTab) => void
}

export function PracticeEditor({ data, onChange }: Props) {
  return (
    <div className="space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium text-foreground">
          Student-Facing Prompt
        </label>
        <p className="mb-2 text-xs text-muted-foreground">
          The prompt shown to the learner that explains what to do in this cognitive dialogue.
        </p>
        <textarea
          value={data.prompt}
          onChange={(e) => onChange({ ...data, prompt: e.target.value })}
          rows={4}
          placeholder="Describe the practice task for the learner..."
          className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-foreground">
          AI System Context
        </label>
        <p className="mb-2 text-xs text-muted-foreground">
          Hidden instructions that tell the AI how to evaluate and respond. Include rubric context, domain knowledge, and coaching strategy.
        </p>
        <textarea
          value={data.systemContext}
          onChange={(e) => onChange({ ...data, systemContext: e.target.value })}
          rows={8}
          placeholder="You are an expert in... Evaluate the learner's response against..."
          className="w-full rounded-lg border border-input bg-background px-3 py-2 font-mono text-xs text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
        />
      </div>
    </div>
  )
}
