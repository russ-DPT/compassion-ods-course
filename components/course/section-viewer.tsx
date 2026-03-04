"use client"

import { useCourse } from "@/lib/course-context"
import { RegistrationGate } from "@/components/course/registration-gate"
import type { Section, Module, CertificateConfig } from "@/lib/course-data"
import { EssentialQuestionsTab } from "@/components/tabs/essential-questions-tab"
import { UnderstandingTab } from "@/components/tabs/understanding-tab"
import { LearnTab } from "@/components/tabs/learn-tab"
import { WatchTab } from "@/components/tabs/watch-tab"
import { PracticeTab } from "@/components/tabs/practice-tab"
import { ReflectTab } from "@/components/tabs/reflect-tab"
import { ResourcesTab } from "@/components/tabs/resources-tab"
import { AssessmentTab } from "@/components/tabs/assessment-tab"
import { ExternalToolsTab } from "@/components/tabs/external-tools-tab"
import { useEffect, useState, useRef, useCallback } from "react"
import { VoicePicker } from "@/components/ui/voice-picker"
import {
  HelpCircle,
  Target,
  BookOpen,
  Play,
  Brain,
  Heart,
  FolderOpen,
  ClipboardCheck,
  Lock,
  Check,
  ArrowLeft,
  ChevronRight,
  Puzzle,
} from "lucide-react"
import Link from "next/link"

const BASE_TABS = [
  { key: "essentialQuestions", label: "Guiding Questions", icon: HelpCircle },
  { key: "understanding", label: "Understanding & Rubrics", icon: Target },
  { key: "learn", label: "Learn", icon: BookOpen },
  { key: "watch", label: "Watch", icon: Play },
  { key: "practice", label: "Practice", icon: Brain },
  { key: "reflect", label: "Reflect", icon: Heart },
  { key: "resources", label: "Resources", icon: FolderOpen },
  { key: "assessment", label: "Assessment", icon: ClipboardCheck },
] as const

const EXTERNAL_TOOLS_TAB = { key: "externalTools" as const, label: "External Tools", icon: Puzzle }

function buildTabMeta(section: Section) {
  const tabs = [...BASE_TABS]
  if (section.tabs.externalTools && section.tabs.externalTools.length > 0) {
    // Insert External Tools before Resources (index 6)
    tabs.splice(6, 0, EXTERNAL_TOOLS_TAB as typeof tabs[number])
  }
  return tabs
}

interface Props {
  section: Section
  module: Module
  certificateConfig?: CertificateConfig
  courseTitle?: string
  allSectionIds?: string[]
  nextSectionHref?: string
  nextSectionLabel?: string
}

