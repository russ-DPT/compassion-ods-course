"use client"

import type { PracticeTab as PData, UnderstandingTab as UData } from "@/lib/course-data"
import { useCourse } from "@/lib/course-context"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { useState, useRef, useEffect } from "react"
import { TabCompletion } from "./tab-completion"
import { Brain, Send, CheckCircle, Download, SkipForward, Upload, AlertTriangle, X, FileText } from "lucide-react"
import { VoicePicker } from "@/components/ui/voice-picker"

interface Props {
  data: PData
  rubricData: UData
  sectionId: string
  sectionTitle: string
  nextTabLabel?: string
  onNextTab?: () => void
}

export function PracticeTab({ data, rubricData, sectionId, sectionTitle, nextTabLabel, onNextTab }: Props) {
  const { dispatch, progress, registration } = useCourse()
  const isCompleted = progress.sections[sectionId]?.tabs.practice?.completed
  const [started, setStarted] = useState(false)
  const [input, setInput] = useState("")
  const [showSkipWarning, setShowSkipWarning] = useState(false)
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null)
  const [isDownloading, setIsDownloading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [isSpeaking, setIsSpeaking] = useState(false)

  function handleSpeak(voice: SpeechSynthesisVoice | null) {
    const lastAiMsg = [...messages].reverse().find((m) => m.role === "assistant")
    if (!lastAiMsg) return
    const text = getMessageText(lastAiMsg)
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
  }

  function handleStopSpeaking() {
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
  }

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/chat/cognitive",
      prepareSendMessagesRequest: ({ id, messages: msgs }) => ({
        body: {
          messages: msgs,
          id,
          sectionId,
          sectionTitle,
          systemContext: data.systemContext,
          rubric: rubricData.rubric,
        },
      }),
    }),
    id: `practice-${sectionId}`,
  })

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  function handleStart() {
    setStarted(true)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!input?.trim() || status === "streaming") return
    sendMessage({ text: input })
    setInput("")
    setUploadedFileName(null)
  }

  function handleMarkComplete() {
    dispatch({ type: "COMPLETE_TAB", sectionId, tabKey: "practice" })
  }

  function handleSkip() {
    dispatch({ type: "COMPLETE_TAB", sectionId, tabKey: "practice" })
    setShowSkipWarning(false)
  }

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadedFileName(file.name)

    if (file.type === "text/plain" || file.name.endsWith(".txt")) {
      const text = await file.text()
      setInput(text)
    } else if (file.type === "application/pdf" || file.name.endsWith(".pdf")) {
      // For PDF, we extract what we can as text
      setInput(`[Uploaded PDF: ${file.name}]\n\nNote: For best results, please paste the key content from your document into the text area above.`)
    } else if (
      file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
      file.name.endsWith(".docx")
    ) {
      setInput(`[Uploaded Word Document: ${file.name}]\n\nNote: For best results, please paste the key content from your document into the text area above.`)
    } else {
      const text = await file.text()
      setInput(text)
    }

    // Reset file input
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  async function handleDownloadInsights() {
    if (messages.length === 0) return
    setIsDownloading(true)

    try {
      const formattedMessages = messages.map((msg) => ({
        role: msg.role,
        text: getMessageText(msg),
      }))

      const res = await fetch("/api/insights-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: formattedMessages,
          dialogueType: "cognitive",
          sectionTitle,
          learnerName: registration?.name || "Learner",
          prompt: data.prompt,
        }),
      })

      if (res.ok) {
        const blob = await res.blob()
        const url = URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = `cognitive-dialogue-insights.pdf`
        a.click()
        URL.revokeObjectURL(url)
      }
    } finally {
      setIsDownloading(false)
    }
  }

  function getMessageText(msg: (typeof messages)[number]): string {
    if (!msg.parts || !Array.isArray(msg.parts)) return ""
    return msg.parts
      .filter((p): p is { type: "text"; text: string } => p.type === "text")
      .map((p) => p.text)
      .join("")
  }

  if (!started) {
    return (
      <div className="mx-auto max-w-2xl space-y-6 py-6">
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          <h3 className="text-xl font-semibold text-foreground">Cognitive Dialogue</h3>
        </div>
        <div className="rounded-lg border border-border bg-card p-6">
          <p className="text-sm font-medium text-foreground">Your prompt:</p>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{data.prompt}</p>
        </div>
        <div className="rounded-lg border border-border bg-secondary/30 p-4">
          <p className="text-xs font-medium text-foreground mb-2">How it works:</p>
          <ul className="space-y-1.5 text-xs text-muted-foreground leading-relaxed">
            <li>1. You will engage in a dialogue with an AI partner who evaluates your responses against the rubric.</li>
            <li>2. You may type directly in the text area or compose your answer in a separate document and paste it in.</li>
            <li>3. You can also upload a .txt file using the upload button.</li>
            <li>4. The AI will focus on one or two areas at a time -- never overwhelming you.</li>
            <li>5. When finished, you can download the full conversation as a PDF.</li>
          </ul>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleStart}
            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Begin Dialogue
          </button>
          {!isCompleted && (
            <button
              onClick={() => setShowSkipWarning(true)}
              className="flex items-center gap-1.5 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <SkipForward className="h-4 w-4" />
              Skip
            </button>
          )}
        </div>

        {/* Skip Warning Dialog */}
        {showSkipWarning && (
          <div className="rounded-lg border-2 border-amber-400/50 bg-amber-50 p-5 dark:border-amber-500/30 dark:bg-amber-950/20">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">
                  Are you sure you want to skip?
                </p>
                <p className="mt-1.5 text-xs text-amber-700 leading-relaxed dark:text-amber-400/80">
                  The Cognitive Dialogue is a critical part of the learning process. It helps you test your understanding,
                  identify gaps in your thinking, and deepen your knowledge through guided conversation with an AI partner.
                  Skipping this step may significantly reduce the effectiveness of your learning experience.
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <button
                    onClick={handleSkip}
                    className="rounded-md bg-amber-600 px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-amber-700"
                  >
                    Skip Anyway
                  </button>
                  <button
                    onClick={() => setShowSkipWarning(false)}
                    className="rounded-md border border-amber-300 px-4 py-1.5 text-xs font-medium text-amber-700 transition-colors hover:bg-amber-100 dark:border-amber-600 dark:text-amber-400 dark:hover:bg-amber-950/40"
                  >
                    Go Back
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {isCompleted && (
          <div className="mt-4">
            <TabCompletion nextTabLabel={nextTabLabel} onNextTab={onNextTab} />
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col py-6">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          <h3 className="text-xl font-semibold text-foreground">Cognitive Dialogue</h3>
        </div>
        <div className="flex items-center gap-2">
          {messages.length > 0 && (
            <>
              <VoicePicker
                onSpeak={handleSpeak}
                isSpeaking={isSpeaking}
                onStop={handleStopSpeaking}
              />
              <button
                onClick={handleDownloadInsights}
                disabled={isDownloading}
                className="flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground disabled:opacity-50"
                title="Download AI Insights as PDF"
              >
                <Download className="h-3.5 w-3.5" />
                {isDownloading ? "Saving..." : "Download Insights"}
              </button>
            </>
          )}
          {!isCompleted && (
            <button
              onClick={() => setShowSkipWarning(true)}
              className="flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              title="Skip this dialogue"
            >
              <SkipForward className="h-3.5 w-3.5" />
              Skip
            </button>
          )}
        </div>
      </div>

      {/* Skip Warning Overlay */}
      {showSkipWarning && (
        <div className="mb-4 rounded-lg border-2 border-amber-400/50 bg-amber-50 p-4 dark:border-amber-500/30 dark:bg-amber-950/20">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">
                Are you sure you want to skip?
              </p>
              <p className="mt-1 text-xs text-amber-700 leading-relaxed dark:text-amber-400/80">
                This dialogue is a critical part of your learning. Skipping may reduce the effectiveness of your experience.
              </p>
              <div className="mt-2 flex items-center gap-2">
                <button
                  onClick={handleSkip}
                  className="rounded-md bg-amber-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-amber-700"
                >
                  Skip Anyway
                </button>
                <button
                  onClick={() => setShowSkipWarning(false)}
                  className="rounded-md border border-amber-300 px-3 py-1.5 text-xs font-medium text-amber-700 transition-colors hover:bg-amber-100 dark:border-amber-600 dark:text-amber-400 dark:hover:bg-amber-950/40"
                >
                  Go Back
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mb-2 rounded-lg border border-border bg-secondary/50 p-3">
        <p className="text-xs text-muted-foreground">{data.prompt}</p>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto rounded-lg border border-border bg-card p-4" style={{ maxHeight: "400px" }}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] whitespace-pre-wrap rounded-lg px-4 py-3 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground"
              }`}
            >
              {getMessageText(msg)}
            </div>
          </div>
        ))}
        {status === "streaming" && messages[messages.length - 1]?.role !== "assistant" && (
          <div className="flex justify-start">
            <div className="rounded-lg bg-secondary px-4 py-3 text-sm text-muted-foreground">
              Thinking...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="mt-3 space-y-2">
        {/* Upload indicator */}
        {uploadedFileName && (
          <div className="flex items-center gap-2 rounded-md bg-secondary/50 px-3 py-1.5 text-xs text-muted-foreground">
            <FileText className="h-3.5 w-3.5" />
            <span>Content loaded from: {uploadedFileName}</span>
            <button
              type="button"
              onClick={() => { setUploadedFileName(null); setInput("") }}
              className="ml-auto text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        <div className="flex gap-2">
          <div className="flex-1 flex flex-col">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault()
                  handleSubmit(e)
                }
              }}
              placeholder="Type your response here... (Shift+Enter for new line, or compose in another app and paste)"
              rows={4}
              className="flex-1 resize-y rounded-lg border border-input bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <p className="mt-1 text-[10px] text-muted-foreground">
              Tip: Compose longer responses in a text editor, then paste here. Press Enter to send, Shift+Enter for new line.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <button
              type="submit"
              disabled={!input?.trim() || status === "streaming"}
              className="rounded-lg bg-primary p-2.5 text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
              title="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="rounded-lg border border-border p-2.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              title="Upload a .txt, .docx, or .pdf file"
            >
              <Upload className="h-4 w-4" />
            </button>
          </div>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".txt,.pdf,.docx"
          onChange={handleFileUpload}
          className="hidden"
        />
      </form>

      {messages.length >= 4 && !isCompleted && (
        <button
          onClick={handleMarkComplete}
          className="mt-4 flex items-center gap-2 self-start rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/80"
        >
          <CheckCircle className="h-4 w-4" />
          Mark dialogue complete
        </button>
      )}
      {isCompleted && (
        <div className="mt-4">
          <TabCompletion nextTabLabel={nextTabLabel} onNextTab={onNextTab} />
        </div>
      )}
    </div>
  )
}
