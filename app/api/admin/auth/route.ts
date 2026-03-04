import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import crypto from "crypto"

const COOKIE_NAME = "admin_session"
const COOKIE_MAX_AGE = 60 * 60 * 8 // 8 hours

function hashToken(password: string): string {
  return crypto.createHmac("sha256", "pi-admin-salt").update(password).digest("hex")
}

/** POST - Login: verify password and set session cookie */
export async function POST(req: Request) {
  try {
    const { password } = await req.json()
    const adminPassword = process.env.ADMIN_PASSWORD

    if (!adminPassword) {
      return NextResponse.json(
        { error: "Admin password not configured on server." },
        { status: 500 }
      )
    }

    if (!password || password !== adminPassword) {
      return NextResponse.json({ error: "Invalid password." }, { status: 401 })
    }

    const token = hashToken(adminPassword)

    const cookieStore = await cookies()
    cookieStore.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: COOKIE_MAX_AGE,
    })

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }
}

/** GET - Check if current session is valid */
export async function GET() {
  const adminPassword = process.env.ADMIN_PASSWORD
  if (!adminPassword) {
    return NextResponse.json({ authenticated: false })
  }

  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get(COOKIE_NAME)

  if (!sessionCookie) {
    return NextResponse.json({ authenticated: false })
  }

  const expected = hashToken(adminPassword)
  const authenticated = sessionCookie.value === expected

  return NextResponse.json({ authenticated })
}

/** DELETE - Logout: clear session cookie */
export async function DELETE() {
  const cookieStore = await cookies()
  cookieStore.delete(COOKIE_NAME)
  return NextResponse.json({ success: true })
}
