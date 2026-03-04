import { list } from "@vercel/blob"
import type { Course } from "./course-data"
import { demoCourse } from "./course-data"

const BLOB_PATH = "courses/active-course.json"

/**
 * Load the active course from Blob storage.
 * Falls back to the built-in demo course if Blob is unavailable.
 */
export async function loadActiveCourse(): Promise<Course> {
  try {
    if (!process.env.BLOB_READ_WRITE_TOKEN) return demoCourse

    const { blobs } = await list({ prefix: BLOB_PATH })

    if (blobs.length > 0) {
      const blob = blobs[blobs.length - 1]
      const res = await fetch(blob.url, { cache: "no-store" })
      if (res.ok) {
        const course: Course = await res.json()
        if (course && course.modules?.length > 0) return course
      }
    }
  } catch {
    // fall through
  }
  return demoCourse
}
