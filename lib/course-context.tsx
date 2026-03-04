"use client"

import { createContext, useContext, useReducer, useEffect, useState, type ReactNode } from "react"

// ── Types ──
export interface Registration {
  name: string
  email: string
  /** Indices of the CEUApproval items the learner selected at registration */
  selectedCEUs?: number[]
}

export interface TabProgress {
  completed: boolean
  data?: Record<string, unknown>
}

export interface SectionProgress {
  tabs: Record<string, TabProgress>
  currentTab: number
}

export interface AssessmentAttempt {
  score: number
  answers: number[]
  timestamp: string
  /** ISO timestamp of when the learner signed the attestation */
  attestedAt?: string
  /** Whether all prior tabs were completed at time of submission */
  allPriorTabsCompleted?: boolean
}

export interface SectionAssessment {
  attempts: AssessmentAttempt[]
  passed: boolean
  bestScore: number
}

export interface CourseProgress {
  sections: Record<string, SectionProgress>
  assessments: Record<string, SectionAssessment>
  currentModuleId: string | null
  currentSectionId: string | null
  completedSections: string[]
  certificateEarned: boolean
}

const TAB_KEYS = [
  "essentialQuestions",
  "understanding",
  "learn",
  "watch",
  "practice",
  "reflect",
  "resources",
  "assessment",
] as const

type Action =
  | { type: "SET_CURRENT_LOCATION"; moduleId: string; sectionId: string }
  | { type: "COMPLETE_TAB"; sectionId: string; tabKey: string }
  | { type: "SET_CURRENT_TAB"; sectionId: string; tabIndex: number }
  | { type: "RECORD_ASSESSMENT"; sectionId: string; attempt: AssessmentAttempt; passed: boolean }
  | { type: "COMPLETE_SECTION"; sectionId: string }
  | { type: "EARN_CERTIFICATE" }
  | { type: "RESET_PROGRESS" }
  | { type: "LOAD_STATE"; state: CourseProgress }

function getInitialState(): CourseProgress {
  return {
    sections: {},
    assessments: {},
    currentModuleId: null,
    currentSectionId: null,
    completedSections: [],
    certificateEarned: false,
  }
}

function getSectionProgress(state: CourseProgress, sectionId: string): SectionProgress {
  return (
    state.sections[sectionId] ?? {
      tabs: {},
      currentTab: 0,
    }
  )
}

function reducer(state: CourseProgress, action: Action): CourseProgress {
  switch (action.type) {
    case "SET_CURRENT_LOCATION":
      return { ...state, currentModuleId: action.moduleId, currentSectionId: action.sectionId }

    case "COMPLETE_TAB": {
      const section = getSectionProgress(state, action.sectionId)
      return {
        ...state,
        sections: {
          ...state.sections,
          [action.sectionId]: {
            ...section,
            tabs: {
              ...section.tabs,
              [action.tabKey]: { completed: true },
            },
          },
        },
      }
    }

    case "SET_CURRENT_TAB": {
      const section = getSectionProgress(state, action.sectionId)
      return {
        ...state,
        sections: {
          ...state.sections,
          [action.sectionId]: { ...section, currentTab: action.tabIndex },
        },
      }
    }

    case "RECORD_ASSESSMENT": {
      const existing = state.assessments[action.sectionId]
      const attempts = [...(existing?.attempts ?? []), action.attempt]
      const bestScore = Math.max(existing?.bestScore ?? 0, action.attempt.score)
      return {
        ...state,
        assessments: {
          ...state.assessments,
          [action.sectionId]: {
            attempts,
            passed: action.passed || (existing?.passed ?? false),
            bestScore,
          },
        },
      }
    }

    case "COMPLETE_SECTION":
      return {
        ...state,
        completedSections: state.completedSections.includes(action.sectionId)
          ? state.completedSections
          : [...state.completedSections, action.sectionId],
      }

    case "EARN_CERTIFICATE":
      return { ...state, certificateEarned: true }

    case "RESET_PROGRESS":
      return getInitialState()

    case "LOAD_STATE":
      return action.state

    default:
      return state
  }
}

// ── Context ──
interface CourseContextValue {
  progress: CourseProgress
  dispatch: React.Dispatch<Action>
  isTabUnlocked: (sectionId: string, tabIndex: number, dynamicKeys?: readonly string[]) => boolean
  getHighestUnlockedTab: (sectionId: string, dynamicKeys?: readonly string[]) => number
  tabKeys: typeof TAB_KEYS
  registration: Registration | null
  registerUser: (name: string, email: string, selectedCEUs?: number[]) => void
}

const CourseContext = createContext<CourseContextValue | null>(null)

const STORAGE_KEY = "course-progress"
const REGISTRATION_KEY = "course-registration"

export function CourseProvider({ children }: { children: ReactNode }) {
  const [progress, dispatch] = useReducer(reducer, getInitialState())
  const [registration, setRegistration] = useState<Registration | null>(null)

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        dispatch({ type: "LOAD_STATE", state: JSON.parse(saved) })
      }
      const savedReg = localStorage.getItem(REGISTRATION_KEY)
      if (savedReg) {
        setRegistration(JSON.parse(savedReg))
      }
    } catch {
      // ignore
    }
  }, [])

  function registerUser(name: string, email: string, selectedCEUs?: number[]) {
    const reg: Registration = { name, email, selectedCEUs }
    setRegistration(reg)
    try {
      localStorage.setItem(REGISTRATION_KEY, JSON.stringify(reg))
    } catch {
      // ignore
    }
  }

  // Persist on change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // ignore
    }
  }, [progress])

  function isTabUnlocked(sectionId: string, tabIndex: number, dynamicKeys?: readonly string[]): boolean {
    if (tabIndex === 0) return true
    const section = progress.sections[sectionId]
    if (!section) return tabIndex === 0
    const keys = dynamicKeys ?? TAB_KEYS
    // Each previous tab must be completed
    for (let i = 0; i < tabIndex; i++) {
      const key = keys[i]
      if (!section.tabs[key]?.completed) return false
    }
    return true
  }

  function getHighestUnlockedTab(sectionId: string, dynamicKeys?: readonly string[]): number {
    const keys = dynamicKeys ?? TAB_KEYS
    for (let i = keys.length - 1; i >= 0; i--) {
      if (isTabUnlocked(sectionId, i, dynamicKeys)) return i
    }
    return 0
  }

  return (
    <CourseContext.Provider value={{ progress, dispatch, isTabUnlocked, getHighestUnlockedTab, tabKeys: TAB_KEYS, registration, registerUser }}>
      {children}
    </CourseContext.Provider>
  )
}

export function useCourse() {
  const ctx = useContext(CourseContext)
  if (!ctx) throw new Error("useCourse must be used within CourseProvider")
  return ctx
}
