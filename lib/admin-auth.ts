import { cookies } from "next/headers"
import crypto from "crypto"

const COOKIE_NAME = "admin_session"

function hashToken(password: string): string {
  return crypto.createHmac("sha256", "pi-admin-salt").update(password).digest("hex")
}

/**
 * Checks whether the current request has a valid admin session cookie.
 * Use in API route handlers to protect admin-only endpoints.
 */
export async function isAdminAuthenticated(): Promise<boolean> {
  const adminPassword = process.env.ADMIN_PASSWORD
  if (!adminPassword) return false

  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get(COOKIE_NAME)
  if (!sessionCookie) return false

  const expected = hashToken(adminPassword)
  return sessionCookie.value === expected
}
