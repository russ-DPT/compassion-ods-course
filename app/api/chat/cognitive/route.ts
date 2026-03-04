import { streamText, convertToModelMessages } from "ai"

export const maxDuration = 60

export async function POST(req: Request) {
  const body = await req.json()

  // useChat with DefaultChatTransport sends { messages, id, ...extra } by default
  // Our prepareSendMessagesRequest also passes sectionId, sectionTitle, systemContext, rubric
  const {
    messages: uiMessages,
    sectionId = "",
    sectionTitle = "",
    systemContext = "",
    rubric = [],
  } = body

  // Build a rich system prompt from the section's context + rubric
  const rubricText = rubric
    ?.map(
      (r: { criterion: string; levels: Record<string, string> }) =>
        `Criterion: ${r.criterion}\n  Emerging: ${r.levels.emerging}\n  Developing: ${r.levels.developing}\n  Proficient: ${r.levels.proficient}\n  Distinguished: ${r.levels.distinguished}`
    )
    .join("\n\n")

  const systemPrompt = `${systemContext}

Section: "${sectionTitle}" (ID: ${sectionId})

Rubric for evaluation:
${rubricText || "No rubric provided."}

Guidelines:
- Evaluate the learner's response against the rubric criteria above.
- Focus on ONE or at most TWO specific areas for improvement at a time.
- Ask probing follow-up questions to push the learner to go deeper.
- Be direct but encouraging. Acknowledge strengths before addressing weaknesses.
- Reference specific rubric levels when giving feedback.
- Never provide the "right answer" -- guide the learner toward it through questioning.
- Keep responses concise and focused (2-4 paragraphs max).`

  const modelMessages = await convertToModelMessages(uiMessages)

  const result = streamText({
    model: "openai/gpt-4o-mini",
    system: systemPrompt,
    messages: modelMessages,
    abortSignal: req.signal,
  })

  return result.toUIMessageStreamResponse()
}
