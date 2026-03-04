import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  const { messages, dialogueType, sectionTitle, learnerName, prompt } = await req.json()

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json({ error: "No messages provided" }, { status: 400 })
  }

  const title = dialogueType === "coaching" ? "Coaching Dialogue Insights" : "Cognitive Dialogue Insights"
  const pdf = generateInsightsPDF(messages, title, sectionTitle || "Course Section", learnerName || "Learner", prompt || "")

  return new NextResponse(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${dialogueType || "dialogue"}-insights.pdf"`,
    },
  })
}

interface MessageEntry {
  role: string
  text: string
}

function generateInsightsPDF(messages: MessageEntry[], title: string, sectionTitle: string, learnerName: string, prompt: string): Buffer {
  const width = 612 // US Letter
  const height = 792
  const margin = 60
  const textWidth = width - margin * 2
  const lineHeight = 14
  const maxCharsPerLine = 80

  // Build all content lines first to calculate pages needed
  const allLines: { text: string; bold: boolean; indent: number; color: string; spaceBefore: number }[] = []

  // Header info
  allLines.push({ text: title, bold: true, indent: 0, color: "0.27 0.49 0.49", spaceBefore: 0 })
  allLines.push({ text: `Section: ${sectionTitle}`, bold: false, indent: 0, color: "0.4 0.4 0.4", spaceBefore: 8 })
  allLines.push({ text: `Student: ${learnerName}`, bold: false, indent: 0, color: "0.4 0.4 0.4", spaceBefore: 4 })
  allLines.push({ text: `Date: ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}`, bold: false, indent: 0, color: "0.4 0.4 0.4", spaceBefore: 4 })

  // Prompt
  if (prompt) {
    allLines.push({ text: "", bold: false, indent: 0, color: "0 0 0", spaceBefore: 16 })
    allLines.push({ text: "Prompt:", bold: true, indent: 0, color: "0.18 0.18 0.25", spaceBefore: 4 })
    // Word-wrap the prompt
    const promptWords = prompt.split(" ")
    let promptLine = ""
    for (const word of promptWords) {
      if ((promptLine + " " + word).length > maxCharsPerLine && promptLine.length > 0) {
        allLines.push({ text: promptLine, bold: false, indent: 10, color: "0.3 0.3 0.3", spaceBefore: 2 })
        promptLine = word
      } else {
        promptLine = promptLine.length > 0 ? promptLine + " " + word : word
      }
    }
    if (promptLine.length > 0) {
      allLines.push({ text: promptLine, bold: false, indent: 10, color: "0.3 0.3 0.3", spaceBefore: 2 })
    }
  }

  allLines.push({ text: "", bold: false, indent: 0, color: "0 0 0", spaceBefore: 16 })

  // Messages
  for (const msg of messages) {
    const speaker = msg.role === "user" ? "You" : "AI Coach"
    const color = msg.role === "user" ? "0.18 0.18 0.25" : "0.27 0.49 0.49"
    allLines.push({ text: `${speaker}:`, bold: true, indent: 0, color, spaceBefore: 12 })

    // Word-wrap the message text
    const words = msg.text.split(" ")
    let currentLine = ""
    for (const word of words) {
      if ((currentLine + " " + word).length > maxCharsPerLine && currentLine.length > 0) {
        allLines.push({ text: currentLine, bold: false, indent: 10, color: "0.2 0.2 0.2", spaceBefore: 2 })
        currentLine = word
      } else {
        currentLine = currentLine.length > 0 ? currentLine + " " + word : word
      }
    }
    if (currentLine.length > 0) {
      allLines.push({ text: currentLine, bold: false, indent: 10, color: "0.2 0.2 0.2", spaceBefore: 2 })
    }
  }

  // Calculate pages
  const contentStartY = height - margin - 30
  const contentEndY = margin + 30
  const usableHeight = contentStartY - contentEndY
  let currentY = usableHeight
  let pageCount = 1

  for (const line of allLines) {
    currentY -= line.spaceBefore + lineHeight
    if (currentY < 0) {
      pageCount++
      currentY = usableHeight - lineHeight
    }
  }

  // Generate pages
  const pageStreams: string[] = []
  let streamContent = ""
  currentY = contentStartY

  // Header line on first page
  streamContent += `0.27 0.49 0.49 RG\n1.5 w\n${margin} ${contentStartY + 10} m ${width - margin} ${contentStartY + 10} l S\n`

  for (const line of allLines) {
    currentY -= line.spaceBefore + lineHeight

    if (currentY < contentEndY) {
      // Footer
      streamContent += `BT\n/F1 8 Tf\n0.6 0.6 0.6 rg\n${width / 2 - 20} ${margin - 10} Td\n(Page ${pageStreams.length + 1}) Tj\nET\n`
      pageStreams.push(streamContent)
      streamContent = ""
      currentY = contentStartY
    }

    const escaped = line.text.replace(/[()\\]/g, "\\$&")
    const font = line.bold ? "/F2" : "/F1"
    const size = line.bold && line.spaceBefore === 0 && pageStreams.length === 0 && allLines.indexOf(line) === 0 ? 16 : 10

    streamContent += `BT\n${font} ${size} Tf\n${line.color} rg\n${margin + line.indent} ${currentY} Td\n(${escaped}) Tj\nET\n`
  }

  // Last page footer
  streamContent += `BT\n/F1 8 Tf\n0.6 0.6 0.6 rg\n${width / 2 - 20} ${margin - 10} Td\n(Page ${pageStreams.length + 1}) Tj\nET\n`
  pageStreams.push(streamContent)

  // Build PDF objects
  const totalPages = pageStreams.length
  const pdfObjects: { id: number; content: string }[] = []
  let nextId = 1

  // 1: Catalog
  pdfObjects.push({ id: nextId++, content: `<< /Type /Catalog /Pages 2 0 R >>` })

  // 2: Pages (kids will be filled after)
  const pagesId = nextId++
  const pageIds: number[] = []

  // Fonts
  const font1Id = nextId++
  pdfObjects.push({ id: font1Id, content: `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>` })
  const font2Id = nextId++
  pdfObjects.push({ id: font2Id, content: `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>` })

  // Pages
  for (let i = 0; i < totalPages; i++) {
    const streamId = nextId++
    const streamBytes = Buffer.from(pageStreams[i], "latin1")
    pdfObjects.push({
      id: streamId,
      content: `<< /Length ${streamBytes.length} >>\nstream\n${pageStreams[i]}endstream`,
    })

    const pageId = nextId++
    pageIds.push(pageId)
    pdfObjects.push({
      id: pageId,
      content: `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${width} ${height}] /Contents ${streamId} 0 R /Resources << /Font << /F1 ${font1Id} 0 R /F2 ${font2Id} 0 R >> >> >>`,
    })
  }

  // Insert Pages object
  pdfObjects.splice(1, 0, {
    id: pagesId,
    content: `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${totalPages} >>`,
  })

  // Sort by id
  pdfObjects.sort((a, b) => a.id - b.id)

  // Build PDF file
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
