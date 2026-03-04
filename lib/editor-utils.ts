import type {
  Course,
  Module,
  Section,
  SectionTabs,
  EssentialQuestionsTab,
  UnderstandingTab,
  LearnTab,
  WatchTab,
  PracticeTab,
  ReflectTab,
  ResourcesTab,
  AssessmentTab,
  RubricItem,
  AssessmentQuestion,
} from "./course-data"

// ── ID helpers ──

let counter = 0
export function uid(prefix = "id") {
  counter++
  return `${prefix}-${Date.now()}-${counter}`
}

// ── Empty template factories ──

export function emptyQuestion(): AssessmentQuestion {
  return {
    id: uid("q"),
    question: "",
    options: ["", "", "", ""],
    correctIndex: 0,
    explanation: "",
  }
}

export function emptyRubricItem(): RubricItem {
  return {
    criterion: "",
    levels: { emerging: "", developing: "", proficient: "", distinguished: "" },
  }
}

export function emptyEssentialQuestions(): EssentialQuestionsTab {
  return { overview: "", questions: [""] }
}

export function emptyUnderstanding(): UnderstandingTab {
  return {
    essentialUnderstanding: "",
    enduring: [""],
    rubric: [emptyRubricItem()],
  }
}

export function emptyLearn(): LearnTab {
  return { content: "", keyTerms: [{ term: "", definition: "" }] }
}

export function emptyWatch(): WatchTab {
  return { videos: [{ title: "", url: "", duration: "", description: "" }] }
}

export function emptyPractice(): PracticeTab {
  return { prompt: "", systemContext: "" }
}

export function emptyReflect(): ReflectTab {
  return { prompt: "", systemContext: "" }
}

export function emptyResources(): ResourcesTab {
  return { items: [{ title: "", url: "", type: "article", description: "" }] }
}

export function emptyAssessment(): AssessmentTab {
  return { questions: [emptyQuestion()], passingScore: 80, maxAttempts: 3 }
}

export function emptyTabs(): SectionTabs {
  return {
    essentialQuestions: emptyEssentialQuestions(),
    understanding: emptyUnderstanding(),
    learn: emptyLearn(),
    watch: emptyWatch(),
    practice: emptyPractice(),
    reflect: emptyReflect(),
    resources: emptyResources(),
    assessment: emptyAssessment(),
  }
}

export function emptySection(moduleIndex: number, sectionIndex: number): Section {
  return {
    id: `${moduleIndex + 1}-${sectionIndex + 1}`,
    title: "",
    tabs: emptyTabs(),
  }
}

export function emptyModule(moduleIndex: number): Module {
  return {
    id: `mod-${moduleIndex + 1}`,
    title: "",
    description: "",
    sections: [emptySection(moduleIndex, 0)],
  }
}

export function emptyJourneyStages() {
  return [
    { label: "Starting Point", description: "", position: 15 },
    { label: "The Challenge", description: "", position: 75 },
    { label: "Transformation", description: "", position: 5 },
  ]
}

export function emptyCourse(): Course {
  return {
    id: uid("course"),
    title: "",
    subtitle: "",
    description: "",
    heroImage: "/images/course-hero.jpg",
    journeyStages: emptyJourneyStages(),
    certificateConfig: {
      instructorName: "",
      instructorSignatureUrl: "",
      directorName: "",
      directorSignatureUrl: "",
      logoUrl: "",
      ceuApprovals: [],
    },
    modules: [emptyModule(0)],
  }
}

// ── localStorage helpers ──

const STORAGE_KEY = "course-editor-data"

export function loadEditorData(): Course | null {
  if (typeof window === "undefined") return null
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as Course
  } catch {
    return null
  }
}

export function saveEditorData(course: Course) {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(course))
}

export function clearEditorData() {
  if (typeof window === "undefined") return
  localStorage.removeItem(STORAGE_KEY)
}

// ── Export helpers ──

export function exportAsJSON(course: Course) {
  const json = JSON.stringify(course, null, 2)
  const blob = new Blob([json], { type: "application/json" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = `${course.title || "course"}-data.json`.replace(/\s+/g, "-").toLowerCase()
  a.click()
  URL.revokeObjectURL(url)
}

export function courseToTypeScript(course: Course): string {
  const json = JSON.stringify(course, null, 2)
  return `import type { Course } from "./course-data"\n\nexport const demoCourse: Course = ${json}\n`
}

export async function importFromJSON(file: File): Promise<Course> {
  const text = await file.text()
  const data = JSON.parse(text)
  // Basic validation
  if (!data.title || !Array.isArray(data.modules)) {
    throw new Error("Invalid course data: missing title or modules array.")
  }
  return data as Course
}
