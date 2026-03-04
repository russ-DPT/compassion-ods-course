import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  const { learnerName, courseName, completionDate, score } = await req.json()

  if (!learnerName || !courseName) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  // Generate a certificate PDF using PDFKit-style approach with raw PDF construction
  // For production, replace with @react-pdf/renderer or a proper PDF library
  const dateStr = completionDate || new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  const pdf = generateCertificatePDF(learnerName, courseName, dateStr, score)

  return new NextResponse(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="certificate-${learnerName.replace(/\s+/g, "-").toLowerCase()}.pdf"`,
    },
  })
}

function generateCertificatePDF(name: string, course: string, date: string, score?: number): Buffer {
  // Minimal PDF generation without external dependencies
  // This creates a valid PDF 1.4 document
  const objects: string[] = []
  let objectCount = 0

  function addObject(content: string): number {
    objectCount++
    objects.push(`${objectCount} 0 obj\n${content}\nendobj\n`)
    return objectCount
  }

  // Catalog
  addObject(`<< /Type /Catalog /Pages 2 0 R >>`)

  // Pages
  addObject(`<< /Type /Pages /Kids [3 0 R] /Count 1 >>`)

  // Build page content stream
  const width = 842 // A4 landscape
  const height = 595
  const centerX = width / 2

  let stream = ""

  // Background - warm cream
  stream += `0.98 0.96 0.93 rg\n`
  stream += `0 0 ${width} ${height} re f\n`

  // Border
  stream += `0.27 0.49 0.49 RG\n` // teal border
  stream += `2 w\n`
  stream += `30 30 ${width - 60} ${height - 60} re S\n`

  // Inner border
  stream += `0.72 0.55 0.35 RG\n` // gold inner border
  stream += `1 w\n`
  stream += `40 40 ${width - 80} ${height - 80} re S\n`

  // Title "CERTIFICATE OF COMPLETION"
  stream += `BT\n`
  stream += `/F2 12 Tf\n`
  stream += `0.27 0.49 0.49 rg\n`
  const titleText = "CERTIFICATE OF COMPLETION"
  stream += `${centerX - titleText.length * 3.6} 480 Td\n`
  stream += `(${titleText}) Tj\n`
  stream += `ET\n`

  // Decorative line
  stream += `0.72 0.55 0.35 RG\n`
  stream += `1.5 w\n`
  stream += `${centerX - 150} 470 m ${centerX + 150} 470 l S\n`

  // "This certifies that"
  stream += `BT\n`
  stream += `/F1 11 Tf\n`
  stream += `0.3 0.3 0.3 rg\n`
  const certText = "This certifies that"
  stream += `${centerX - certText.length * 3} 440 Td\n`
  stream += `(${certText}) Tj\n`
  stream += `ET\n`

  // Learner name
  stream += `BT\n`
  stream += `/F2 24 Tf\n`
  stream += `0.18 0.18 0.25 rg\n`
  const escapedName = name.replace(/[()\\]/g, "\\$&")
  stream += `${centerX - name.length * 7} 395 Td\n`
  stream += `(${escapedName}) Tj\n`
  stream += `ET\n`

  // "has successfully completed"
  stream += `BT\n`
  stream += `/F1 11 Tf\n`
  stream += `0.3 0.3 0.3 rg\n`
  const compText = "has successfully completed"
  stream += `${centerX - compText.length * 3} 360 Td\n`
  stream += `(${compText}) Tj\n`
  stream += `ET\n`

  // Course name
  stream += `BT\n`
  stream += `/F2 16 Tf\n`
  stream += `0.27 0.49 0.49 rg\n`
  const escapedCourse = course.replace(/[()\\]/g, "\\$&")
  stream += `${centerX - course.length * 4.5} 325 Td\n`
  stream += `(${escapedCourse}) Tj\n`
  stream += `ET\n`

  // Score if provided
  if (score !== undefined) {
    stream += `BT\n`
    stream += `/F1 10 Tf\n`
    stream += `0.3 0.3 0.3 rg\n`
    const scoreText = `with a score of ${score}%`
    stream += `${centerX - scoreText.length * 2.5} 295 Td\n`
    stream += `(${scoreText}) Tj\n`
    stream += `ET\n`
  }

  // Bottom decorative line
  stream += `0.72 0.55 0.35 RG\n`
  stream += `1.5 w\n`
  stream += `${centerX - 150} 260 m ${centerX + 150} 260 l S\n`

  // Date
  stream += `BT\n`
  stream += `/F1 10 Tf\n`
  stream += `0.3 0.3 0.3 rg\n`
  const escapedDate = date.replace(/[()\\]/g, "\\$&")
  stream += `${centerX - date.length * 2.5} 230 Td\n`
  stream += `(${escapedDate}) Tj\n`
  stream += `ET\n`

  // Signature lines
  stream += `0.5 0.5 0.5 RG\n`
  stream += `0.5 w\n`
  // Left signature
  stream += `${centerX - 220} 140 m ${centerX - 60} 140 l S\n`
  stream += `BT\n/F1 8 Tf\n0.5 0.5 0.5 rg\n`
  stream += `${centerX - 180} 125 Td\n(Course Instructor) Tj\nET\n`
  // Right signature
  stream += `${centerX + 60} 140 m ${centerX + 220} 140 l S\n`
  stream += `BT\n/F1 8 Tf\n0.5 0.5 0.5 rg\n`
  stream += `${centerX + 95} 125 Td\n(Program Director) Tj\nET\n`

  const streamBytes = Buffer.from(stream, "latin1")

  // Page content stream
  const streamObj = addObject(
    `<< /Length ${streamBytes.length} >>\nstream\n${stream}endstream`
  )

  // Font resources
  const fontHelvetica = addObject(
    `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>`
  )
  const fontHelveticaBold = addObject(
    `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>`
  )

  // Page
  // We need to insert page object at position 3, but our addObject appends. Let's rebuild:
  // Actually, object 3 was already allocated by streamObj = 4, fonts = 5,6
  // Let me restructure -- insert page as object 3

  // Rebuild properly
  const pdfObjects: { id: number; content: string }[] = [
    { id: 1, content: `<< /Type /Catalog /Pages 2 0 R >>` },
    { id: 2, content: `<< /Type /Pages /Kids [3 0 R] /Count 1 >>` },
    {
      id: 3,
      content: `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${width} ${height}] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>`,
    },
    {
      id: 4,
      content: `<< /Length ${streamBytes.length} >>\nstream\n${stream}endstream`,
    },
    { id: 5, content: `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>` },
    {
      id: 6,
      content: `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>`,
    },
  ]

  // Build PDF
  let pdf = "%PDF-1.4\n"
  const offsets: number[] = []

  for (const obj of pdfObjects) {
    offsets.push(Buffer.byteLength(pdf, "latin1"))
    pdf += `${obj.id} 0 obj\n${obj.content}\nendobj\n`
  }

  const xrefOffset = Buffer.byteLength(pdf, "latin1")
  pdf += `xref\n0 ${pdfObjects.length + 1}\n0000000000 65535 f \n`
  for (const offset of offsets) {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`
  }
  pdf += `trailer\n<< /Size ${pdfObjects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`

  return Buffer.from(pdf, "latin1")
}
