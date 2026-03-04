"use client"

import { useState, useEffect } from "react"
import { Download, Users, RefreshCw, Loader2 } from "lucide-react"

interface Enrollment {
  name: string
  email: string
  registeredAt: string
}

export function EnrollmentList() {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  async function loadEnrollments() {
    setLoading(true)
    setError("")
    try {
      const res = await fetch("/api/enrollments")
      if (!res.ok) throw new Error("Failed to load")
      const data = await res.json()
      setEnrollments(data.enrollments)
    } catch {
      setError("Failed to load enrollments.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadEnrollments()
  }, [])

  function handleDownloadCSV() {
    window.open("/api/enrollments?format=csv", "_blank")
  }

  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div className="flex items-center gap-2.5">
          <Users className="h-5 w-5 text-primary" />
          <h2 className="text-base font-semibold text-foreground">
            Enrolled Students
          </h2>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
            {enrollments.length}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadEnrollments}
            disabled={loading}
            className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
          <button
            type="button"
            onClick={handleDownloadCSV}
            className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Download className="h-3.5 w-3.5" />
            Download CSV
          </button>
        </div>
      </div>

      {error && (
        <div className="px-5 py-3 text-sm text-destructive">{error}</div>
      )}

      {loading && enrollments.length === 0 ? (
        <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" />
          Loading enrollments...
        </div>
      ) : enrollments.length === 0 ? (
        <div className="py-12 text-center text-sm text-muted-foreground">
          No students have registered yet.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-5 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  #
                </th>
                <th className="px-5 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Name
                </th>
                <th className="px-5 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Email
                </th>
                <th className="px-5 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Registered
                </th>
              </tr>
            </thead>
            <tbody>
              {enrollments.map((e, i) => (
                <tr
                  key={e.email}
                  className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                >
                  <td className="px-5 py-3 text-muted-foreground">{i + 1}</td>
                  <td className="px-5 py-3 font-medium text-foreground">
                    {e.name}
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{e.email}</td>
                  <td className="px-5 py-3 text-muted-foreground">
                    {new Date(e.registeredAt).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
