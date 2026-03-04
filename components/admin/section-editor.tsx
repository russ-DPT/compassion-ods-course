"use client"

import { useState } from "react"
import type { Section } from "@/lib/course-data"
import { EQEditor } from "./tab-editors/eq-editor"
import { UnderstandingEditor } from "./tab-editors/understanding-editor"
import { LearnEditor } from "./tab-editors/learn-editor"
import { WatchEditor } from "./tab-editors/watch-editor"
import { PracticeEditor } from "./tab-editors/practice-editor"
import { ReflectEditor } from "./tab-editors/reflect-editor"
import { ResourcesEditor } from "./tab-editors/resources-editor"
import { AssessmentEditor } from "./tab-editors/assessment-editor"
import { ExternalToolsEditor } from "./tab-editors/external-tools-editor"
import {
  ChevronDown,
  HelpCircle,
  Target,
  BookOpen,
  Play,
  Brain,
  Heart,
  FolderOpen,
  ClipboardCheck,
  Puzzle,
} from "lucide-react"

const TAB_CONFIG = [
  { key: "essentialQuestions" as const, label: "Guiding Questions", icon: HelpCircle },
  { key: "understanding" as const, label: "Understanding & Rubrics", icon: Target },
  { key: "learn" as const, label: "Learn", icon: BookOpen },
  { key: "watch" as const, label: "Watch", icon: Play },
  { key: "practice" as const, label: "Practice (AI Cognitive)", icon: Brain },
  { key: "reflect" as const, label: "Reflect (AI Coaching)", icon: Heart },
  { key: "resources" as const, label: "Resources", icon: FolderOpen },
  { key: "assessment" as const, label: "Assessment", icon: ClipboardCheck },
  { key: "externalTools" as const, label: "External Tools", icon: Puzzle },
]

interface Props {
  section: Section
  onChange: (section: Section) => void
}

export function SectionEditor({ section, onChange }: Props) {
  const [openTab, setOpenTab] = useState<string | null>(null)

  function updateTabs(key: string, value: unknown) {
    onChange({
      ...section,
      tabs: { ...section.tabs, [key]: value },
    })
  }

  function renderTabEditor(key: string) {
    switch (key) {
      case "essentialQuestions":
        return (
          <EQEditor
            data={section.tabs.essentialQuestions}
            onChange={(d) => updateTabs("essentialQuestions", d)}
          />
        )
      case "understanding":
        return (
          <UnderstandingEditor
            data={section.tabs.understanding}
            onChange={(d) => updateTabs("understanding", d)}
          />
        )
      case "learn":
        return (
          <LearnEditor
            data={section.tabs.learn}
            onChange={(d) => updateTabs("learn", d)}
          />
        )
      case "watch":
        return (
          <WatchEditor
            data={section.tabs.watch}
            onChange={(d) => updateTabs("watch", d)}
          />
        )
      case "practice":
        return (
          <PracticeEditor
            data={section.tabs.practice}
            onChange={(d) => updateTabs("practice", d)}
          />
        )
      case "reflect":
        return (
          <ReflectEditor
            data={section.tabs.reflect}
            onChange={(d) => updateTabs("reflect", d)}
          />
        )
      case "resources":
        return (
          <ResourcesEditor
            data={section.tabs.resources}
            onChange={(d) => updateTabs("resources", d)}
          />
        )
      case "assessment":
        return (
          <AssessmentEditor
            data={section.tabs.assessment}
            onChange={(d) => updateTabs("assessment", d)}
          />
        )
      case "externalTools":
        return (
          <ExternalToolsEditor
            data={section.tabs.externalTools || []}
            onChange={(d) => updateTabs("externalTools", d)}
          />
        )
      default:
        return null
    }
  }

  return (
    <div className="space-y-3">
      {/* Section title */}
      <div>
        <label className="mb-1 block text-xs font-medium text-muted-foreground">
          Section Title
        </label>
        <input
          value={section.title}
          onChange={(e) => onChange({ ...section, title: e.target.value })}
          placeholder="Enter section title..."
          className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
        />
      </div>

      {/* Section ID */}
      <div>
        <label className="mb-1 block text-xs font-medium text-muted-foreground">
          Section ID
        </label>
        <input
          value={section.id}
          onChange={(e) => onChange({ ...section, id: e.target.value })}
          placeholder="e.g. 1-1"
          className="w-40 rounded-lg border border-input bg-background px-3 py-2 font-mono text-xs text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
        />
      </div>

      {/* Tab editors as accordion */}
      <div className="space-y-1">
        {TAB_CONFIG.map(({ key, label, icon: Icon }) => {
          const isOpen = openTab === key
          return (
            <div key={key} className="rounded-lg border border-border">
              <button
                type="button"
                onClick={() => setOpenTab(isOpen ? null : key)}
                className="flex w-full items-center gap-2 px-3 py-2.5 text-left transition-colors hover:bg-muted/50"
              >
                <Icon className="h-4 w-4 shrink-0 text-primary" />
                <span className="flex-1 text-sm font-medium text-foreground">{label}</span>
                <ChevronDown
                  className={`h-4 w-4 text-muted-foreground transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-border px-3 py-4">
                  {renderTabEditor(key)}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
