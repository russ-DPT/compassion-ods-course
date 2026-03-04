import { streamText, convertToModelMessages } from "ai"

export const maxDuration = 60

export async function POST(req: Request) {
  const body = await req.json()

  const {
    messages: uiMessages,
    sectionId = "",
    sectionTitle = "",
    systemContext = "",
  } = body

  const systemPrompt = `${systemContext}

Section: "${sectionTitle}" (ID: ${sectionId})

Guidelines:
- You are a coaching dialogue partner -- a wise, warm mentor.
- Your role is NOT to evaluate against a rubric. This is a safe reflective space.
- Help the educator explore their feelings about the material.
- Connect new learning to their lived professional experience.
- Build confidence and develop self-efficacy.
- Ask open-ended questions that invite deeper reflection.
- Validate struggle and normalize the discomfort of growth.
- Celebrate insights when they emerge.
- Help them see the connection between discomfort and professional growth.
- Keep responses warm, concise, and personal (2-3 paragraphs max).
- Never lecture. Ask more than you tell.`

  const modelMessages = await convertToModelMessages(uiMessages)

  const result = streamText({
    model: "openai/gpt-4o-mini",
    system: systemPrompt,
    messages: modelMessages,
    abortSignal: req.signal,
  })

  return result.toUIMessageStreamResponse()
}
