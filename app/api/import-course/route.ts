import { generateText, Output } from "ai"
import * as z from "zod"
import { isAdminAuthenticated } from "@/lib/admin-auth"

export const maxDuration = 120

const rubricItemSchema = z.object({
  criterion: z.string().describe("Name of the rubric criterion"),
  levels: z.object({
    emerging: z.string().describe("Description for the emerging/beginning level"),
    developing: z.string().describe("Description for the developing/progressing level"),
    proficient: z.string().describe("Description for the proficient/meeting expectations level"),
    distinguished: z.string().describe("Description for the distinguished/exceeding level"),
  }),
})

const assessmentQuestionSchema = z.object({
  id: z.string().describe("Unique ID like q-1, q-2, etc."),
  question: z.string().describe("The assessment question"),
  options: z.array(z.string()).describe("Array of 4 answer choices"),
  correctIndex: z.number().describe("Zero-based index of the correct answer"),
  explanation: z.string().describe("Brief explanation of why the correct answer is right"),
})

const sectionSchema = z.object({
  id: z.string().describe("Section ID like 1-1, 1-2, 2-1, etc."),
  title: z.string().describe("Section title"),
  tabs: z.object({
    essentialQuestions: z.object({
      overview: z.string().describe("Brief overview paragraph for this section"),
      questions: z.array(z.string()).describe("2-4 guiding questions that guide inquiry"),
    }),
    understanding: z.object({
      essentialUnderstanding: z.string().describe("ONE single memorable statement that captures the entire lesson -- sticky and concise"),
      enduring: z.array(z.string()).describe("2-4 supporting enduring understanding statements"),
      rubric: z.array(rubricItemSchema).describe("Rubric criteria with 4 performance levels. Leave as empty array if not applicable."),
    }),
    learn: z.object({
      content: z.string().describe("Main reading content for this section. Use markdown formatting with ## headings, paragraphs, **bold**, etc."),
      keyTerms: z.array(z.object({
        term: z.string(),
        definition: z.string(),
      })).describe("Key vocabulary terms and their definitions"),
    }),
    watch: z.object({
      videos: z.array(z.object({
        title: z.string(),
        url: z.string().describe("YouTube or video embed URL. Use placeholder if not provided."),
        duration: z.string().describe("Duration like '12:30'"),
        description: z.string(),
      })).describe("Videos for this section. Leave as empty array if none mentioned."),
    }),
    practice: z.object({
      prompt: z.string().describe("Student-facing prompt that invites them to apply what they learned. Shown to the student."),
      systemContext: z.string().describe("Hidden AI system instructions that tell the cognitive dialogue AI what this section is about and how to evaluate student responses."),
    }),
    reflect: z.object({
      prompt: z.string().describe("Student-facing reflection prompt encouraging personal connection. Shown to the student."),
      systemContext: z.string().describe("Hidden AI system instructions for the coaching dialogue AI to guide reflective conversation."),
    }),
    resources: z.object({
      items: z.array(z.object({
        title: z.string(),
        url: z.string().describe("URL or placeholder"),
        type: z.string().describe("One of: article, book, video, pdf, website"),
        description: z.string(),
      })).describe("Supplementary resources. Leave as empty array if none mentioned."),
    }),
    assessment: z.object({
      questions: z.array(assessmentQuestionSchema).describe("3-5 multiple-choice questions testing understanding. Leave as empty array if not provided."),
      passingScore: z.number().describe("Passing score percentage, default 80"),
      maxAttempts: z.number().describe("Maximum attempts allowed, default 3"),
    }),
  }),
})

const courseSchema = z.object({
  id: z.string().describe("Unique course ID like course-1"),
  title: z.string().describe("Course title"),
  subtitle: z.string().describe("Course subtitle"),
  description: z.string().describe("Big-picture description of the entire course"),
  heroImage: z.string().describe("Always use /images/course-hero.jpg"),
  modules: z.array(z.object({
    id: z.string().describe("Module ID like mod-1, mod-2"),
    title: z.string().describe("Module title"),
    description: z.string().describe("Brief description of what this module covers"),
    sections: z.array(sectionSchema),
  })),
})

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { text } = await req.json()

  if (!text || typeof text !== "string" || text.trim().length < 20) {
    return Response.json({ error: "Please provide course content text (at least a few sentences)." }, { status: 400 })
  }

  try {
    const { output } = await generateText({
      model: "openai/gpt-4o-mini",
      output: Output.object({ schema: courseSchema }),
      messages: [
        {
          role: "system",
          content: `You are a course content parser for a professional development platform for educators.

Your job is to take raw text content (notes, outlines, documents, syllabi, etc.) and transform it into a fully structured course with modules and sections.

IMPORTANT RULES:
- Each section MUST have all 8 tabs filled out as best you can from the source material.
- If the source material doesn't have enough detail for a tab, generate reasonable placeholder content that fits the topic.
- The "essentialUnderstanding" must be ONE single memorable, sticky statement that captures the ENTIRE lesson.
- The "practice" tab prompt should invite students to APPLY what they learned -- this goes to a cognitive AI dialogue.
- The "reflect" tab prompt should invite PERSONAL CONNECTION and reflection -- this goes to a coaching AI dialogue.
- The "systemContext" fields are hidden instructions for the AI. Write detailed instructions about the section topic and how the AI should guide conversation.
- Assessment questions should be multiple-choice with 4 options.
- Use module IDs like "mod-1", "mod-2" and section IDs like "1-1", "1-2", "2-1", etc.
- heroImage should always be "/images/course-hero.jpg".
- Be generous with content -- it's better to have more than less. The user can always trim.`,
        },
        {
          role: "user",
          content: `Parse the following course content into a fully structured course:\n\n${text}`,
        },
      ],
    })

    return Response.json({ course: output })
  } catch (err) {
    console.error("AI import error:", err)
    return Response.json(
      { error: err instanceof Error ? err.message : "AI parsing failed. Try again or simplify the input." },
      { status: 500 }
    )
  }
}
