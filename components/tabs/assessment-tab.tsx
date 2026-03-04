"use client"

import type { AssessmentTab as AData, CertificateConfig } from "@/lib/course-data"
import { useCourse } from "@/lib/course-context"
import { useState, useMemo } from "react"
import { ClipboardCheck, CheckCircle, XCircle, RotateCcw, ShieldCheck, AlertTriangle, ArrowRight } from "lucide-react"
import { Certificate } from "@/components/course/certificate"
import Link from "next/link"

interface Props {
  data: AData
  sectionId: string
  certificateConfig?: CertificateConfig
  /** Ordered tab keys for this section (excluding "assessment") */
  priorTabKeys?: string[]
  courseTitle?: string
  /** All section IDs in the course -- used to check if entire course is done */
  allSectionIds?: string[]
  /** URL for the next section (within module or next module) */
  nextSectionHref?: string
  /** Display label for the next section */
  nextSectionLabel?: string
}

export function AssessmentTab({ data, sectionId, certificateConfig, priorTabKeys, courseTitle, allSectionIds, nextSectionHref, nextSectionLabel }: Props) {
  const { dispatch, progress, registration } = useCourse()
  const assessment = progress.assessments[sectionId]
  const questions = data.questions ?? []
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null))
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(0)
  const [attested, setAttested] = useState(false)

  // Check which prior tabs are actually completed
  const priorTabStatus = useMemo(() => {
    const sectionProg = progress.sections[sectionId]
    const keys = priorTabKeys ?? []
    return keys.map((key) => ({
      key,
      completed: sectionProg?.tabs[key]?.completed ?? false,
    }))
  }, [progress.sections, sectionId, priorTabKeys])

  const allPriorComplete = priorTabStatus.length === 0 || priorTabStatus.every((t) => t.completed)
  const incompleteTabs = priorTabStatus.filter((t) => !t.completed)

  if (questions.length === 0) {
    return (
      <div className="mx-auto max-w-2xl space-y-4 py-6">
        <h3 className="text-xl font-semibold text-foreground">Assessment</h3>
        <p className="text-sm text-muted-foreground">No assessment questions have been added for this section yet.</p>
      </div>
    )
  }

  const attemptsUsed = assessment?.attempts.length ?? 0
  const hasPassed = assessment?.passed ?? false
  const canAttempt = attemptsUsed < data.maxAttempts && !hasPassed

  function handleSelect(questionIndex: number, optionIndex: number) {
    if (submitted) return
    const next = [...answers]
    next[questionIndex] = optionIndex
    setAnswers(next)
  }

  function handleSubmit() {
    if (answers.some((a) => a === null)) return
    if (!attested) return
    const correct = answers.reduce((count, answer, i) => {
      return count + (answer === questions[i].correctIndex ? 1 : 0)
    }, 0)
    const pct = questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0
    setScore(pct)
    setSubmitted(true)

    const passed = pct >= data.passingScore
    dispatch({
      type: "RECORD_ASSESSMENT",
      sectionId,
      attempt: {
        score: pct,
        answers: answers as number[],
        timestamp: new Date().toISOString(),
        attestedAt: new Date().toISOString(),
        allPriorTabsCompleted: allPriorComplete,
      },
      passed,
    })

    if (passed) {
      dispatch({ type: "COMPLETE_TAB", sectionId, tabKey: "assessment" })
      dispatch({ type: "COMPLETE_SECTION", sectionId })

      // Fire-and-forget: record completion on the server
      if (registration) {
        fetch("/api/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: registration.name,
            email: registration.email,
            courseTitle: courseTitle || "Course",
            sectionId,
            score: pct,
            passed: true,
            attestedAt: new Date().toISOString(),
            allPriorTabsCompleted: allPriorComplete,
            completedAt: new Date().toISOString(),
            selectedCEUs: registration.selectedCEUs
              ? registration.selectedCEUs.map((i) =>
                  certificateConfig?.ceuApprovals?.[i]?.profession ?? `CEU-${i}`
                )
              : [],
          }),
        }).catch(() => {
          // Completion tracking is best-effort
        })
      }
    }
  }

  function handleRetry() {
    setAnswers(new Array(data.questions.length).fill(null))
    setSubmitted(false)
    setScore(0)
    setAttested(false)
  }

  // Check if every section in the course has been completed
  const allCourseComplete = useMemo(() => {
    if (!allSectionIds || allSectionIds.length === 0) return false
    return allSectionIds.every((id) => progress.completedSections.includes(id))
  }, [allSectionIds, progress.completedSections])

  if (hasPassed) {
    return (
      <div className="mx-auto max-w-4xl space-y-6 py-6">
        <div className="flex items-center gap-2">
          <CheckCircle className="h-5 w-5 text-primary" />
          <h3 className="text-xl font-semibold text-foreground">Assessment Passed</h3>
        </div>
        <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 text-center">
          <p className="text-3xl font-bold text-primary">{assessment?.bestScore}%</p>
          <p className="mt-1 text-sm text-muted-foreground">Best Score</p>
        </div>

        {allCourseComplete ? (
          <>
            <p className="text-sm text-primary font-medium">
              Congratulations! You have completed the entire course. Download your certificate below.
            </p>
            <Certificate
              learnerName={registration?.name || "Course Participant"}
              courseName={courseTitle || "Professional Development Course"}
              score={assessment?.bestScore}
              instructorName={certificateConfig?.instructorName}
              instructorSignatureUrl={certificateConfig?.instructorSignatureUrl}
              directorName={certificateConfig?.directorName}
              directorSignatureUrl={certificateConfig?.directorSignatureUrl}
              logoUrl={certificateConfig?.logoUrl}
              ceuApprovals={
                registration?.selectedCEUs && registration.selectedCEUs.length > 0 && certificateConfig?.ceuApprovals
                  ? registration.selectedCEUs
                      .map((i) => certificateConfig.ceuApprovals![i])
                      .filter(Boolean)
                  : undefined
              }
              attestedAt={assessment?.attempts?.find((a) => a.attestedAt)?.attestedAt}
              allPriorTabsCompleted={assessment?.attempts?.find((a) => a.attestedAt)?.allPriorTabsCompleted}
            />
          </>
        ) : (
          <>
            <p className="text-sm text-primary font-medium">
              You have completed this section. Continue to the next section to progress through the course.
            </p>
            {nextSectionHref && (
              <Link
                href={nextSectionHref}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Next: {nextSectionLabel || "Continue"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            {!nextSectionHref && (
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-4">
                <p className="text-sm text-amber-700">
                  You have completed this section. Please complete all remaining sections to earn your certificate.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6 py-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ClipboardCheck className="h-5 w-5 text-primary" />
          <h3 className="text-xl font-semibold text-foreground">Section Assessment</h3>
        </div>
        <span className="text-xs text-muted-foreground">
          Attempt {attemptsUsed + (submitted ? 0 : 1)} of {data.maxAttempts}
        </span>
      </div>

      <p className="text-sm text-muted-foreground">
        You must score {data.passingScore}% or higher to pass. You have {data.maxAttempts} attempts.
      </p>

      {!submitted && (
        <div className="space-y-3">
          {/* Prior tab completion status */}
          {priorTabStatus.length > 0 && (
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="mb-2 flex items-center gap-2">
                {allPriorComplete ? (
                  <ShieldCheck className="h-4 w-4 text-primary" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                )}
                <span className="text-sm font-medium text-foreground">
                  {allPriorComplete ? "All prior sections completed" : "Incomplete sections detected"}
                </span>
              </div>
              {!allPriorComplete && (
                <div className="mt-2 space-y-1">
                  <p className="text-xs text-muted-foreground">The following tabs have not been marked complete:</p>
                  <ul className="ml-4 list-disc space-y-0.5">
                    {incompleteTabs.map((t) => (
                      <li key={t.key} className="text-xs text-amber-600 capitalize">
                        {t.key.replace(/([A-Z])/g, " $1").trim()}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Please complete all tabs before taking the assessment. You may still proceed, but
                    your attestation will note that not all content was completed.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Attestation checkbox */}
          {!attested && (
            <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={attested}
                  onChange={(e) => setAttested(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-primary text-primary focus:ring-primary"
                />
                <div>
                  <span className="text-sm font-medium text-foreground leading-relaxed">
                    I attest that I have reviewed and engaged with the course content for this section,
                    that the work I submit is my own, and that I understand the material covered.
                  </span>
                  <p className="mt-1 text-xs text-muted-foreground">
                    This attestation is recorded and will appear on your certificate of completion.
                  </p>
                </div>
              </label>
            </div>
          )}

          {attested && (
            <div className="flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/5 px-4 py-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span className="text-sm text-primary font-medium">
                Attestation recorded at {new Date().toLocaleTimeString()}
              </span>
            </div>
          )}
        </div>
      )}

      {(attested || submitted) && (
        <div className="space-y-6">
          {questions.map((q, qi) => (
            <div key={q.id} className="rounded-lg border border-border bg-card p-4">
              <p className="mb-3 text-sm font-medium text-foreground">
                {qi + 1}. {q.question}
              </p>
              <div className="space-y-2">
                {q.options.map((opt, oi) => {
                  const selected = answers[qi] === oi
                  const isCorrect = oi === q.correctIndex
                  let borderClass = "border-border"
                  if (submitted) {
                    if (selected && isCorrect) borderClass = "border-primary bg-primary/5"
                    else if (selected && !isCorrect) borderClass = "border-destructive bg-destructive/5"
                    else if (isCorrect) borderClass = "border-primary/40"
                  } else if (selected) {
                    borderClass = "border-primary"
                  }

                  return (
                    <button
                      key={oi}
                      onClick={() => handleSelect(qi, oi)}
                      disabled={submitted}
                      className={`flex w-full items-center gap-3 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors ${borderClass} ${
                        !submitted ? "hover:border-primary/60 cursor-pointer" : ""
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs ${
                          selected ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground text-muted-foreground"
                        }`}
                      >
                        {String.fromCharCode(65 + oi)}
                      </span>
                      <span className="text-foreground">{opt}</span>
                      {submitted && selected && isCorrect && <CheckCircle className="ml-auto h-4 w-4 text-primary" />}
                      {submitted && selected && !isCorrect && <XCircle className="ml-auto h-4 w-4 text-destructive" />}
                    </button>
                  )
                })}
              </div>
              {submitted && (
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  {q.explanation}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {attested && !submitted && (
        <button
          onClick={handleSubmit}
          disabled={answers.some((a) => a === null)}
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
        >
          Submit Assessment
        </button>
      )}

      {submitted && (
        <div className="space-y-4">
          <div className={`rounded-lg border p-4 text-center ${score >= data.passingScore ? "border-primary/30 bg-primary/5" : "border-destructive/30 bg-destructive/5"}`}>
            <p className={`text-2xl font-bold ${score >= data.passingScore ? "text-primary" : "text-destructive"}`}>
              {score}%
            </p>
            <p className="text-sm text-muted-foreground">
              {score >= data.passingScore ? "Passed!" : `Need ${data.passingScore}% to pass`}
            </p>
          </div>
          {score < data.passingScore && canAttempt && (
            <button
              onClick={handleRetry}
              className="flex items-center gap-2 rounded-lg bg-secondary px-5 py-2.5 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
            >
              <RotateCcw className="h-4 w-4" />
              Try Again
            </button>
          )}
          {score < data.passingScore && !canAttempt && (
            <p className="text-sm text-destructive">
              You have used all {data.maxAttempts} attempts. Please review the material and contact your instructor.
            </p>
          )}
        </div>
      )}
    </div>
  )
}
