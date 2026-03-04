import { put, list } from "@vercel/blob"
import { NextResponse, type NextRequest } from "next/server"
import { isAdminAuthenticated } from "@/lib/admin-auth"

export interface CompletionRecord {
  name: string
  email: string
  courseTitle: string
  sectionId: string
  score: number
  passed: boolean
  attestedAt: string
  allPriorTabsCompleted: boolean
  completedAt: string
  selectedCEUs?: string[]
}

const BLOB_PATH = "completions/records.json"

async function loadCompletions(): Promise<CompletionRecord[]> {
  try {
    const { blobs } = await list({ prefix: BLOB_PATH })
    if (blobs.length > 0) {
      const res = await fetch(blobs[blobs.length - 1].url, { cache: "no-store" })
      if (res.ok) return await res.json()
    }
  } catch { /* empty */ }
  return []
}

async function saveCompletions(records: CompletionRecord[]) {
  await put(BLOB_PATH, JSON.stringify(records, null, 2), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
  })
}

// POST -- Record a course completion (called from client after learner passes)
export async function POST(request: Request) {
  try {
    const record = (await request.json()) as CompletionRecord

    if (!record.email || !record.sectionId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    record.completedAt = record.completedAt || new Date().toISOString()

    const records = await loadCompletions()

    // Prevent exact duplicates (same email + section)
    const exists = records.some(
      (r) => r.email === record.email && r.sectionId === record.sectionId
    )

    if (!exists) {
      records.push(record)
      await saveCompletions(records)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Failed to record completion:", error)
    return NextResponse.json({ error: "Failed to record completion" }, { status: 500 })
  }
}

// GET -- Retrieve completion records (admin only)
export async function GET(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const format = request.nextUrl.searchParams.get("format")

  try {
    const records = await loadCompletions()

    if (format === "csv") {
      const header = "Name,Email,Course,Section,Score,Passed,Attested At,All Tabs Complete,Completed At,CEUs"
      const rows = records.map((r) =>
        [
          `"${r.name}"`,
          `"${r.email}"`,
          `"${r.courseTitle}"`,
          `"${r.sectionId}"`,
          r.score,
          r.passed,
          `"${r.attestedAt || ""}"`,
          r.allPriorTabsCompleted ?? "",
          `"${r.completedAt}"`,
          `"${(r.selectedCEUs || []).join("; ")}"`,
        ].join(",")
      )
      const csv = [header, ...rows].join("\n")
      return new NextResponse(csv, {
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": `attachment; filename="completions.csv"`,
        },
      })
    }

    return NextResponse.json({ completions: records })
  } catch (error) {
    console.error("Failed to load completions:", error)
    return NextResponse.json({ completions: [] })
  }
}
