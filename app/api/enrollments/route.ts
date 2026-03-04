import { list } from "@vercel/blob"
import { NextResponse, type NextRequest } from "next/server"
import { isAdminAuthenticated } from "@/lib/admin-auth"

interface Enrollment {
  name: string
  email: string
  registeredAt: string
}

const BLOB_PATH = "registrations/enrollments.json"

export async function GET(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { blobs } = await list({ prefix: BLOB_PATH })

    if (blobs.length === 0) {
      const format = request.nextUrl.searchParams.get("format")
      if (format === "csv") {
        return new Response("Name,Email,Registered At\n", {
          headers: {
            "Content-Type": "text/csv",
            "Content-Disposition": 'attachment; filename="enrollments.csv"',
          },
        })
      }
      return NextResponse.json({ enrollments: [], count: 0 })
    }

    const res = await fetch(blobs[blobs.length - 1].url)
    const enrollments: Enrollment[] = await res.json()

    const format = request.nextUrl.searchParams.get("format")

    if (format === "csv") {
      const header = "Name,Email,Registered At"
      const rows = enrollments.map(
        (e) =>
          `"${e.name.replace(/"/g, '""')}","${e.email}","${e.registeredAt}"`
      )
      const csv = [header, ...rows].join("\n")

      return new Response(csv, {
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": 'attachment; filename="enrollments.csv"',
        },
      })
    }

    return NextResponse.json({
      enrollments,
      count: enrollments.length,
    })
  } catch (error) {
    console.error("Failed to load enrollments:", error)
    return NextResponse.json(
      { error: "Failed to load enrollments" },
      { status: 500 }
    )
  }
}
