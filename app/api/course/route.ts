import { put, list } from "@vercel/blob"
import { NextResponse } from "next/server"
import type { Course } from "@/lib/course-data"
import { isAdminAuthenticated } from "@/lib/admin-auth"

const BLOB_PATH = "courses/active-course.json"

// GET -- Read the published course from Blob
export async function GET() {
  try {
    const { blobs } = await list({ prefix: BLOB_PATH })
    if (blobs.length > 0) {
      const res = await fetch(blobs[blobs.length - 1].url, { cache: "no-store" })
      const course: Course = await res.json()
      return NextResponse.json({ course, source: "blob" })
    }
    return NextResponse.json({ course: null, source: "none" })
  } catch (error) {
    console.error("Failed to read course from Blob:", error)
    return NextResponse.json({ error: "Failed to read course" }, { status: 500 })
  }
}

// POST -- Publish course JSON to Blob (admin only)
export async function POST(request: Request) {
  try {
    const authed = await isAdminAuthenticated()
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
  } catch (authErr) {
    return NextResponse.json(
      { error: "Auth check failed: " + (authErr instanceof Error ? authErr.message : String(authErr)) },
      { status: 500 }
    )
  }

  let course: Course
  try {
    const body = await request.json()
    course = body.course
  } catch (parseErr) {
    return NextResponse.json(
      { error: "Invalid JSON: " + (parseErr instanceof Error ? parseErr.message : String(parseErr)) },
      { status: 400 }
    )
  }

  if (!course || !course.modules) {
    return NextResponse.json({ error: "Invalid course data (missing modules)" }, { status: 400 })
  }

  try {
    const blob = await put(BLOB_PATH, JSON.stringify(course, null, 2), {
      access: "public",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: true,
    })

    return NextResponse.json({
      success: true,
      url: blob.url,
      publishedAt: new Date().toISOString(),
    })
  } catch (blobErr) {
    return NextResponse.json(
      { error: "Blob write failed: " + (blobErr instanceof Error ? blobErr.message : String(blobErr)) },
      { status: 500 }
    )
  }
}
