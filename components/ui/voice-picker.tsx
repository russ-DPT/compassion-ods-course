"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Volume2, VolumeX, ChevronDown, Play } from "lucide-react"

interface VoicePickerProps {
  onSpeak: (voice: SpeechSynthesisVoice | null) => void
  isSpeaking: boolean
  onStop: () => void
  disabled?: boolean
}

interface VoiceGroup {
  label: string
  voices: SpeechSynthesisVoice[]
}

const PREFERRED_NAMES = [
  "Google US English",
  "Google UK English Female",
  "Google UK English Male",
  "Samantha",
  "Karen",
  "Daniel",
  "Tessa",
  "Moira",
  "Alex",
  "Microsoft Zira",
  "Microsoft David",
  "Microsoft Mark",
]

function getVoiceLabel(v: SpeechSynthesisVoice): string {
  // Clean up voice name for display
  let name = v.name
    .replace("Microsoft ", "")
    .replace("Google ", "")
    .replace(" Online (Natural)", "")
    .replace(" Desktop", "")
  return `${name} (${v.lang})`
}

function groupVoices(voices: SpeechSynthesisVoice[]): VoiceGroup[] {
  const english = voices.filter((v) => v.lang.startsWith("en"))

  const recommended: SpeechSynthesisVoice[] = []
  const other: SpeechSynthesisVoice[] = []

  for (const v of english) {
    const isPreferred = PREFERRED_NAMES.some((name) => v.name.includes(name))
    if (isPreferred) {
      recommended.push(v)
    } else {
      other.push(v)
    }
  }

  const groups: VoiceGroup[] = []
  if (recommended.length > 0) groups.push({ label: "Recommended", voices: recommended })
  if (other.length > 0) groups.push({ label: "Other English Voices", voices: other })

  const nonEnglish = voices.filter((v) => !v.lang.startsWith("en"))
  if (nonEnglish.length > 0) groups.push({ label: "Other Languages", voices: nonEnglish })

  return groups
}

const STORAGE_KEY = "pi-voice-preference"

export function VoicePicker({ onSpeak, isSpeaking, onStop, disabled }: VoicePickerProps) {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>(() => {
    if (typeof window === "undefined") return ""
    try { return localStorage.getItem(STORAGE_KEY) || "" } catch { return "" }
  })
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const loadVoices = useCallback(() => {
    const available = window.speechSynthesis.getVoices()
    if (available.length > 0) {
      setVoices(available)
      // Auto-select the best voice if none saved or saved voice is unavailable
      const saved = selectedVoiceURI || (() => {
        try { return localStorage.getItem(STORAGE_KEY) || "" } catch { return "" }
      })()
      if (saved && available.some((v) => v.voiceURI === saved)) {
        setSelectedVoiceURI(saved)
        return
      }
      for (const name of PREFERRED_NAMES) {
        const found = available.find((v) => v.name.includes(name))
        if (found) {
          setSelectedVoiceURI(found.voiceURI)
          return
        }
      }
      const english = available.find((v) => v.lang.startsWith("en"))
      if (english) setSelectedVoiceURI(english.voiceURI)
    }
  }, [selectedVoiceURI])

  useEffect(() => {
    loadVoices()
    window.speechSynthesis.onvoiceschanged = loadVoices
    return () => {
      window.speechSynthesis.onvoiceschanged = null
    }
  }, [loadVoices])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const selectedVoice = voices.find((v) => v.voiceURI === selectedVoiceURI) || null
  const groups = groupVoices(voices)

  function handlePreview(voice: SpeechSynthesisVoice) {
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance("Here is a preview of this voice.")
    utterance.voice = voice
    utterance.rate = 0.92
    window.speechSynthesis.speak(utterance)
  }

  function handleSelectVoice(voiceURI: string) {
    setSelectedVoiceURI(voiceURI)
    try { localStorage.setItem(STORAGE_KEY, voiceURI) } catch { /* noop */ }
    setIsOpen(false)
  }

  return (
    <div className="flex items-center gap-1.5" ref={dropdownRef}>
      {/* Read Aloud / Stop button */}
      <button
        onClick={() => {
          if (isSpeaking) {
            onStop()
          } else {
            onSpeak(selectedVoice)
          }
        }}
        disabled={disabled}
        className={`flex items-center gap-1.5 rounded-md rounded-r-none border px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-50 ${
          isSpeaking
            ? "border-primary bg-primary/10 text-primary"
            : "border-border text-muted-foreground hover:bg-secondary hover:text-foreground"
        }`}
        title={isSpeaking ? "Stop reading" : "Read last response aloud"}
      >
        {isSpeaking ? (
          <><VolumeX className="h-3.5 w-3.5" /> Stop</>
        ) : (
          <><Volume2 className="h-3.5 w-3.5" /> Read Aloud</>
        )}
      </button>

      {/* Voice selector dropdown trigger */}
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center gap-1 rounded-md rounded-l-none border border-l-0 px-2 py-1.5 text-xs transition-colors ${
            isSpeaking
              ? "border-primary bg-primary/10 text-primary"
              : "border-border text-muted-foreground hover:bg-secondary hover:text-foreground"
          }`}
          title="Choose voice"
        >
          <ChevronDown className={`h-3 w-3 transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </button>

        {isOpen && (
          <div className="absolute right-0 top-full z-50 mt-1 w-72 max-h-80 overflow-y-auto rounded-lg border border-border bg-card shadow-lg">
            <div className="p-2">
              <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Select Voice
              </p>
              {groups.map((group) => (
                <div key={group.label}>
                  <p className="mt-2 mb-1 px-2 text-[10px] font-medium text-muted-foreground/70">
                    {group.label}
                  </p>
                  {group.voices.map((voice) => (
                    <div
                      key={voice.voiceURI}
                      className={`flex items-center justify-between rounded-md px-2 py-1.5 text-xs cursor-pointer transition-colors ${
                        voice.voiceURI === selectedVoiceURI
                          ? "bg-primary/10 text-primary font-medium"
                          : "text-foreground hover:bg-secondary"
                      }`}
                      onClick={() => handleSelectVoice(voice.voiceURI)}
                    >
                      <span className="truncate flex-1">{getVoiceLabel(voice)}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          handlePreview(voice)
                        }}
                        className="ml-2 shrink-0 rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
                        title="Preview this voice"
                      >
                        <Play className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              ))}
              {voices.length === 0 && (
                <p className="px-2 py-3 text-xs text-muted-foreground text-center">
                  Loading voices...
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
