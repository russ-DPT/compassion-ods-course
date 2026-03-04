"use client"

import { useState, type ReactNode } from "react"
import { useCourse } from "@/lib/course-context"
import type { CEUApproval } from "@/lib/course-data"
import Image from "next/image"
import Link from "next/link"
import { UserPlus, ArrowRight, ArrowLeft, Loader2, Award, Check } from "lucide-react"

interface Props {
  children: ReactNode
  availableCEUs?: CEUApproval[]
}

export function RegistrationGate({ children, availableCEUs }: Props) {
  const { registration, registerUser } = useCourse()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  // Two-step flow: "info" -> "ceu" (only if CEUs available)
  const [step, setStep] = useState<"info" | "ceu">("info")
  const [selectedCEUIndices, setSelectedCEUIndices] = useState<number[]>([])
  const hasCEUs = availableCEUs && availableCEUs.length > 0

  // If already registered, show course content
  if (registration) {
    return <>{children}</>
  }

  async function handleInfoSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    if (!name.trim() || !email.trim()) {
      setError("Please enter your name and email address.")
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim() }),
      })
      const data = await res.json()

      if (!res.ok) {
        // Server returned an error, but still let the user through
        // Registration is just for tracking -- don't block access to the course
        console.warn("[v0] Registration API returned error, proceeding anyway:", data.error)
      }

      const finalName = data.name || name.trim()
      const finalEmail = data.email || email.trim().toLowerCase()

      // If CEUs are available, go to CEU selection step
      if (hasCEUs) {
        setStep("ceu")
      } else {
        registerUser(finalName, finalEmail)
      }
    } catch {
      // Network error or server completely down -- still let the user in
      console.warn("[v0] Registration API unreachable, proceeding with client-side registration")
      if (hasCEUs) {
        setStep("ceu")
      } else {
        registerUser(name.trim(), email.trim().toLowerCase())
      }
    } finally {
      setSubmitting(false)
    }
  }

  function toggleCEU(index: number) {
    setSelectedCEUIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    )
  }

  function handleCEUComplete() {
    registerUser(name.trim(), email.trim(), selectedCEUIndices)
  }

  function handleSkipCEU() {
    registerUser(name.trim(), email.trim(), [])
  }

  // ── CEU Selection Step ──
  if (step === "ceu" && hasCEUs) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="w-full max-w-lg space-y-8">
          {/* Logo */}
          <div className="flex justify-center">
            <Image
              src="/images/pi-logo-long-light.png"
              alt="Practical Innovations"
              width={280}
              height={86}
              loading="eager"
              className="h-auto w-auto max-w-[260px]"
            />
          </div>

          {/* CEU Selection card */}
          <div className="rounded-xl border border-border bg-card p-8 shadow-sm">
            <div className="mb-6 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                <Award className="h-6 w-6 text-accent-foreground" />
              </div>
              <h1 className="font-serif text-xl font-bold text-foreground">
                Continuing Education Credits
              </h1>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                This course offers CEU credits for the following professions. Select any that apply to you and they will appear on your certificate of completion.
              </p>
            </div>

            <div className="space-y-2">
              {availableCEUs.map((ceu, i) => {
                const selected = selectedCEUIndices.includes(i)
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => toggleCEU(i)}
                    className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left transition-colors ${
                      selected
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/40"
                    }`}
                  >
                    <div
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                        selected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-muted-foreground"
                      }`}
                    >
                      {selected && <Check className="h-3 w-3" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{ceu.profession}</p>
                      <p className="text-xs text-muted-foreground">
                        {ceu.state} &middot; {ceu.hours} contact {ceu.hours === 1 ? "hour" : "hours"}
                        {ceu.approvalNumber ? ` \u00b7 ${ceu.approvalNumber}` : ""}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <button
                type="button"
                onClick={handleCEUComplete}
                disabled={selectedCEUIndices.length === 0}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
              >
                Continue with {selectedCEUIndices.length} CEU{selectedCEUIndices.length !== 1 ? "s" : ""} Selected
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleSkipCEU}
                className="w-full rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                Skip -- I don{"'"}t need CEU credits
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setStep("info")}
              className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
          </div>
        </div>
      </div>
    )
  }

  // ── Info Step ──
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md space-y-8">
        {/* Logo */}
        <div className="flex justify-center">
            <Image
              src="/images/pi-logo-long-light.png"
              alt="Practical Innovations"
              width={280}
              height={86}
              loading="eager"
              className="h-auto w-auto max-w-[260px]"
            />
          </div>

        {/* Registration card */}
        <div className="rounded-xl border border-border bg-card p-8 shadow-sm">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <UserPlus className="h-6 w-6 text-primary" />
            </div>
            <h1 className="font-serif text-xl font-bold text-foreground">
              Register to Access Course
            </h1>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Enter your name and email to unlock the course content. Your progress will be saved.
            </p>
          </div>

          <form onSubmit={handleInfoSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="reg-name"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Full Name
              </label>
              <input
                id="reg-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Smith"
                autoComplete="name"
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
              />
            </div>
            <div>
              <label
                htmlFor="reg-email"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Email Address
              </label>
              <input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@school.edu"
                autoComplete="email"
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Registering...
                </>
              ) : (
                <>
                  {hasCEUs ? "Next" : "Begin Course"}
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-muted-foreground">
          Your information is used only for course enrollment and certificates.
        </p>

        <div className="flex justify-center">
          <Link
            href="/"
            className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Home
          </Link>
        </div>
      </div>
    </div>
  )
}
