// ── Course Data Types ──

export interface CEUApproval {
  profession: string
  state: string
  hours: number
  approvalNumber?: string
}

export interface CertificateConfig {
  instructorName: string
  instructorSignatureUrl: string
  directorName: string
  directorSignatureUrl: string
  logoUrl?: string
  ceuApprovals?: CEUApproval[]
}

export interface Course {
  id: string
  title: string
  subtitle: string
  description: string
  heroImage: string
  journeyStages?: JourneyStage[]
  certificateConfig?: CertificateConfig
  modules: Module[]
}

export interface Module {
  id: string
  title: string
  description: string
  sections: Section[]
}

export interface Section {
  id: string
  title: string
  tabs: SectionTabs
}

export interface SectionTabs {
  essentialQuestions: EssentialQuestionsTab
  understanding: UnderstandingTab
  learn: LearnTab
  watch: WatchTab
  practice: PracticeTab
  reflect: ReflectTab
  resources: ResourcesTab
  assessment: AssessmentTab
  externalTools?: ExternalTool[]
}

export interface EssentialQuestionsTab {
  questions: string[]
  overview: string
}

export interface UnderstandingTab {
  essentialUnderstanding: string
  enduring: string[]
  rubric: RubricItem[]
}

export interface RubricItem {
  criterion: string
  levels: {
    emerging: string
    developing: string
    proficient: string
    distinguished: string
  }
}

export interface LearnTab {
  content: string
  keyTerms: { term: string; definition: string }[]
}

export interface WatchTab {
  videos: { title: string; url: string; duration: string; description: string }[]
}

export interface PracticeTab {
  prompt: string
  systemContext: string
}

export interface ReflectTab {
  prompt: string
  systemContext: string
}

export interface ResourcesTab {
  items: { title: string; url: string; type: string; description: string }[]
}

export interface AssessmentTab {
  questions: AssessmentQuestion[]
  passingScore: number
  maxAttempts: number
}

