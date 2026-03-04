"use client"

import { useRef, useState } from "react"
import type { CEUApproval } from "@/lib/course-data"

interface CertificateProps {
  learnerName: string
  courseName: string
  score?: number
  completionDate?: string
  instructorName?: string
  instructorSignatureUrl?: string
  directorName?: string
  directorSignatureUrl?: string
  logoUrl?: string
  ceuApprovals?: CEUApproval[]
  attestedAt?: string
  allPriorTabsCompleted?: boolean
}

export function Certificate({
  learnerName,
  courseName,
  score,
  completionDate,
  instructorName,
  instructorSignatureUrl,
  directorName,
  directorSignatureUrl,
  logoUrl,
  ceuApprovals,
  attestedAt,
  allPriorTabsCompleted,
}: CertificateProps) {
  const certRef = useRef<HTMLDivElement>(null)
  const [downloading, setDownloading] = useState(false)

  const dateStr = completionDate || new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  async function handleDownload() {
    if (!certRef.current) return
    setDownloading(true)
    try {
      const html2canvas = (await import("html2canvas")).default
      const jsPDF = (await import("jspdf")).default

      const canvas = await html2canvas(certRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: null,
        logging: false,
      })

      const imgData = canvas.toDataURL("image/png")
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "px",
        format: [canvas.width, canvas.height],
      })
      pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height)
      pdf.save(`certificate-${learnerName.replace(/\s+/g, "-").toLowerCase()}.pdf`)
    } catch (e) {
      console.error("Certificate download failed:", e)
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Certificate Preview */}
      <div className="overflow-hidden rounded-xl border border-border shadow-lg">
        <div
          ref={certRef}
          style={{
            width: 900,
            minHeight: 636,
            position: "relative",
            fontFamily: "'Source Serif 4', Georgia, serif",
          }}
        >
          {/* Background */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(135deg, #faf8f5 0%, #f5f1ec 40%, #faf8f5 100%)",
            }}
          />

          {/* Decorative corner accents - top left */}
          <svg style={{ position: "absolute", top: 0, left: 0, width: 120, height: 120 }} viewBox="0 0 120 120" fill="none">
            <path d="M0 0 L120 0 L0 120 Z" fill="#1a5c5c" opacity="0.06" />
            <path d="M0 0 L80 0 L0 80 Z" fill="#1a5c5c" opacity="0.04" />
          </svg>
          {/* top right */}
          <svg style={{ position: "absolute", top: 0, right: 0, width: 120, height: 120 }} viewBox="0 0 120 120" fill="none">
            <path d="M120 0 L0 0 L120 120 Z" fill="#1a5c5c" opacity="0.06" />
            <path d="M120 0 L40 0 L120 80 Z" fill="#1a5c5c" opacity="0.04" />
          </svg>
          {/* bottom left */}
          <svg style={{ position: "absolute", bottom: 0, left: 0, width: 120, height: 120 }} viewBox="0 0 120 120" fill="none">
            <path d="M0 120 L120 120 L0 0 Z" fill="#1a5c5c" opacity="0.06" />
            <path d="M0 120 L80 120 L0 40 Z" fill="#1a5c5c" opacity="0.04" />
          </svg>
          {/* bottom right */}
          <svg style={{ position: "absolute", bottom: 0, right: 0, width: 120, height: 120 }} viewBox="0 0 120 120" fill="none">
            <path d="M120 120 L0 120 L120 0 Z" fill="#1a5c5c" opacity="0.06" />
            <path d="M120 120 L40 120 L120 40 Z" fill="#1a5c5c" opacity="0.04" />
          </svg>

          {/* Outer border */}
          <div
            style={{
              position: "absolute",
              inset: 20,
              border: "2px solid #1a5c5c",
              borderRadius: 4,
            }}
          />
          {/* Inner border */}
          <div
            style={{
              position: "absolute",
              inset: 26,
              border: "1px solid #b88d3d",
              borderRadius: 2,
            }}
          />

          {/* Content */}
          <div
            style={{
              position: "relative",
              zIndex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
              padding: "48px 60px",
            }}
          >
            {/* Logo */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoUrl || "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/PI%20Logo%20Long2t.PNG-Cfoco7mlnl0zBlK0Tf0Ni0fIHR9RvC.png"}
              alt="Practical Innovations"
              crossOrigin="anonymous"
              style={{ height: 72, width: "auto", marginBottom: 16, objectFit: "contain" }}
            />

            {/* Gold divider */}
            <div style={{ width: 200, height: 1, background: "linear-gradient(90deg, transparent, #b88d3d, transparent)", marginBottom: 20 }} />

            {/* Title */}
            <p
              style={{
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: 6,
                textTransform: "uppercase",
                color: "#1a5c5c",
                marginBottom: 4,
                fontFamily: "'Inter', system-ui, sans-serif",
              }}
            >
              Certificate of Completion
            </p>

            {/* Subtitle */}
            <p
              style={{
                fontSize: 12,
                color: "#888",
                fontFamily: "'Inter', system-ui, sans-serif",
                marginBottom: 24,
              }}
            >
              This certifies that
            </p>

            {/* Name */}
            <p
              style={{
                fontSize: 36,
                fontWeight: 700,
                color: "#1a2030",
                marginBottom: 8,
                fontFamily: "'Source Serif 4', Georgia, serif",
              }}
            >
              {learnerName}
            </p>

            {/* Gold name underline */}
            <div style={{ width: 260, height: 2, background: "linear-gradient(90deg, transparent, #b88d3d, transparent)", marginBottom: 20 }} />

            {/* Has completed */}
            <p
              style={{
                fontSize: 12,
                color: "#888",
                fontFamily: "'Inter', system-ui, sans-serif",
                marginBottom: 10,
              }}
            >
              has successfully completed
            </p>

            {/* Course name */}
            <p
              style={{
                fontSize: 20,
                fontWeight: 600,
                color: "#1a5c5c",
                textAlign: "center",
                maxWidth: 600,
                lineHeight: 1.4,
                marginBottom: 6,
                fontFamily: "'Source Serif 4', Georgia, serif",
              }}
            >
              {courseName}
            </p>

            {/* Score */}
            {score !== undefined && (
              <p
                style={{
                  fontSize: 11,
                  color: "#666",
                  fontFamily: "'Inter', system-ui, sans-serif",
                  marginBottom: 4,
                }}
              >
                with a score of {score}%
              </p>
            )}

            {/* Date */}
            <p
              style={{
                fontSize: 12,
                color: "#666",
                fontFamily: "'Inter', system-ui, sans-serif",
                marginBottom: 32,
              }}
            >
              {dateStr}
            </p>

            {/* Signature area */}
            {(instructorName || directorName) && (
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "center",
                  gap: instructorName && directorName ? 80 : 0,
                  width: "100%",
                  maxWidth: 600,
                }}
              >
                {/* Course Instructor */}
                {instructorName && (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
                    {instructorSignatureUrl && (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={instructorSignatureUrl}
                        alt={`${instructorName} Signature`}
                        crossOrigin="anonymous"
                        style={{ height: 48, width: "auto", marginBottom: 4 }}
                      />
                    )}
                    <div style={{ width: "100%", height: 1, background: "#999", marginBottom: 6 }} />
                    <p style={{ fontSize: 11, fontWeight: 600, color: "#1a2030", fontFamily: "'Inter', system-ui, sans-serif", textAlign: "center" }}>
                      {instructorName}
                    </p>
                    <p style={{ fontSize: 9, color: "#888", fontFamily: "'Inter', system-ui, sans-serif" }}>Course Instructor</p>
                  </div>
                )}

                {/* Program Director */}
                {directorName && (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
                    {directorSignatureUrl && (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={directorSignatureUrl}
                        alt={`${directorName} Signature`}
                        crossOrigin="anonymous"
                        style={{ height: 48, width: "auto", marginBottom: 4 }}
                      />
                    )}
                    <div style={{ width: "100%", height: 1, background: "#999", marginBottom: 6 }} />
                    <p style={{ fontSize: 11, fontWeight: 600, color: "#1a2030", fontFamily: "'Inter', system-ui, sans-serif", textAlign: "center" }}>
                      {directorName}
                    </p>
                    <p style={{ fontSize: 9, color: "#888", fontFamily: "'Inter', system-ui, sans-serif" }}>Program Director</p>
                  </div>
                )}
              </div>
            )}

            {/* CEU Approvals */}
            {ceuApprovals && ceuApprovals.length > 0 && (
              <div
                style={{
                  marginTop: 24,
                  width: "100%",
                  maxWidth: 640,
                  borderTop: "1px solid #ddd",
                  paddingTop: 12,
                }}
              >
                <p
                  style={{
                    fontSize: 9,
                    fontWeight: 600,
                    letterSpacing: 3,
                    textTransform: "uppercase",
                    color: "#1a5c5c",
                    textAlign: "center",
                    marginBottom: 8,
                    fontFamily: "'Inter', system-ui, sans-serif",
                  }}
                >
                  Continuing Education Credits
                </p>
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    fontFamily: "'Inter', system-ui, sans-serif",
                    fontSize: 10,
                  }}
                >
                  <thead>
                    <tr>
                      <th style={{ textAlign: "left", padding: "3px 8px", color: "#666", fontWeight: 600, borderBottom: "1px solid #e5e5e5" }}>
                        Profession
                      </th>
                      <th style={{ textAlign: "left", padding: "3px 8px", color: "#666", fontWeight: 600, borderBottom: "1px solid #e5e5e5" }}>
                        State / Scope
                      </th>
                      <th style={{ textAlign: "center", padding: "3px 8px", color: "#666", fontWeight: 600, borderBottom: "1px solid #e5e5e5" }}>
                        Hours
                      </th>
                      <th style={{ textAlign: "left", padding: "3px 8px", color: "#666", fontWeight: 600, borderBottom: "1px solid #e5e5e5" }}>
                        Approval #
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {ceuApprovals.map((ceu, ci) => (
                      <tr key={ci}>
                        <td style={{ padding: "3px 8px", color: "#333" }}>{ceu.profession}</td>
                        <td style={{ padding: "3px 8px", color: "#333" }}>{ceu.state}</td>
                        <td style={{ padding: "3px 8px", color: "#333", textAlign: "center" }}>{ceu.hours}</td>
                        <td style={{ padding: "3px 8px", color: "#888", fontStyle: ceu.approvalNumber ? "normal" : "italic" }}>
                          {ceu.approvalNumber || "Pending"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Attestation */}
            {attestedAt && (
              <p
                style={{
                  fontSize: 8,
                  color: "#666",
                  marginTop: 16,
                  fontFamily: "'Inter', system-ui, sans-serif",
                  textAlign: "center",
                  fontStyle: "italic",
                }}
              >
                Learner attested to course completion on{" "}
                {new Date(attestedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                {" at "}
                {new Date(attestedAt).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
                {allPriorTabsCompleted ? " \u2014 All course content verified complete" : ""}
              </p>
            )}

            {/* Footer */}
            <p
              style={{
                fontSize: 8,
                color: "#aaa",
                marginTop: attestedAt ? 8 : 24,
                fontFamily: "'Inter', system-ui, sans-serif",
                letterSpacing: 1,
              }}
            >
              PRACTICAL INNOVATIONS | practicalinnovations.org
            </p>
          </div>
        </div>
      </div>

      {/* Download Button */}
      <button
        onClick={handleDownload}
        disabled={downloading}
        className="flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/80 disabled:opacity-50"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0l-4-4m4 4l4-4M4 18h16" />
        </svg>
        {downloading ? "Generating PDF..." : "Download Certificate"}
      </button>
    </div>
  )
}