export function SectionViewer({ section, module, certificateConfig, courseTitle, allSectionIds, nextSectionHref, nextSectionLabel }: Props) {
  const { progress, dispatch, isTabUnlocked } = useCourse()
  const sectionProgress = progress.sections[section.id]
  const [activeTab, setActiveTab] = useState(sectionProgress?.currentTab ?? 0)
  const TAB_META = buildTabMeta(section)
  const dynamicKeys = TAB_META.map((t) => t.key)
  const mainRef = useRef<HTMLElement>(null)
  const [isSpeaking, setIsSpeaking] = useState(false)

  const handleSpeak = useCallback((voice: SpeechSynthesisVoice | null) => {
    const el = mainRef.current
    if (!el) return
    const text = el.innerText?.trim()
    if (!text) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    if (voice) utterance.voice = voice
    utterance.rate = 0.92
    utterance.pitch = 1.0
    utterance.onend = () => setIsSpeaking(false)
    utterance.onerror = () => setIsSpeaking(false)
    setIsSpeaking(true)
    window.speechSynthesis.speak(utterance)
  }, [])

  const handleStopSpeaking = useCallback(() => {
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
  }, [])

  useEffect(() => {
    dispatch({ type: "SET_CURRENT_LOCATION", moduleId: module.id, sectionId: section.id })
  }, [dispatch, module.id, section.id])

  useEffect(() => {
    dispatch({ type: "SET_CURRENT_TAB", sectionId: section.id, tabIndex: activeTab })
  }, [dispatch, section.id, activeTab])

  function handleTabClick(index: number) {
    if (isTabUnlocked(section.id, index, dynamicKeys)) {
      window.speechSynthesis.cancel()
      setIsSpeaking(false)
      setActiveTab(index)
    }
  }

  const nextTabLabel = activeTab < TAB_META.length - 1 ? TAB_META[activeTab + 1].label : undefined
  const goToNextTab = activeTab < TAB_META.length - 1
    ? () => {
        const next = activeTab + 1
        if (isTabUnlocked(section.id, next, dynamicKeys)) setActiveTab(next)
      }
    : undefined

  function renderTabContent() {
    const currentKey = TAB_META[activeTab]?.key
    switch (currentKey) {
      case "essentialQuestions":
        return <EssentialQuestionsTab data={section.tabs.essentialQuestions} sectionId={section.id} nextTabLabel={nextTabLabel} onNextTab={goToNextTab} />
      case "understanding":
        return <UnderstandingTab data={section.tabs.understanding} sectionId={section.id} nextTabLabel={nextTabLabel} onNextTab={goToNextTab} />
      case "learn":
        return <LearnTab data={section.tabs.learn} sectionId={section.id} nextTabLabel={nextTabLabel} onNextTab={goToNextTab} />
      case "watch":
        return <WatchTab data={section.tabs.watch} sectionId={section.id} nextTabLabel={nextTabLabel} onNextTab={goToNextTab} />
      case "practice":
        return (
          <PracticeTab
            data={section.tabs.practice}
            rubricData={section.tabs.understanding}
            sectionId={section.id}
            sectionTitle={section.title}
            nextTabLabel={nextTabLabel}
            onNextTab={goToNextTab}
          />
        )
      case "reflect":
        return (
          <ReflectTab
            data={section.tabs.reflect}
            sectionId={section.id}
            sectionTitle={section.title}
            nextTabLabel={nextTabLabel}
            onNextTab={goToNextTab}
          />
        )
      case "externalTools":
        return <ExternalToolsTab data={section.tabs.externalTools || []} sectionId={section.id} nextTabLabel={nextTabLabel} onNextTab={goToNextTab} />
      case "resources":
        return <ResourcesTab data={section.tabs.resources} sectionId={section.id} nextTabLabel={nextTabLabel} onNextTab={goToNextTab} />
      case "assessment":
        return (
          <AssessmentTab
            data={section.tabs.assessment}
            sectionId={section.id}
            certificateConfig={certificateConfig}
            priorTabKeys={dynamicKeys.filter((k) => k !== "assessment")}
            courseTitle={courseTitle}
            allSectionIds={allSectionIds}
            nextSectionHref={nextSectionHref}
            nextSectionLabel={nextSectionLabel}
          />
        )
      default:
        return null
    }
  }

  return (
    <RegistrationGate availableCEUs={certificateConfig?.ceuApprovals}>
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-6 py-4">
          <Link href="/" className="flex items-center gap-1.5 rounded-md px-2 py-1 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            <span>Home</span>
          </Link>
          <div className="flex flex-1 items-center gap-2 text-sm text-muted-foreground">
            <span>{module.title}</span>
            <ChevronRight className="h-3 w-3" />
            <span className="font-medium text-foreground">{section.title}</span>
          </div>
          <VoicePicker
            onSpeak={handleSpeak}
            isSpeaking={isSpeaking}
            onStop={handleStopSpeaking}
          />
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl flex-col lg:flex-row">
        {/* Tab navigation sidebar */}
        <nav className="w-full shrink-0 border-b border-border bg-card lg:w-64 lg:border-b-0 lg:border-r lg:min-h-[calc(100vh-65px)]">
          <div className="p-4">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Section Progress
            </h2>
            <div className="space-y-1">
              {TAB_META.map((tab, i) => {
                const unlocked = isTabUnlocked(section.id, i, dynamicKeys)
                const completed = sectionProgress?.tabs[tab.key]?.completed
                const isActive = activeTab === i
                const Icon = tab.icon

                return (
                  <button
                    key={tab.key}
                    onClick={() => handleTabClick(i)}
                    disabled={!unlocked}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : unlocked
                        ? "text-foreground hover:bg-secondary"
                        : "cursor-not-allowed text-muted-foreground/50"
                    }`}
                  >
                    {!unlocked ? (
                      <Lock className="h-4 w-4 shrink-0" />
                    ) : completed ? (
                      <Check className="h-4 w-4 shrink-0" />
                    ) : (
                      <Icon className="h-4 w-4 shrink-0" />
                    )}
                    <span className="truncate">{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </nav>

        {/* Tab content */}
        <main ref={mainRef} className="flex-1 px-6 pb-16">
          {renderTabContent()}
        </main>
      </div>
    </div>
    </RegistrationGate>
  )
}
