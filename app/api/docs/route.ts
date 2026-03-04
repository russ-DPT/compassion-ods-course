import { NextResponse } from "next/server"

export async function GET() {
  const pdf = generateDocsPDF()
  return new NextResponse(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="practical-innovations-platform-guide.pdf"`,
    },
  })
}

function generateDocsPDF(): Buffer {
  const W = 612 // Letter portrait
  const H = 792
  const M = 60 // margin
  const CW = W - M * 2 // content width

  // All the text sections
  const sections: { heading: string; lines: string[] }[] = [
    {
      heading: "YOUR COURSE PLATFORM -- REFERENCE GUIDE",
      lines: [
        "Practical Innovations | Professional Development Course Platform",
        "",
      ],
    },
    {
      heading: "LIVE URLs",
      lines: [
        "Student-facing course:  your-app.vercel.app/",
        "Course content editor:  your-app.vercel.app/admin",
        "",
        "(Your actual URL appears after publishing in v0.",
        "Check the Vercel dashboard to find it.)",
      ],
    },
    {
      heading: "MANAGING COURSE CONTENT (no code needed)",
      lines: [
        "1. Go to your-site.vercel.app/admin",
        "2. Edit content, add modules/sections, fill in tabs",
        "3. Click 'Publish to Live Site' in the top toolbar",
        "4. Students see the updated course immediately",
        "",
        "To import a new course with AI:",
        "1. Go to /admin",
        "2. Click 'AI Import' in the toolbar",
        "3. Paste your course text or upload a .txt / .md file",
        "4. Click 'Import with AI'",
        "5. Review, tweak, then 'Publish to Live Site'",
      ],
    },
    {
      heading: "EDITING THE CODE",
      lines: [
        "Option A -- Come back to v0:",
        "  1. Go to https://v0.app",
        "  2. Find this conversation in your chat history",
        "  3. Ask for changes",
        "",
        "Option B -- New v0 chat with your repo:",
        "  1. Go to https://v0.app",
        "  2. Start a new chat",
        "  3. Click the GitHub icon in the left sidebar",
        "  4. Connect repo: github.com/russ-DPT/v0-online-course-application",
        "  5. Describe the changes you need",
        "",
        "Option C -- Edit locally:",
        "  1. git clone github.com/russ-DPT/v0-online-course-application.git",
        "  2. npm install",
        "  3. npm run dev",
        "  4. Edit files, then: git add . && git commit -m 'changes' && git push",
        "  5. Vercel auto-redeploys from the push",
      ],
    },
    {
      heading: "VERCEL DASHBOARD",
      lines: [
        "Project dashboard:  https://vercel.com/russ-DPT",
        "Deployments, domains, env vars are all managed there",
        "Blob storage (published courses): visible under Storage tab",
      ],
    },
    {
      heading: "GITHUB REPOSITORY",
      lines: [
        "Repo: https://github.com/russ-DPT/v0-online-course-application",
        "Working branch: v0/russ-6339-5c89f3b2",
        "Merge to main when ready for production",
      ],
    },
    {
      heading: "KEY FILES",
      lines: [
        "lib/course-data.ts         -- Course types + demo content",
        "lib/course-loader.ts       -- Reads course from Blob (fallback: demo)",
        "lib/editor-utils.ts        -- Templates, save/load, export helpers",
        "app/page.tsx               -- Landing page",
        "app/admin/page.tsx         -- Course editor page",
        "app/course/[mod]/[sec]     -- Section viewer with 8 tabs",
        "app/api/chat/cognitive     -- AI cognitive dialogue (Practice tab)",
        "app/api/chat/coaching      -- AI coaching dialogue (Reflect tab)",
        "app/api/course             -- Publish/read course from Blob",
        "app/api/import-course      -- AI-powered course import",
        "app/api/certificate        -- Server-side PDF certificate",
      ],
    },
  ]

  // Build content stream with page breaks
  const pages: string[] = []
  let stream = ""
  let y = H - M

  function newPage() {
    pages.push(stream)
    stream = ""
    y = H - M
  }

  function needSpace(amount: number) {
    if (y - amount < M + 20) newPage()
  }

  function addHeading(text: string) {
    needSpace(40)
    const escaped = text.replace(/[()\\]/g, "\\$&")
    // Teal underline
    stream += `0.27 0.49 0.49 RG\n1.5 w\n${M} ${y - 4} m ${M + CW} ${y - 4} l S\n`
    // Heading text
    stream += `BT\n/F2 11 Tf\n0.17 0.30 0.30 rg\n${M} ${y} Td\n(${escaped}) Tj\nET\n`
    y -= 24
  }

  function addLine(text: string) {
    needSpace(16)
    const escaped = text.replace(/[()\\]/g, "\\$&")
    if (text === "") {
      y -= 8
      return
    }
    stream += `BT\n/F1 9.5 Tf\n0.2 0.2 0.25 rg\n${M + 4} ${y} Td\n(${escaped}) Tj\nET\n`
    y -= 14
  }

  // Title area
  // Background band
  stream += `0.17 0.30 0.30 rg\n0 ${H - 50} ${W} 50 re f\n`
  stream += `BT\n/F2 14 Tf\n1 1 1 rg\n${M} ${H - 35} Td\n(PRACTICAL INNOVATIONS) Tj\nET\n`
  stream += `BT\n/F1 9 Tf\n0.9 0.9 0.9 rg\n${M} ${H - 47} Td\n(Platform Reference Guide) Tj\nET\n`
  y = H - 80

  for (const section of sections) {
    addHeading(section.heading)
    for (const line of section.lines) {
      addLine(line)
    }
    y -= 10
  }

  // Add last page
  pages.push(stream)

  // Build PDF objects
  const pageCount = pages.length
  const pdfObjects: { id: number; content: string }[] = []
  let nextId = 1

  // Catalog
  pdfObjects.push({ id: nextId++, content: `<< /Type /Catalog /Pages 2 0 R >>` })

  // Pages - we'll fill Kids after we know page object IDs
  const pagesObjId = nextId++
  // Reserve slot, fill later

  // Fonts
  const f1Id = nextId++
  pdfObjects.push({ id: f1Id, content: `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>` })
  const f2Id = nextId++
  pdfObjects.push({ id: f2Id, content: `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>` })

  // Create page objects
  const pageObjIds: number[] = []
  for (let p = 0; p < pageCount; p++) {
    const contentId = nextId++
    const pageId = nextId++
    const streamBytes = Buffer.from(pages[p], "latin1")

    pdfObjects.push({
      id: contentId,
      content: `<< /Length ${streamBytes.length} >>\nstream\n${pages[p]}endstream`,
    })
    pdfObjects.push({
      id: pageId,
      content: `<< /Type /Page /Parent ${pagesObjId} 0 R /MediaBox [0 0 ${W} ${H}] /Contents ${contentId} 0 R /Resources << /Font << /F1 ${f1Id} 0 R /F2 ${f2Id} 0 R >> >> >>`,
    })
    pageObjIds.push(pageId)
  }

  // Now insert Pages object
  const kidsStr = pageObjIds.map((id) => `${id} 0 R`).join(" ")
  pdfObjects.splice(1, 0, {
    id: pagesObjId,
    content: `<< /Type /Pages /Kids [${kidsStr}] /Count ${pageCount} >>`,
  })

  // Sort by ID
  pdfObjects.sort((a, b) => a.id - b.id)

  // Serialize
  let raw = "%PDF-1.4\n"
  const offsets: number[] = []

  for (const obj of pdfObjects) {
    offsets.push(Buffer.byteLength(raw, "latin1"))
    raw += `${obj.id} 0 obj\n${obj.content}\nendobj\n`
  }

  const xrefOffset = Buffer.byteLength(raw, "latin1")
  raw += `xref\n0 ${pdfObjects.length + 1}\n0000000000 65535 f \n`
  for (const offset of offsets) {
    raw += `${String(offset).padStart(10, "0")} 00000 n \n`
  }
  raw += `trailer\n<< /Size ${pdfObjects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`

  return Buffer.from(raw, "latin1")
}
