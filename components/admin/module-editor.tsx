"use client"

import { useState } from "react"
import type { Module } from "@/lib/course-data"
import { emptySection } from "@/lib/editor-utils"
import { SectionEditor } from "./section-editor"
import { ChevronDown, Plus, Trash2 } from "lucide-react"

interface Props {
  module: Module
  moduleIndex: number
  onChange: (mod: Module) => void
}

export function ModuleEditor({ module, moduleIndex, onChange }: Props) {
  const [openSection, setOpenSection] = useState<number | null>(null)

  function updateSection(sectionIndex: number, section: Module["sections"][number]) {
    const sections = [...module.sections]
    sections[sectionIndex] = section
    onChange({ ...module, sections })
  }

  function addSection() {
    const sections = [...module.sections, emptySection(moduleIndex, module.sections.length)]
    onChange({ ...module, sections })
    setOpenSection(sections.length - 1)
  }

  function removeSection(index: number) {
    if (module.sections.length <= 1) return
    const sections = module.sections.filter((_, i) => i !== index)
    onChange({ ...module, sections })
    if (openSection === index) setOpenSection(null)
  }

  return (
    <div className="space-y-4">
      {/* Module fields */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">
            Module Title
          </label>
          <input
            value={module.title}
            onChange={(e) => onChange({ ...module, title: e.target.value })}
            placeholder="e.g. Foundations of Effective Teaching"
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">
            Module ID
          </label>
          <input
            value={module.id}
            onChange={(e) => onChange({ ...module, id: e.target.value })}
            placeholder="e.g. mod-1"
            className="w-40 rounded-lg border border-input bg-background px-3 py-2 font-mono text-xs text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>
      </div>
      <div>
        <label className="mb-1 block text-xs font-medium text-muted-foreground">
          Module Description
        </label>
        <textarea
          value={module.description}
          onChange={(e) => onChange({ ...module, description: e.target.value })}
          rows={2}
          placeholder="Brief description of this module..."
          className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
        />
      </div>

      {/* Sections */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <h4 className="text-sm font-semibold text-foreground">Sections</h4>
          <button
            type="button"
            onClick={addSection}
            className="flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
          >
            <Plus className="h-3.5 w-3.5" /> Add Section
          </button>
        </div>

        <div className="space-y-2">
          {module.sections.map((section, si) => {
            const isOpen = openSection === si
            return (
              <div key={si} className="rounded-lg border border-border bg-card">
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => setOpenSection(isOpen ? null : si)}
                    className="flex flex-1 items-center gap-2 px-3 py-2.5 text-left transition-colors hover:bg-muted/50"
                  >
                    <ChevronDown
                      className={`h-4 w-4 text-muted-foreground transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                    <span className="text-sm font-medium text-foreground">
                      {section.title || `Section ${si + 1} (untitled)`}
                    </span>
                    <span className="text-xs text-muted-foreground">ID: {section.id}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSection(si)}
                    disabled={module.sections.length <= 1}
                    className="mr-2 shrink-0 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive disabled:opacity-30"
                    aria-label="Remove section"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                {isOpen && (
                  <div className="border-t border-border px-4 py-4">
                    <SectionEditor
                      section={section}
                      onChange={(s) => updateSection(si, s)}
                    />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
