import type { Metadata, Viewport } from "next"
import { Source_Serif_4, Inter } from "next/font/google"
import { CourseProvider } from "@/lib/course-context"
import "./globals.css"

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const _sourceSerif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif" })

export const metadata: Metadata = {
  title: "Practical Innovations | Professional Development",
  description:
    "A transformative professional development course by Practical Innovations. AI-powered coaching, structured reflection, and evidence-based practice for educators.",
}

export const viewport: Viewport = {
  themeColor: "#1a5c5c",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${_inter.variable} ${_sourceSerif.variable}`}>
      <body className="font-sans antialiased">
        <CourseProvider>
          {children}
        </CourseProvider>
      </body>
    </html>
  )
}
