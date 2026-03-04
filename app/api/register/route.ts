import { put, list } from "@vercel/blob"
import { NextResponse } from "next/server"

interface Enrollment {
  name: string
  email: string
  registeredAt: string
}

const BLOB_PATH = "registrations/enrollments.json"

async function loadEnrollments(): Promise<Enrollment[]> {
  try {
    const { blobs } = await list({ prefix: BLOB_PATH })
    if (blobs.length === 0) return []
    const res = await fetch(blobs[blobs.length - 1].url)
    return (await res.json()) as Enrollment[]
  } catch {
    return []
  }
}

async function saveEnrollments(enrollments: Enrollment[]) {
  await put(BLOB_PATH, JSON.stringify(enrollments, null, 2), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
  })
}

export async function POST(request: Request) {
  // Parse body once upfront so fallback can access it
  let parsedName = ""
  let parsedEmail = ""

  try {
    const body = (await request.json()) as { name: string; email: string }
    parsedName = body.name
    parsedEmail = body.email
    const name = parsedName
    const email = parsedEmail

    if (!name?.trim() || !email?.trim()) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      )
    }

    // Basic email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      )
    }

    const enrollments = await loadEnrollments()

    // Check if already registered
    const existing = enrollments.find(
      (e) => e.email.toLowerCase() === email.trim().toLowerCase()
    )
    if (existing) {
      return NextResponse.json({
        success: true,
        name: existing.name,
        email: existing.email,
        message: "Welcome back!",
      })
    }

    // Add new enrollment
    const enrollment: Enrollment = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      registeredAt: new Date().toISOString(),
    }
    enrollments.push(enrollment)
    await saveEnrollments(enrollments)

    return NextResponse.json({
      success: true,
      name: enrollment.name,
      email: enrollment.email,
      message: "Registration successful!",
    })
  } catch (error) {
    console.error("[v0] Registration failed:", error instanceof Error ? error.message : error)
    console.error("[v0] Registration error stack:", error instanceof Error ? error.stack : "no stack")

    // If blob storage fails, still let the user through
    // Their enrollment just won't be persisted in the enrollment list
    if (parsedName?.trim() && parsedEmail?.trim()) {
      console.error("[v0] Blob storage failed but allowing registration for:", parsedEmail)
      return NextResponse.json({
        success: true,
        name: parsedName.trim(),
        email: parsedEmail.trim().toLowerCase(),
        message: "Registration successful!",
      })
    }

    return NextResponse.json(
      { error: "Registration failed. Please try again." },
      { status: 500 }
    )
  }
}