export interface AssessmentQuestion {
  id: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface ExternalTool {
  title: string
  url: string
  description: string
  /** Optional height in px for the iframe embed; defaults to 600 */
  height?: number
}

// ── Narrative Arc Stages ──
export interface JourneyStage {
  label: string
  description: string
  position: number // 0-100 vertical position (0 = top/comfort, 100 = bottom/challenge)
}

export const journeyStages: JourneyStage[] = [
  { label: "Comfort Zone", description: "You begin with what you know -- current practice feels familiar and safe.", position: 15 },
  { label: "The Call", description: "New ideas challenge old assumptions. Something needs to change.", position: 30 },
  { label: "Descent", description: "Deep inquiry into complexity. The old map no longer fits the new terrain.", position: 75 },
  { label: "The Crucible", description: "Wrestling with the hardest questions. This is where real learning happens.", position: 95 },
  { label: "Insight", description: "Breakthrough -- new understanding begins to crystallize.", position: 55 },
  { label: "Integration", description: "Connecting new knowledge to practice. Theory meets action.", position: 30 },
  { label: "Mastery", description: "You emerge transformed -- ready to lead with confidence and clarity.", position: 5 },
]

// ── Demo Course ──
export const demoCourse: Course = {
  id: "course-1",
  title: "Transforming Instructional Practice",
  subtitle: "A Professional Development Journey for Educators",
  description:
    "This course guides you through a transformative journey of instructional growth. Beginning with the foundations of effective teaching, you will descend into the complexities of differentiated instruction, grapple with the challenges of assessment design, and emerge with a renewed, evidence-based approach to student learning. Each module builds on the last, following the natural arc of professional growth -- from comfort through challenge to mastery.",
  heroImage: "/images/course-hero.jpg",
  journeyStages: journeyStages,
  certificateConfig: {
    instructorName: "Dr. Russ L'HommeDieu, DPT",
    instructorSignatureUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Dr%20Russ%27%20Signature_0002.PNG-Rcu3jUsqGQ7rjqIpbcXyJOpLsNHYeH.png",
    directorName: "Dr. Russ L'HommeDieu, DPT",
    directorSignatureUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Dr%20Russ%27%20Signature_0002.PNG-Rcu3jUsqGQ7rjqIpbcXyJOpLsNHYeH.png",
    logoUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/PI%20Logo%20Long2t.PNG-Cfoco7mlnl0zBlK0Tf0Ni0fIHR9RvC.png",
    ceuApprovals: [
      { profession: "Physical Therapy", state: "Florida", hours: 3, approvalNumber: "PT-2026-001" },
      { profession: "Occupational Therapy", state: "Florida", hours: 3, approvalNumber: "OT-2026-001" },
      { profession: "National Board for Health and Wellness Coaching (NBHWC)", state: "National", hours: 3, approvalNumber: "" },
    ],
  },
  modules: [
    {
      id: "module-1",
      title: "Foundations of Effective Instruction",
      description:
        "Examine the core principles that underpin powerful teaching and learning. This module establishes the shared language and mental models you will carry through the rest of the course.",
      sections: [
        {
          id: "section-1-1",
          title: "What Makes Teaching Effective?",
          tabs: {
            essentialQuestions: {
              questions: [
                "What distinguishes effective instruction from mere content delivery?",
                "How do our assumptions about learning shape our practice?",
                "What evidence should we use to judge teaching quality?",
              ],
              overview:
                "In this section, you will examine the research base for effective instruction and confront your own assumptions about what it means to teach well.",
            },
            understanding: {
              essentialUnderstanding:
                "Effective teaching is not about what the teacher does -- it is about what the learner experiences, and every instructional choice must be evaluated by its impact on student learning.",
              enduring: [
                "Effective teaching is defined by student outcomes, not teacher performance.",
                "Reflective practice requires continuously examining the relationship between instruction and learning.",
                "Evidence-based decision making is the foundation of professional growth.",
              ],
              rubric: [
                {
                  criterion: "Articulating Effective Instruction",
                  levels: {
                    emerging: "Describes teaching in terms of teacher actions only.",
                    developing: "Begins to connect teacher actions to student outcomes but relies on anecdote.",
                    proficient: "Consistently grounds descriptions of effective teaching in student learning evidence.",
                    distinguished: "Articulates a nuanced, research-based framework for evaluating instructional effectiveness.",
                  },
                },
                {
                  criterion: "Self-Assessment of Practice",
                  levels: {
                    emerging: "Struggles to identify areas for growth in own practice.",
                    developing: "Identifies surface-level areas for improvement.",
                    proficient: "Uses evidence to pinpoint specific instructional shifts needed.",
                    distinguished: "Engages in deep, systematic self-assessment that drives iterative improvement.",
                  },
                },
              ],
            },
            learn: {
              content: `## The Research Base for Effective Instruction

Decades of educational research have converged on a set of principles that reliably produce strong student outcomes. These are not prescriptions for a single style of teaching -- they are the underlying structures that effective instruction shares across contexts.

### Key Principles

**1. Clarity of Purpose**
Students learn more when they understand *what* they are learning and *why* it matters. This goes beyond posting an objective on the board -- it means designing every activity with a clear connection to the learning goal.

**2. Active Engagement**
Learning requires cognitive effort. Passive listening produces shallow understanding at best. Effective instruction places the cognitive work where it belongs: with the learner.

**3. Formative Assessment**
The most powerful instructional tool is the feedback loop. Teachers who continuously check for understanding and adjust instruction in real time produce dramatically better outcomes than those who wait for summative assessments.

**4. Metacognition**
Students who are taught to think about their own thinking become more effective learners. This means teaching strategies explicitly and giving students practice in monitoring their own understanding.

### The Shift from Teaching to Learning

The fundamental insight of modern instructional research is a shift in focus: from what the teacher *does* to what the student *experiences*. This is not about reducing the teacher's role -- it is about redefining it. The effective teacher is not a performer; they are an architect of learning experiences.`,
              keyTerms: [
                { term: "Formative Assessment", definition: "Ongoing assessment used to monitor student learning and provide feedback that can be used to improve instruction in real time." },
                { term: "Metacognition", definition: "Awareness and understanding of one's own thought processes. The ability to think about thinking." },
                { term: "Cognitive Load", definition: "The total amount of mental effort being used in working memory. Effective instruction manages cognitive load to optimize learning." },
                { term: "Transfer", definition: "The ability to apply what has been learned in one context to new, unfamiliar contexts." },
              ],
            },
            watch: {
              videos: [
                {
                  title: "The Science of How We Learn",
                  url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
                  duration: "12:34",
                  description: "An overview of the cognitive science research that informs modern instructional practice.",
                },
                {
                  title: "From Teaching to Learning: A Paradigm Shift",
                  url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
                  duration: "8:21",
                  description: "How the best educators shifted their focus from delivery to design.",
                },
              ],
            },
            practice: {
              prompt:
                "Reflect on a recent lesson you taught. Describe it in detail, then analyze it through the lens of the four key principles (Clarity of Purpose, Active Engagement, Formative Assessment, Metacognition). Where did your instruction align with these principles? Where did it fall short? What specific changes would you make?",
              systemContext:
                "You are a cognitive dialogue partner helping an educator analyze their instructional practice. Your role is to evaluate their response against the rubric for this section. Focus on ONE or TWO specific areas for improvement at a time -- never overwhelm with a long list. Ask probing questions. Push them to go deeper into evidence and specifics rather than generalities. Reference the key principles from the Learn content when appropriate. Be direct but encouraging.",
            },
            reflect: {
              prompt:
                "What assumptions about teaching and learning have you carried into this section? How have they been challenged or confirmed? What does this mean for your practice going forward?",
              systemContext:
                "You are a coaching dialogue partner -- a wise mentor who helps educators process their learning emotionally and professionally. Your role is NOT to evaluate against a rubric. Instead, help them explore their feelings about the material, connect it to their lived experience, build confidence, and develop self-efficacy. Ask open-ended questions. Validate struggle. Celebrate insight. Help them see the connection between discomfort and growth.",
            },
            resources: {
              items: [
                {
                  title: "Visible Learning by John Hattie",
                  url: "https://www.visiblelearningmetax.com/",
                  type: "book",
                  description: "The definitive meta-analysis of factors influencing student achievement.",
                },
                {
                  title: "How People Learn (National Academies Press)",
                  url: "https://nap.nationalacademies.org/catalog/9853/how-people-learn-brain-mind-experience-and-school-expanded-edition",
                  type: "book",
                  description: "A foundational text on the science of learning and its implications for teaching.",
                },
                {
                  title: "Retrieval Practice Research Summary",
                  url: "https://www.retrievalpractice.org/research-summaries",
                  type: "article",
                  description: "An accessible summary of the research on retrieval practice and its effects on learning.",
                },
              ],
            },
            assessment: {
              questions: [
                {
                  id: "q1",
                  question: "According to the research base, what is the most significant shift in understanding effective instruction?",
                  options: [
                    "From group work to individual work",
                    "From teacher performance to student learning experience",
                    "From technology use to traditional methods",
                    "From standardized testing to portfolio assessment",
                  ],
                  correctIndex: 1,
                  explanation: "The fundamental insight of modern instructional research is the shift from focusing on what the teacher does to what the student experiences.",
                },
                {
                  id: "q2",
                  question: "Which of the following best describes formative assessment?",
                  options: [
                    "A final exam given at the end of a unit",
                    "A standardized test used for accountability",
                    "Ongoing assessment used to monitor learning and adjust instruction in real time",
                    "A self-assessment completed by students at the end of the year",
                  ],
                  correctIndex: 2,
                  explanation: "Formative assessment is the ongoing process of checking for understanding and using that information to improve instruction as it happens.",
                },
                {
                  id: "q3",
                  question: "What does metacognition refer to in the context of instruction?",
                  options: [
                    "Using multiple teaching strategies in a single lesson",
                    "Awareness and understanding of one's own thought processes",
                    "The ability to memorize large amounts of information",
                    "Teaching content across multiple subject areas",
                  ],
                  correctIndex: 1,
                  explanation: "Metacognition is the ability to think about one's own thinking -- monitoring understanding, recognizing confusion, and deploying strategies.",
                },
                {
                  id: "q4",
                  question: "Why is 'clarity of purpose' considered a key principle of effective instruction?",
                  options: [
                    "It helps teachers write better lesson plans",
                    "It ensures students understand what they are learning and why it matters",
                    "It allows administrators to evaluate teachers more easily",
                    "It reduces the need for differentiation",
                  ],
                  correctIndex: 1,
                  explanation: "Clarity of purpose means designing every activity with a clear connection to the learning goal so students understand what they are learning and why.",
                },
                {
                  id: "q5",
                  question: "What is the primary role of the effective teacher according to the research?",
                  options: [
                    "Content expert and lecturer",
                    "Classroom manager and disciplinarian",
                    "Architect of learning experiences",
                    "Technology integrator",
                  ],
                  correctIndex: 2,
                  explanation: "The effective teacher is not a performer but an architect of learning experiences -- designing the conditions for deep student learning.",
                },
              ],
              passingScore: 80,
              maxAttempts: 3,
            },
          },
        },
        {
          id: "section-1-2",
          title: "The Reflective Practitioner",
          tabs: {
            essentialQuestions: {
              questions: [
                "What does it mean to be a reflective practitioner?",
                "How can systematic reflection improve instructional outcomes?",
                "What structures support ongoing professional reflection?",
              ],
              overview:
                "This section introduces the habits and structures of reflective practice that will sustain your growth long after this course ends.",
            },
            understanding: {
              essentialUnderstanding:
                "Without deliberate structure, reflection simply reinforces what we already believe -- real professional growth requires evidence-based self-examination that challenges our assumptions.",
              enduring: [
                "Reflection without structure leads to confirmation bias.",
                "Effective reflection is evidence-based, not opinion-based.",
                "Growth requires both individual reflection and collaborative inquiry.",
              ],
              rubric: [
                {
                  criterion: "Quality of Reflection",
                  levels: {
                    emerging: "Reflection is superficial or purely descriptive.",
                    developing: "Reflection begins to analyze but stays at the surface level.",
                    proficient: "Reflection is analytical, evidence-based, and action-oriented.",
                    distinguished: "Reflection demonstrates deep critical thinking and generates specific, actionable insights.",
                  },
                },
              ],
            },
            learn: {
              content: `## The Reflective Practitioner

Donald Schon introduced the concept of the reflective practitioner in 1983, distinguishing between "reflection-in-action" (thinking on your feet during teaching) and "reflection-on-action" (deliberate analysis after the fact).

### Why Structure Matters

Unstructured reflection tends to confirm what we already believe. We naturally seek evidence that supports our existing mental models and ignore evidence that challenges them. This is confirmation bias, and it is the enemy of growth.

### A Framework for Structured Reflection

**1. Describe** -- What happened? Stick to observable facts.
**2. Analyze** -- Why did it happen? What patterns do you notice?
**3. Evaluate** -- What was the impact on student learning? What evidence do you have?
**4. Plan** -- What will you do differently? Be specific.

This cycle repeats continuously. The goal is not perfection -- it is iterative improvement grounded in evidence.`,
              keyTerms: [
                { term: "Reflection-in-Action", definition: "Thinking and adjusting during the act of teaching." },
                { term: "Reflection-on-Action", definition: "Deliberate, structured analysis of practice after the fact." },
                { term: "Confirmation Bias", definition: "The tendency to search for and interpret information in a way that confirms one's existing beliefs." },
              ],
            },
            watch: {
              videos: [
                {
                  title: "The Power of Reflective Practice",
                  url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
                  duration: "10:15",
                  description: "How structured reflection transforms teaching practice over time.",
                },
              ],
            },
            practice: {
              prompt:
                "Using the Describe-Analyze-Evaluate-Plan framework, reflect on a lesson from the past week. Be specific and evidence-based in each stage.",
              systemContext:
                "You are a cognitive dialogue partner helping an educator develop structured reflection skills. Evaluate their response against the reflection quality rubric. Push for specificity -- if they are vague, ask for concrete examples. If they skip a stage of the framework, redirect them. Focus on one or two areas for improvement at a time.",
            },
            reflect: {
              prompt:
                "How comfortable are you with the idea that reflection might reveal uncomfortable truths about your practice? What support do you need to engage honestly with this process?",
              systemContext:
                "You are a coaching dialogue partner. This is a vulnerable topic -- help the educator feel safe exploring their feelings about self-examination. Normalize discomfort. Share (briefly) that all growing professionals experience this. Help them develop strategies for staying open to feedback. Build self-efficacy.",
            },
            resources: {
              items: [
                {
                  title: "The Reflective Practitioner by Donald Schon",
                  url: "https://www.amazon.com/Reflective-Practitioner-Professionals-Think-Action/dp/0465068782",
                  type: "book",
                  description: "The foundational text on reflective practice in professional contexts.",
                },
              ],
            },
            assessment: {
              questions: [
                {
                  id: "q1-2-1",
                  question: "What is the key difference between reflection-in-action and reflection-on-action?",
                  options: [
                    "One is written and the other is verbal",
                    "One happens during teaching and the other happens after",
                    "One is formal and the other is informal",
                    "One is individual and the other is collaborative",
                  ],
                  correctIndex: 1,
                  explanation: "Reflection-in-action is thinking on your feet during the act of teaching, while reflection-on-action is deliberate analysis after the fact.",
                },
                {
                  id: "q1-2-2",
                  question: "Why does unstructured reflection tend to be ineffective?",
                  options: [
                    "It takes too much time",
                    "It tends to confirm existing beliefs rather than challenge them",
                    "Teachers do not have enough experience to reflect",
                    "It requires special training to do correctly",
                  ],
                  correctIndex: 1,
                  explanation: "Unstructured reflection is vulnerable to confirmation bias -- we naturally seek evidence that supports what we already believe.",
                },
                {
                  id: "q1-2-3",
                  question: "What are the four stages of the structured reflection framework?",
                  options: [
                    "Plan, Teach, Assess, Grade",
                    "Describe, Analyze, Evaluate, Plan",
                    "Observe, Question, Hypothesize, Test",
                    "Read, Write, Discuss, Present",
                  ],
                  correctIndex: 1,
                  explanation: "The framework follows: Describe (what happened), Analyze (why), Evaluate (impact on learning), Plan (what to change).",
                },
              ],
              passingScore: 80,
              maxAttempts: 3,
            },
          },
        },
      ],
    },
    {
      id: "module-2",
      title: "Designing for Deep Understanding",
      description:
        "Move beyond surface coverage into the architecture of understanding. This module challenges you to rethink what it means for students to truly 'get it.'",
      sections: [
        {
          id: "section-2-1",
          title: "Understanding by Design",
          tabs: {
            essentialQuestions: {
              questions: [
                "What does it mean for a student to truly understand something?",
                "How does backward design differ from traditional lesson planning?",
                "Why should assessment design precede instructional planning?",
              ],
              overview:
                "This section introduces the backward design framework and challenges you to think about the end before the beginning.",
            },
            understanding: {
              essentialUnderstanding:
                "If you want students to truly understand, you must start with the end in mind -- design the evidence of understanding first, then build the learning experiences that get students there.",
              enduring: [
                "Understanding is demonstrated through transfer, not recall.",
                "Backward design ensures alignment between goals, assessments, and instruction.",
                "The quality of assessment design determines the quality of the learning evidence we collect.",
              ],
              rubric: [
                {
                  criterion: "Backward Design Application",
                  levels: {
                    emerging: "Plans lessons starting with activities rather than outcomes.",
                    developing: "Identifies desired outcomes but assessment design is an afterthought.",
                    proficient: "Consistently applies backward design with clear alignment between goals, assessments, and instruction.",
                    distinguished: "Creates sophisticated backward-designed units with multiple forms of evidence for understanding.",
                  },
                },
              ],
            },
            learn: {
              content: `## Understanding by Design

Grant Wiggins and Jay McTighe's Understanding by Design (UbD) framework begins with a simple but radical premise: start with the end in mind.

### The Three Stages of Backward Design

**Stage 1: Identify Desired Results**
What should students understand and be able to do? Not just know -- but truly understand deeply enough to transfer to new contexts.

**Stage 2: Determine Acceptable Evidence**
How will you know if they understand? Design assessments before designing instruction. This is the counterintuitive heart of backward design.

**Stage 3: Plan Learning Experiences**
Only now do you plan the activities and instruction. Every learning experience should connect directly to the evidence you need to collect.

### The Six Facets of Understanding

Wiggins and McTighe identify six facets that indicate genuine understanding:
1. **Explain** -- Provide thorough, justified accounts
2. **Interpret** -- Make meaning through narrative and translation
3. **Apply** -- Use knowledge in new contexts (transfer)
4. **Perspective** -- See from different viewpoints
5. **Empathy** -- Find value in what others might find odd or implausible
6. **Self-Knowledge** -- Know what you don't know`,
              keyTerms: [
                { term: "Backward Design", definition: "A curriculum design approach that starts with the desired end results and works backward to develop instruction." },
                { term: "Transfer", definition: "The ability to apply learning from one context to a new, unfamiliar context -- the hallmark of deep understanding." },
                { term: "Enduring Understanding", definition: "Big ideas that have lasting value beyond the classroom -- the transferable insights at the heart of a discipline." },
              ],
            },
            watch: {
              videos: [
                {
                  title: "Understanding by Design in Practice",
                  url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
                  duration: "15:42",
                  description: "A walkthrough of backward design applied to a real classroom unit.",
                },
              ],
            },
            practice: {
              prompt:
                "Choose a topic you teach. Apply the three stages of backward design: (1) What are the enduring understandings? (2) What evidence would demonstrate genuine understanding (not just recall)? (3) What learning experiences would build toward that evidence? Be specific.",
              systemContext:
                "You are a cognitive dialogue partner helping an educator apply backward design. Evaluate their response against the backward design rubric. Look for: clear enduring understandings (not just content objectives), evidence that goes beyond tests (performance tasks, transfer opportunities), and alignment between all three stages. Push for specificity and challenge vague or surface-level responses. Focus on one or two areas for improvement.",
            },
            reflect: {
              prompt:
                "How does thinking backward feel compared to how you normally plan? What excites you about this approach? What makes you uneasy?",
              systemContext:
                "You are a coaching dialogue partner. Backward design often creates discomfort because it challenges deeply held planning habits. Help the educator process this tension. Validate that the discomfort is normal and productive. Help them identify what specifically feels risky and what feels liberating. Build confidence for trying the approach.",
            },
            resources: {
              items: [
                {
                  title: "Understanding by Design by Wiggins & McTighe",
                  url: "https://www.amazon.com/Understanding-Design-Expanded-Grant-Wiggins/dp/0131950843",
                  type: "book",
                  description: "The foundational text on backward design and the six facets of understanding.",
                },
              ],
            },
            assessment: {
              questions: [
                {
                  id: "q2-1-1",
                  question: "What is the correct order of the three stages in backward design?",
                  options: [
                    "Plan activities, assess, identify goals",
                    "Identify desired results, determine evidence, plan learning experiences",
                    "Assess current knowledge, teach content, test understanding",
                    "Create resources, deliver instruction, evaluate outcomes",
                  ],
                  correctIndex: 1,
                  explanation: "Backward design follows: Stage 1 (identify desired results), Stage 2 (determine acceptable evidence), Stage 3 (plan learning experiences).",
                },
                {
                  id: "q2-1-2",
                  question: "According to Wiggins and McTighe, what is the hallmark of genuine understanding?",
                  options: [
                    "The ability to recall facts accurately",
                    "The ability to transfer learning to new contexts",
                    "The ability to complete assignments on time",
                    "The ability to participate in class discussions",
                  ],
                  correctIndex: 1,
                  explanation: "Understanding is demonstrated through transfer -- applying knowledge in new, unfamiliar contexts -- not merely through recall.",
                },
                {
                  id: "q2-1-3",
                  question: "Why should assessment design precede instructional planning in UbD?",
                  options: [
                    "It saves time in the long run",
                    "It ensures instruction is aligned with the evidence needed to demonstrate understanding",
                    "It makes grading easier",
                    "It is required by most school districts",
                  ],
                  correctIndex: 1,
                  explanation: "Designing assessments first ensures that every instructional decision is aligned with the evidence you need to collect about student understanding.",
                },
              ],
              passingScore: 80,
              maxAttempts: 3,
            },
          },
        },
      ],
    },
  ],
}
