import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, BookOpen, Settings, Users, Brain, Heart, Upload, Award, FileText, Puzzle, ClipboardCheck, HelpCircle, Target, Play, FolderOpen, Sparkles, Rocket, Download } from "lucide-react"

export const metadata: Metadata = {
  title: "User Guide | Practical Innovations Course Platform",
  description: "Comprehensive user guide for the Practical Innovations online course platform -- features, admin instructions, and AI content upload specifications.",
}

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 border-b border-border pb-2 text-2xl font-bold text-foreground font-serif">
      {children}
    </h2>
  )
}

function SubHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h3 id={id} className="scroll-mt-24 text-lg font-semibold text-foreground">
      {children}
    </h3>
  )
}

function Code({ children }: { children: React.ReactNode }) {
  return <code className="rounded-md bg-secondary px-1.5 py-0.5 text-sm font-mono text-primary">{children}</code>
}

function CodeBlock({ children, title }: { children: string; title?: string }) {
  return (
    <div className="overflow-hidden rounded-lg border border-border">
      {title && (
        <div className="border-b border-border bg-secondary/50 px-4 py-2 text-xs font-medium text-muted-foreground">
          {title}
        </div>
      )}
      <pre className="overflow-x-auto bg-card p-4 text-sm font-mono text-foreground leading-relaxed">
        {children}
      </pre>
    </div>
  )
}

function FeatureCard({ icon: Icon, title, description }: { icon: React.ElementType; title: string; description: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="mb-2 flex items-center gap-2">
        <Icon className="h-5 w-5 text-primary" />
        <h4 className="text-sm font-semibold text-foreground">{title}</h4>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  )
}

function TocLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <a href={href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
        {children}
      </a>
    </li>
  )
}

export default function GuidePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl items-center gap-4 px-6 py-4">
          <Link href="/" className="flex items-center gap-1.5 rounded-md px-2 py-1 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Home
          </Link>
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            <h1 className="text-lg font-bold text-foreground">User Guide</h1>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-4xl flex-col gap-8 px-6 py-10">

        {/* ═══════════════════════════════════════════════════════════ */}
        {/* TABLE OF CONTENTS                                         */}
        {/* ═══════════════════════════════════════════════════════════ */}
        <nav className="rounded-xl border border-border bg-card p-6">
          <h2 className="mb-4 text-lg font-bold text-foreground">Table of Contents</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Part 1 -- Platform Features</p>
              <ol className="space-y-1.5 list-none">
                <TocLink href="#overview">1. Platform Overview</TocLink>
                <TocLink href="#landing-page">2. Landing Page</TocLink>
                <TocLink href="#registration">3. Student Registration</TocLink>
                <TocLink href="#course-navigation">4. Course Navigation</TocLink>
                <TocLink href="#section-tabs">5. Section Tabs (The 8-Tab Model)</TocLink>
                <TocLink href="#ai-dialogues">6. AI-Powered Dialogues</TocLink>
                <TocLink href="#external-tools">7. External Tools</TocLink>
                <TocLink href="#assessments">8. Assessments</TocLink>
                <TocLink href="#certificates">9. Certificates and CEUs</TocLink>
                <TocLink href="#voice-features">10. Voice Features</TocLink>
                <TocLink href="#pdf-downloads">11. PDF Downloads</TocLink>
              </ol>
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Part 2 -- Administration</p>
              <ol className="space-y-1.5 list-none">
                <TocLink href="#admin-overview">12. Admin Dashboard Overview</TocLink>
                <TocLink href="#course-editor">13. Course Editor</TocLink>
                <TocLink href="#publishing">14. Publishing to Live Site</TocLink>
                <TocLink href="#enrollments">15. Enrollment Management</TocLink>
                <TocLink href="#ai-import">16. AI Course Import</TocLink>
                <TocLink href="#json-import-export">17. JSON Import / Export</TocLink>
              </ol>
              <p className="mb-2 mt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Part 3 -- AI Content Upload</p>
              <ol className="space-y-1.5 list-none">
                <TocLink href="#ai-instructions">18. AI Upload Instructions</TocLink>
                <TocLink href="#json-schema">19. Complete JSON Schema</TocLink>
                <TocLink href="#minimal-example">20. Minimal Working Example</TocLink>
                <TocLink href="#full-example">21. Full Section Example</TocLink>
                <TocLink href="#field-reference">22. Field-by-Field Reference</TocLink>
                <TocLink href="#ai-prompt">23. Copy-Paste AI Prompt</TocLink>
              </ol>
            </div>
          </div>
        </nav>

        {/* ═══════════════════════════════════════════════════════════ */}
        {/* PART 1 -- PLATFORM FEATURES                               */}
        {/* ═══════════════════════════════════════════════════════════ */}
        <div className="rounded-xl border border-primary/20 bg-primary/5 px-6 py-4">
          <h2 className="text-xl font-bold text-primary font-serif">Part 1: Platform Features</h2>
          <p className="mt-1 text-sm text-muted-foreground">Everything learners and administrators need to know about the platform.</p>
        </div>

        {/* 1. Overview */}
        <section className="space-y-4">
          <SectionHeading id="overview">1. Platform Overview</SectionHeading>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The Practical Innovations Course Platform is a full-featured online professional development system designed for educators. It uses a unique 8-tab instructional model that guides learners through a structured pedagogical journey for every topic section. The platform features two AI dialogue systems (cognitive and coaching), rubric-based evaluation, embedded external tools, progress tracking, assessment with certificates, and CEU credit support.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <FeatureCard icon={BookOpen} title="8-Tab Instructional Model" description="Each section follows a structured sequence: Guiding Questions, Understanding, Learn, Watch, Practice, Reflect, Resources, Assessment." />
            <FeatureCard icon={Brain} title="AI Cognitive Dialogue" description="An AI partner evaluates student responses against rubric criteria using probing Socratic questioning." />
            <FeatureCard icon={Heart} title="AI Coaching Dialogue" description="A warm AI coaching partner guides personal reflection and professional growth." />
            <FeatureCard icon={Award} title="Certificates and CEUs" description="Automated certificate generation with configurable CEU credits for multiple professions." />
            <FeatureCard icon={Puzzle} title="External Tool Embedding" description="Embed any web-based tool (forms, simulations, activities) directly inside the course." />
            <FeatureCard icon={Sparkles} title="AI Course Import" description="Paste raw notes or outlines and AI will generate a fully structured course automatically." />
          </div>
        </section>

        {/* 2. Landing Page */}
        <section className="space-y-4">
          <SectionHeading id="landing-page">2. Landing Page</SectionHeading>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The landing page (home page) is publicly visible without registration. It displays:
          </p>
          <ul className="list-disc space-y-1.5 pl-6 text-sm text-muted-foreground leading-relaxed">
            <li><strong className="text-foreground">Hero Section</strong> -- Course title, subtitle, and description with a hero image.</li>
            <li><strong className="text-foreground">Journey Arc</strong> -- A visual narrative arc showing the learning journey stages (configurable). This shows learners the emotional and intellectual path they will travel.</li>
            <li><strong className="text-foreground">Module Overview</strong> -- Cards for each module with descriptions and links to individual sections.</li>
            <li><strong className="text-foreground">Footer</strong> -- Includes a discreet link to the Course Editor at <Code>/admin</Code>.</li>
          </ul>
        </section>

        {/* 3. Registration */}
        <section className="space-y-4">
          <SectionHeading id="registration">3. Student Registration</SectionHeading>
          <p className="text-sm text-muted-foreground leading-relaxed">
            When a learner navigates to any course section, a registration gate appears requiring their name and email. Registration is stored server-side in Vercel Blob storage and locally in the browser for returning visits.
          </p>
          <ul className="list-disc space-y-1.5 pl-6 text-sm text-muted-foreground leading-relaxed">
            <li>Students enter their full name and email address.</li>
            <li>If CEU credits are configured for the course, a second step appears allowing learners to select applicable CEU categories.</li>
            <li>Returning students who enter the same email are recognized automatically.</li>
            <li>The registered name appears on the completion certificate.</li>
            <li>All enrollments are viewable and downloadable as CSV from the admin dashboard.</li>
          </ul>
        </section>

        {/* 4. Course Navigation */}
        <section className="space-y-4">
          <SectionHeading id="course-navigation">4. Course Navigation</SectionHeading>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Course content is organized hierarchically: <strong className="text-foreground">Course &gt; Modules &gt; Sections &gt; Tabs</strong>. Each section page has:
          </p>
          <ul className="list-disc space-y-1.5 pl-6 text-sm text-muted-foreground leading-relaxed">
            <li><strong className="text-foreground">Header breadcrumb</strong> -- Shows current module and section with a Home link.</li>
            <li><strong className="text-foreground">Tab sidebar</strong> -- Left-side navigation showing all 8 (or 9) tabs with progress indicators.</li>
            <li><strong className="text-foreground">Tab locking</strong> -- Tabs unlock sequentially. A learner must complete each tab before the next one becomes available. This enforces the pedagogical sequence.</li>
            <li><strong className="text-foreground">Progress persistence</strong> -- All progress is saved to the browser automatically.</li>
            <li><strong className="text-foreground">Voice reader</strong> -- A voice picker in the header lets learners have any tab content read aloud.</li>
          </ul>
        </section>

        {/* 5. Section Tabs */}
        <section className="space-y-4">
          <SectionHeading id="section-tabs">5. Section Tabs (The 8-Tab Model)</SectionHeading>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Every section contains up to 9 tabs. The first 8 are always present; External Tools appears only if configured for that section.
          </p>
          <div className="space-y-3">
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="mb-1 flex items-center gap-2"><HelpCircle className="h-4 w-4 text-primary" /><strong className="text-sm text-foreground">1. Guiding Questions</strong></div>
              <p className="text-sm text-muted-foreground leading-relaxed">Presents guiding inquiry questions and an overview paragraph that frames the section. Learners read and mark complete to proceed.</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="mb-1 flex items-center gap-2"><Target className="h-4 w-4 text-primary" /><strong className="text-sm text-foreground">2. Understanding and Rubrics</strong></div>
              <p className="text-sm text-muted-foreground leading-relaxed">Displays the essential understanding (one sticky sentence), enduring understandings, and a detailed rubric with four performance levels (Emerging, Developing, Proficient, Distinguished). This rubric is also used by the AI Cognitive Dialogue to evaluate responses.</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="mb-1 flex items-center gap-2"><BookOpen className="h-4 w-4 text-primary" /><strong className="text-sm text-foreground">3. Learn</strong></div>
              <p className="text-sm text-muted-foreground leading-relaxed">The main reading content for the section, rendered as rich Markdown with headings, bold text, and lists. Also includes a Key Terms glossary with expandable definitions.</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="mb-1 flex items-center gap-2"><Play className="h-4 w-4 text-primary" /><strong className="text-sm text-foreground">4. Watch</strong></div>
              <p className="text-sm text-muted-foreground leading-relaxed">Embeds video content (YouTube or any embeddable URL) with titles, durations, and descriptions.</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="mb-1 flex items-center gap-2"><Brain className="h-4 w-4 text-primary" /><strong className="text-sm text-foreground">5. Practice (Cognitive Dialogue)</strong></div>
              <p className="text-sm text-muted-foreground leading-relaxed">An AI-powered Socratic dialogue. The learner is presented with a prompt and engages in back-and-forth conversation with an AI that evaluates responses against the section rubric. The AI focuses on one or two areas at a time and uses probing questions to deepen understanding. Learners can type responses, paste from external editors, or upload .txt files.</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="mb-1 flex items-center gap-2"><Heart className="h-4 w-4 text-primary" /><strong className="text-sm text-foreground">6. Reflect (Coaching Dialogue)</strong></div>
              <p className="text-sm text-muted-foreground leading-relaxed">An AI coaching dialogue focused on personal connection and professional reflection. Unlike the Practice tab, this AI does not evaluate against a rubric. Instead, it acts as a warm mentor that validates, asks open-ended questions, and helps learners connect new knowledge to their experience.</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="mb-1 flex items-center gap-2"><Puzzle className="h-4 w-4 text-primary" /><strong className="text-sm text-foreground">6b. External Tools (Optional)</strong></div>
              <p className="text-sm text-muted-foreground leading-relaxed">If configured, this tab appears between Reflect and Resources. It embeds external web tools (Google Forms, Padlet, simulations, etc.) in an iframe. Multiple tools per section are supported with a tab selector.</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="mb-1 flex items-center gap-2"><FolderOpen className="h-4 w-4 text-primary" /><strong className="text-sm text-foreground">7. Resources</strong></div>
              <p className="text-sm text-muted-foreground leading-relaxed">Supplementary resources (articles, books, videos, PDFs, websites) with titles, URLs, types, and descriptions.</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="mb-1 flex items-center gap-2"><ClipboardCheck className="h-4 w-4 text-primary" /><strong className="text-sm text-foreground">8. Assessment</strong></div>
              <p className="text-sm text-muted-foreground leading-relaxed">Multiple-choice quiz with configurable passing score and maximum attempts. Requires an honesty attestation before starting. Shows correct/incorrect feedback with explanations after submission. Passing unlocks the completion certificate.</p>
            </div>
          </div>
        </section>

        {/* 6. AI Dialogues */}
        <section className="space-y-4">
          <SectionHeading id="ai-dialogues">6. AI-Powered Dialogues</SectionHeading>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Both dialogue tabs (Practice and Reflect) share the same interaction model:
          </p>
          <ul className="list-disc space-y-1.5 pl-6 text-sm text-muted-foreground leading-relaxed">
            <li><strong className="text-foreground">Begin Dialogue</strong> -- Learner clicks to start. A skip option is available (with a warning about the educational impact).</li>
            <li><strong className="text-foreground">Chat interface</strong> -- Messages appear in a scrollable chat window. The learner types in a textarea at the bottom.</li>
            <li><strong className="text-foreground">Input options</strong> -- Learners can type directly, compose in an external editor and paste, or upload a .txt file.</li>
            <li><strong className="text-foreground">Download Insights</strong> -- At any point during the conversation, learners can download the full dialogue as a formatted PDF.</li>
            <li><strong className="text-foreground">Voice readback</strong> -- The AI response can be read aloud using the voice picker.</li>
            <li><strong className="text-foreground">Mark complete</strong> -- After at least 4 messages, a button appears to mark the dialogue complete.</li>
          </ul>
          <div className="rounded-lg border border-border bg-secondary/30 p-4">
            <p className="text-xs font-semibold text-foreground mb-2">How the two dialogues differ:</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium text-primary">Practice (Cognitive)</p>
                <p className="text-xs text-muted-foreground leading-relaxed">Evaluates against the rubric. Pushes for specificity. References rubric levels. Focuses on knowledge application. Uses the section{"'"}s <Code>systemContext</Code> and the rubric from the Understanding tab.</p>
              </div>
              <div>
                <p className="text-xs font-medium text-accent-foreground">Reflect (Coaching)</p>
                <p className="text-xs text-muted-foreground leading-relaxed">Does NOT evaluate against a rubric. Acts as a warm mentor. Validates struggle. Builds self-efficacy. Asks open-ended questions. Uses only the section{"'"}s <Code>systemContext</Code>.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. External Tools */}
        <section className="space-y-4">
          <SectionHeading id="external-tools">7. External Tools</SectionHeading>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The External Tools tab embeds third-party web applications directly inside the course. Any URL that supports iframe embedding can be used: Google Forms, Padlet, Miro, simulations, interactive activities, etc. Each tool has a title, description, URL, and configurable iframe height. Multiple tools per section are supported.
          </p>
        </section>

        {/* 8. Assessments */}
        <section className="space-y-4">
          <SectionHeading id="assessments">8. Assessments</SectionHeading>
          <ul className="list-disc space-y-1.5 pl-6 text-sm text-muted-foreground leading-relaxed">
            <li>Multiple-choice questions with 4 answer options each.</li>
            <li>Configurable passing score (default: 80%) and maximum attempts (default: 3).</li>
            <li>Honesty attestation checkbox required before viewing questions.</li>
            <li>Immediate feedback after submission showing correct/incorrect with explanations.</li>
            <li>Best score is tracked across attempts.</li>
            <li>Passing the assessment marks the section complete and triggers certificate availability.</li>
          </ul>
        </section>

        {/* 9. Certificates */}
        <section className="space-y-4">
          <SectionHeading id="certificates">9. Certificates and CEUs</SectionHeading>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Upon passing a section assessment, a professional certificate of completion is generated. The certificate includes:
          </p>
          <ul className="list-disc space-y-1.5 pl-6 text-sm text-muted-foreground leading-relaxed">
            <li>Learner{"'"}s registered name.</li>
            <li>Course title and best assessment score.</li>
            <li>Completion date.</li>
            <li>Course instructor and program director names with optional signature images.</li>
            <li>Organization logo.</li>
            <li>CEU credits table (only for CEU categories the learner selected at registration).</li>
          </ul>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The certificate renders as a live HTML preview and can be downloaded as a PDF.
          </p>
        </section>

        {/* 10. Voice Features */}
        <section className="space-y-4">
          <SectionHeading id="voice-features">10. Voice Features</SectionHeading>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The platform includes browser-native text-to-speech. A voice picker dropdown (available in the section header and inside AI dialogues) lets learners select their preferred voice from available system voices. Content from any tab or AI response can be read aloud. Speech rate is set to 0.92x for comfortable listening.
          </p>
        </section>

        {/* 11. PDF Downloads */}
        <section className="space-y-4">
          <SectionHeading id="pdf-downloads">11. PDF Downloads</SectionHeading>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Two types of PDF downloads are available:
          </p>
          <ul className="list-disc space-y-1.5 pl-6 text-sm text-muted-foreground leading-relaxed">
            <li><strong className="text-foreground">Dialogue Insights PDF</strong> -- Downloads the full conversation from a Practice or Reflect dialogue, including the prompt, all messages, and participant labels. Multi-page support for long conversations.</li>
            <li><strong className="text-foreground">Certificate PDF</strong> -- Downloads the completion certificate with all configured details (signatures, CEUs, logo).</li>
          </ul>
        </section>

        {/* ═══════════════════════════════════════════════════════════ */}
        {/* PART 2 -- ADMINISTRATION                                  */}
        {/* ═══════════════════════════════════════════════════════════ */}
        <div className="rounded-xl border border-primary/20 bg-primary/5 px-6 py-4">
          <h2 className="text-xl font-bold text-primary font-serif">Part 2: Administration</h2>
          <p className="mt-1 text-sm text-muted-foreground">Guide for course creators and administrators.</p>
        </div>

        {/* 12. Admin Overview */}
        <section className="space-y-4">
          <SectionHeading id="admin-overview">12. Admin Dashboard Overview</SectionHeading>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The admin dashboard is accessible at <Code>/admin</Code>. It contains two main areas:
          </p>
          <ul className="list-disc space-y-1.5 pl-6 text-sm text-muted-foreground leading-relaxed">
            <li><strong className="text-foreground">Course Editor</strong> -- Full WYSIWYG editor for all course content, certificate settings, journey stages, and module/section management.</li>
            <li><strong className="text-foreground">Enrollment List</strong> -- Table of all registered students with CSV export.</li>
          </ul>
        </section>

        {/* 13. Course Editor */}
        <section className="space-y-4">
          <SectionHeading id="course-editor">13. Course Editor</SectionHeading>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The Course Editor is a rich form-based editor organized into collapsible sections:
          </p>
          <ul className="list-disc space-y-1.5 pl-6 text-sm text-muted-foreground leading-relaxed">
            <li><strong className="text-foreground">Course Details</strong> -- Title, subtitle, description, hero image URL, and course ID.</li>
            <li><strong className="text-foreground">Certificate Settings</strong> -- Instructor name, instructor signature URL, director name, director signature URL, organization logo URL, and CEU approvals (profession, state, hours, approval number).</li>
            <li><strong className="text-foreground">Journey Stages</strong> -- Configure the narrative arc displayed on the landing page (label, description, vertical position 0-100).</li>
            <li><strong className="text-foreground">Module sidebar</strong> -- Add, remove, and switch between modules.</li>
            <li><strong className="text-foreground">Section editors</strong> -- Each section has sub-editors for all 8+ tabs with full field editing.</li>
          </ul>
          <p className="text-sm text-muted-foreground leading-relaxed">
            All changes auto-save to the browser{"'"}s localStorage in real time. The editor state persists across page reloads until you publish or clear it.
          </p>
        </section>

        {/* 14. Publishing */}
        <section className="space-y-4">
          <SectionHeading id="publishing">14. Publishing to Live Site</SectionHeading>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The <strong className="text-foreground">Publish to Live Site</strong> button in the editor header sends the current course data to Vercel Blob storage. The live site loads course content from Blob on each page load. After publishing, the live site will reflect changes on the next page load.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            If no course has been published to Blob, the live site falls back to the built-in demo course.
          </p>
        </section>

        {/* 15. Enrollments */}
        <section className="space-y-4">
          <SectionHeading id="enrollments">15. Enrollment Management</SectionHeading>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The Enrollment List (below the editor on the admin page) shows all registered students. Features include:
          </p>
          <ul className="list-disc space-y-1.5 pl-6 text-sm text-muted-foreground leading-relaxed">
            <li>Table view with name, email, and registration date.</li>
            <li>Total enrollment count.</li>
            <li>Download as CSV for use in spreadsheets or LMS systems.</li>
          </ul>
        </section>

        {/* 16. AI Import */}
        <section className="space-y-4">
          <SectionHeading id="ai-import">16. AI Course Import</SectionHeading>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The <strong className="text-foreground">AI Import</strong> button opens a dialog where you can paste raw text content (notes, outlines, syllabi, or any course description) and have AI automatically parse it into a fully structured course. The AI will:
          </p>
          <ul className="list-disc space-y-1.5 pl-6 text-sm text-muted-foreground leading-relaxed">
            <li>Create modules and sections from your content.</li>
            <li>Generate all 8 tabs for every section (Guiding Questions, Understanding with rubrics, Learn content, Watch placeholders, Practice and Reflect prompts with AI system contexts, Resources, and Assessment questions).</li>
            <li>Fill in reasonable content even where your source material is sparse.</li>
          </ul>
          <p className="text-sm text-muted-foreground leading-relaxed">
            You can also upload a <Code>.txt</Code> or <Code>.md</Code> file instead of pasting. The import typically takes 15-30 seconds. After import, all content is loaded into the editor for review and refinement.
          </p>
        </section>

        {/* 17. JSON Import/Export */}
        <section className="space-y-4">
          <SectionHeading id="json-import-export">17. JSON Import / Export</SectionHeading>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The editor toolbar provides three data management options:
          </p>
          <ul className="list-disc space-y-1.5 pl-6 text-sm text-muted-foreground leading-relaxed">
            <li><strong className="text-foreground">Import JSON</strong> -- Upload a <Code>.json</Code> file that conforms to the Course schema. This replaces the current editor content.</li>
            <li><strong className="text-foreground">Export JSON</strong> -- Download the current course as a <Code>.json</Code> file for backup or transfer.</li>
            <li><strong className="text-foreground">Copy as TypeScript</strong> -- Copies the course data as a TypeScript constant to the clipboard, useful for embedding directly in the codebase.</li>
          </ul>
        </section>

        {/* ═══════════════════════════════════════════════════════════ */}
        {/* PART 3 -- AI CONTENT UPLOAD INSTRUCTIONS                  */}
        {/* ═══════════════════════════════════════════════════════════ */}
        <div className="rounded-xl border border-accent/30 bg-accent/5 px-6 py-4">
          <h2 className="text-xl font-bold text-accent-foreground font-serif">Part 3: AI Content Upload Instructions</h2>
          <p className="mt-1 text-sm text-muted-foreground">Explicit instructions for using AI to generate and upload course content.</p>
        </div>

        {/* 18. AI Instructions */}
        <section className="space-y-4">
          <SectionHeading id="ai-instructions">18. AI Upload Instructions</SectionHeading>
          <p className="text-sm text-muted-foreground leading-relaxed">
            There are two ways to use AI to populate the course:
          </p>
          <div className="space-y-3">
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-sm font-semibold text-foreground mb-1">Method 1: Built-in AI Import (Recommended for initial drafts)</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Go to <Code>/admin</Code>, click <strong className="text-foreground">AI Import</strong>, paste your course notes/outline, and click Import. The AI will generate a complete course JSON structure. Review and edit in the Course Editor, then Publish.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-sm font-semibold text-foreground mb-1">Method 2: External AI + JSON Import (Recommended for precision control)</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Use an external AI (ChatGPT, Claude, etc.) with the prompt and schema provided below to generate a course JSON file. Then import it via <strong className="text-foreground">Import JSON</strong> in the admin editor. This gives you full control over the prompt and allows iterative refinement before importing.
              </p>
            </div>
          </div>
        </section>

        {/* 19. JSON Schema */}
        <section className="space-y-4">
          <SectionHeading id="json-schema">19. Complete JSON Schema</SectionHeading>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The course JSON must conform to the following TypeScript types. Every field marked without <Code>?</Code> is required.
          </p>
          <CodeBlock title="Course JSON TypeScript Schema">{`{
  "id": string,              // Unique course ID, e.g. "course-1"
  "title": string,           // Course title
  "subtitle": string,        // Course subtitle
  "description": string,     // Big-picture course description
  "heroImage": string,       // Image URL, use "/images/course-hero.jpg"
  "journeyStages"?: [        // Optional narrative arc stages
    {
      "label": string,       // Stage name, e.g. "Comfort Zone"
      "description": string, // What happens at this stage
      "position": number     // 0-100 vertical position (0=top/comfort, 100=bottom/challenge)
    }
  ],
  "certificateConfig"?: {    // Optional certificate settings
    "instructorName": string,
    "instructorSignatureUrl": string,
    "directorName": string,
    "directorSignatureUrl": string,
    "logoUrl"?: string,
    "ceuApprovals"?: [
      {
        "profession": string,    // e.g. "Physical Therapy"
        "state": string,         // e.g. "Florida" or "National"
        "hours": number,         // Contact hours, e.g. 3
        "approvalNumber"?: string // e.g. "PT-2026-001"
      }
    ]
  },
  "modules": [               // REQUIRED: at least one module
    {
      "id": string,           // Module ID, e.g. "mod-1"
      "title": string,        // Module title
      "description": string,  // Module description
      "sections": [           // REQUIRED: at least one section
        {
          "id": string,       // Section ID, e.g. "1-1" (module-section)
          "title": string,    // Section title
          "tabs": { ... }     // See tabs schema below
        }
      ]
    }
  ]
}`}</CodeBlock>
        </section>

        {/* 20. Minimal Example */}
        <section className="space-y-4">
          <SectionHeading id="minimal-example">20. Minimal Working Example</SectionHeading>
          <p className="text-sm text-muted-foreground leading-relaxed">
            This is the smallest valid course JSON that will import and function correctly:
          </p>
          <CodeBlock title="minimal-course.json">{`{
  "id": "course-1",
  "title": "My Course",
  "subtitle": "A Subtitle",
  "description": "Course description here.",
  "heroImage": "/images/course-hero.jpg",
  "modules": [
    {
      "id": "mod-1",
      "title": "Module 1",
      "description": "First module.",
      "sections": [
        {
          "id": "1-1",
          "title": "Section 1",
          "tabs": {
            "essentialQuestions": {
              "overview": "Overview text here.",
              "questions": ["What is the key question?"]
            },
            "understanding": {
              "essentialUnderstanding": "One sticky sentence.",
              "enduring": ["Supporting understanding 1."],
              "rubric": []
            },
            "learn": {
              "content": "## Main content\\n\\nYour reading material here.",
              "keyTerms": []
            },
            "watch": {
              "videos": []
            },
            "practice": {
              "prompt": "Apply what you learned...",
              "systemContext": "AI instructions for cognitive dialogue."
            },
            "reflect": {
              "prompt": "Reflect on your experience...",
              "systemContext": "AI instructions for coaching dialogue."
            },
            "resources": {
              "items": []
            },
            "assessment": {
              "questions": [],
              "passingScore": 80,
              "maxAttempts": 3
            }
          }
        }
      ]
    }
  ]
}`}</CodeBlock>
        </section>

        {/* 21. Full Example */}
        <section className="space-y-4">
          <SectionHeading id="full-example">21. Full Section Example</SectionHeading>
          <p className="text-sm text-muted-foreground leading-relaxed">
            This shows a fully populated section <Code>tabs</Code> object with all fields:
          </p>
          <CodeBlock title="Full tabs object for one section">{`"tabs": {
  "essentialQuestions": {
    "overview": "In this section you will examine the research base for effective instruction.",
    "questions": [
      "What distinguishes effective instruction from content delivery?",
      "How do our assumptions about learning shape our practice?",
      "What evidence should we use to judge teaching quality?"
    ]
  },
  "understanding": {
    "essentialUnderstanding": "Effective teaching is about what the learner experiences, not what the teacher does.",
    "enduring": [
      "Effective teaching is defined by student outcomes, not teacher performance.",
      "Reflective practice requires examining the relationship between instruction and learning.",
      "Evidence-based decision making is the foundation of professional growth."
    ],
    "rubric": [
      {
        "criterion": "Articulating Effective Instruction",
        "levels": {
          "emerging": "Describes teaching in terms of teacher actions only.",
          "developing": "Begins to connect teacher actions to student outcomes.",
          "proficient": "Grounds descriptions of effective teaching in student evidence.",
          "distinguished": "Articulates a nuanced, research-based framework."
        }
      }
    ]
  },
  "learn": {
    "content": "## The Research Base\\n\\nDecades of research have converged on key principles...\\n\\n### Key Principles\\n\\n**1. Clarity of Purpose**\\nStudents learn more when they understand what and why.\\n\\n**2. Active Engagement**\\nLearning requires cognitive effort from the learner.",
    "keyTerms": [
      {
        "term": "Formative Assessment",
        "definition": "Ongoing assessment used to monitor learning and adjust instruction."
      },
      {
        "term": "Metacognition",
        "definition": "Awareness of one's own thought processes."
      }
    ]
  },
  "watch": {
    "videos": [
      {
        "title": "The Science of How We Learn",
        "url": "https://www.youtube.com/embed/VIDEO_ID",
        "duration": "12:34",
        "description": "An overview of cognitive science research."
      }
    ]
  },
  "practice": {
    "prompt": "Reflect on a recent lesson you taught. Analyze it through the lens of the four key principles. Where did your instruction align? Where did it fall short?",
    "systemContext": "You are a cognitive dialogue partner helping an educator analyze their instructional practice. Evaluate their response against the rubric. Focus on ONE or TWO areas. Ask probing questions. Be direct but encouraging. Reference rubric levels."
  },
  "reflect": {
    "prompt": "What assumptions about teaching have you carried into this section? How have they been challenged or confirmed?",
    "systemContext": "You are a coaching dialogue partner -- a wise mentor. Do NOT evaluate against a rubric. Help them explore feelings, connect to experience, build confidence. Ask open-ended questions. Validate struggle. Celebrate insight."
  },
  "externalTools": [
    {
      "title": "Reflection Survey",
      "url": "https://docs.google.com/forms/d/e/FORM_ID/viewform?embedded=true",
      "description": "Complete this quick survey about your teaching practice.",
      "height": 700
    }
  ],
  "resources": {
    "items": [
      {
        "title": "Visible Learning by John Hattie",
        "url": "https://www.visiblelearningmetax.com/",
        "type": "book",
        "description": "Meta-analysis of factors influencing student achievement."
      },
      {
        "title": "Retrieval Practice Research",
        "url": "https://www.retrievalpractice.org/",
        "type": "article",
        "description": "Research summaries on retrieval practice."
      }
    ]
  },
  "assessment": {
    "questions": [
      {
        "id": "q1",
        "question": "What is the most significant shift in understanding effective instruction?",
        "options": [
          "From group work to individual work",
          "From teacher performance to student learning experience",
          "From technology use to traditional methods",
          "From standardized testing to portfolios"
        ],
        "correctIndex": 1,
        "explanation": "The fundamental insight is the shift from what the teacher does to what the student experiences."
      }
    ],
    "passingScore": 80,
    "maxAttempts": 3
  }
}`}</CodeBlock>
        </section>

        {/* 22. Field Reference */}
        <section className="space-y-4">
          <SectionHeading id="field-reference">22. Field-by-Field Reference</SectionHeading>

          <SubHeading id="ref-eq">Guiding Questions Tab</SubHeading>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border bg-secondary/50"><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Field</th><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Type</th><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Description</th></tr></thead>
              <tbody>
                <tr className="border-b border-border"><td className="px-4 py-2 font-mono text-xs text-primary">overview</td><td className="px-4 py-2 text-xs text-muted-foreground">string</td><td className="px-4 py-2 text-xs text-muted-foreground">Introductory paragraph framing the section.</td></tr>
                <tr><td className="px-4 py-2 font-mono text-xs text-primary">questions</td><td className="px-4 py-2 text-xs text-muted-foreground">string[]</td><td className="px-4 py-2 text-xs text-muted-foreground">2-4 guiding inquiry questions.</td></tr>
              </tbody>
            </table>
          </div>

          <SubHeading id="ref-und">Understanding Tab</SubHeading>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border bg-secondary/50"><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Field</th><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Type</th><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Description</th></tr></thead>
              <tbody>
                <tr className="border-b border-border"><td className="px-4 py-2 font-mono text-xs text-primary">essentialUnderstanding</td><td className="px-4 py-2 text-xs text-muted-foreground">string</td><td className="px-4 py-2 text-xs text-muted-foreground">ONE sticky sentence capturing the entire lesson.</td></tr>
                <tr className="border-b border-border"><td className="px-4 py-2 font-mono text-xs text-primary">enduring</td><td className="px-4 py-2 text-xs text-muted-foreground">string[]</td><td className="px-4 py-2 text-xs text-muted-foreground">2-4 supporting enduring understanding statements.</td></tr>
                <tr><td className="px-4 py-2 font-mono text-xs text-primary">rubric</td><td className="px-4 py-2 text-xs text-muted-foreground">RubricItem[]</td><td className="px-4 py-2 text-xs text-muted-foreground">Array of criteria, each with 4 levels: emerging, developing, proficient, distinguished. Used by the AI cognitive dialogue.</td></tr>
              </tbody>
            </table>
          </div>

          <SubHeading id="ref-learn">Learn Tab</SubHeading>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border bg-secondary/50"><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Field</th><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Type</th><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Description</th></tr></thead>
              <tbody>
                <tr className="border-b border-border"><td className="px-4 py-2 font-mono text-xs text-primary">content</td><td className="px-4 py-2 text-xs text-muted-foreground">string</td><td className="px-4 py-2 text-xs text-muted-foreground">Markdown-formatted reading content. Use ## for headings, **bold**, lists, etc.</td></tr>
                <tr><td className="px-4 py-2 font-mono text-xs text-primary">keyTerms</td><td className="px-4 py-2 text-xs text-muted-foreground">{"{ term, definition }[]"}</td><td className="px-4 py-2 text-xs text-muted-foreground">Vocabulary terms with definitions.</td></tr>
              </tbody>
            </table>
          </div>

          <SubHeading id="ref-watch">Watch Tab</SubHeading>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border bg-secondary/50"><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Field</th><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Type</th><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Description</th></tr></thead>
              <tbody>
                <tr><td className="px-4 py-2 font-mono text-xs text-primary">videos</td><td className="px-4 py-2 text-xs text-muted-foreground">{"{ title, url, duration, description }[]"}</td><td className="px-4 py-2 text-xs text-muted-foreground">Video embeds. URL must be an embeddable URL (e.g. YouTube /embed/ format). Duration as string like {"\"12:34\""}.</td></tr>
              </tbody>
            </table>
          </div>

          <SubHeading id="ref-practice">Practice Tab (Cognitive Dialogue)</SubHeading>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border bg-secondary/50"><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Field</th><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Type</th><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Description</th></tr></thead>
              <tbody>
                <tr className="border-b border-border"><td className="px-4 py-2 font-mono text-xs text-primary">prompt</td><td className="px-4 py-2 text-xs text-muted-foreground">string</td><td className="px-4 py-2 text-xs text-muted-foreground">Student-facing prompt shown before they begin the dialogue. Should invite application of learning.</td></tr>
                <tr><td className="px-4 py-2 font-mono text-xs text-primary">systemContext</td><td className="px-4 py-2 text-xs text-muted-foreground">string</td><td className="px-4 py-2 text-xs text-muted-foreground">Hidden AI instructions. Tells the AI what the section covers and how to evaluate against the rubric. Students never see this.</td></tr>
              </tbody>
            </table>
          </div>

          <SubHeading id="ref-reflect">Reflect Tab (Coaching Dialogue)</SubHeading>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border bg-secondary/50"><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Field</th><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Type</th><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Description</th></tr></thead>
              <tbody>
                <tr className="border-b border-border"><td className="px-4 py-2 font-mono text-xs text-primary">prompt</td><td className="px-4 py-2 text-xs text-muted-foreground">string</td><td className="px-4 py-2 text-xs text-muted-foreground">Student-facing reflection prompt. Should invite personal connection and honest reflection.</td></tr>
                <tr><td className="px-4 py-2 font-mono text-xs text-primary">systemContext</td><td className="px-4 py-2 text-xs text-muted-foreground">string</td><td className="px-4 py-2 text-xs text-muted-foreground">Hidden AI coaching instructions. Tells the AI to act as a mentor, validate feelings, and build self-efficacy. No rubric evaluation.</td></tr>
              </tbody>
            </table>
          </div>

          <SubHeading id="ref-ext">External Tools (Optional)</SubHeading>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border bg-secondary/50"><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Field</th><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Type</th><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Description</th></tr></thead>
              <tbody>
                <tr className="border-b border-border"><td className="px-4 py-2 font-mono text-xs text-primary">title</td><td className="px-4 py-2 text-xs text-muted-foreground">string</td><td className="px-4 py-2 text-xs text-muted-foreground">Display name for the tool.</td></tr>
                <tr className="border-b border-border"><td className="px-4 py-2 font-mono text-xs text-primary">url</td><td className="px-4 py-2 text-xs text-muted-foreground">string</td><td className="px-4 py-2 text-xs text-muted-foreground">Embeddable URL for the tool.</td></tr>
                <tr className="border-b border-border"><td className="px-4 py-2 font-mono text-xs text-primary">description</td><td className="px-4 py-2 text-xs text-muted-foreground">string</td><td className="px-4 py-2 text-xs text-muted-foreground">Brief description shown to learners.</td></tr>
                <tr><td className="px-4 py-2 font-mono text-xs text-primary">height</td><td className="px-4 py-2 text-xs text-muted-foreground">number?</td><td className="px-4 py-2 text-xs text-muted-foreground">Optional iframe height in pixels. Default: 600.</td></tr>
              </tbody>
            </table>
          </div>

          <SubHeading id="ref-resources">Resources Tab</SubHeading>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border bg-secondary/50"><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Field</th><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Type</th><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Description</th></tr></thead>
              <tbody>
                <tr><td className="px-4 py-2 font-mono text-xs text-primary">items</td><td className="px-4 py-2 text-xs text-muted-foreground">{"{ title, url, type, description }[]"}</td><td className="px-4 py-2 text-xs text-muted-foreground">type should be one of: article, book, video, pdf, website.</td></tr>
              </tbody>
            </table>
          </div>

          <SubHeading id="ref-assessment">Assessment Tab</SubHeading>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border bg-secondary/50"><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Field</th><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Type</th><th className="px-4 py-2 text-left text-xs font-semibold text-foreground">Description</th></tr></thead>
              <tbody>
                <tr className="border-b border-border"><td className="px-4 py-2 font-mono text-xs text-primary">questions</td><td className="px-4 py-2 text-xs text-muted-foreground">AssessmentQuestion[]</td><td className="px-4 py-2 text-xs text-muted-foreground">Each question: id (string), question (string), options (string[4]), correctIndex (0-3), explanation (string).</td></tr>
                <tr className="border-b border-border"><td className="px-4 py-2 font-mono text-xs text-primary">passingScore</td><td className="px-4 py-2 text-xs text-muted-foreground">number</td><td className="px-4 py-2 text-xs text-muted-foreground">Percentage required to pass (e.g. 80).</td></tr>
                <tr><td className="px-4 py-2 font-mono text-xs text-primary">maxAttempts</td><td className="px-4 py-2 text-xs text-muted-foreground">number</td><td className="px-4 py-2 text-xs text-muted-foreground">Maximum allowed attempts (e.g. 3).</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 23. Copy-Paste AI Prompt */}
        <section className="space-y-4">
          <SectionHeading id="ai-prompt">23. Copy-Paste AI Prompt for External AI</SectionHeading>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Copy the following prompt and paste it into ChatGPT, Claude, or any other AI assistant. Replace the placeholder at the bottom with your actual course content. The AI will output a JSON file you can import directly into the platform via <Code>/admin</Code> &gt; <strong className="text-foreground">Import JSON</strong>.
          </p>
          <CodeBlock title="Complete AI Prompt -- Copy This Entire Block">{`You are a course content generator for a professional development platform.

Generate a complete course JSON file that conforms EXACTLY to the following schema.
Output ONLY valid JSON -- no markdown, no code fences, no explanation.

SCHEMA RULES:
- The root object must have: id, title, subtitle, description, heroImage, modules
- heroImage should be "/images/course-hero.jpg"
- Each module has: id (like "mod-1"), title, description, sections[]
- Each section has: id (like "1-1", "1-2", "2-1"), title, tabs{}
- Each tabs object MUST have ALL 8 of these keys:
    1. essentialQuestions: { overview: string, questions: string[] } (displayed as "Guiding Questions")
  2. understanding: { essentialUnderstanding: string, enduring: string[], rubric: RubricItem[] }
     - essentialUnderstanding must be ONE single memorable sentence
     - rubric items: { criterion: string, levels: { emerging, developing, proficient, distinguished } }
  3. learn: { content: string (markdown), keyTerms: { term, definition }[] }
  4. watch: { videos: { title, url, duration, description }[] }
  5. practice: { prompt: string, systemContext: string }
     - prompt: shown to student, should invite APPLICATION of learning
     - systemContext: HIDDEN AI instructions for cognitive dialogue evaluation
  6. reflect: { prompt: string, systemContext: string }
     - prompt: shown to student, should invite PERSONAL REFLECTION
     - systemContext: HIDDEN AI instructions for coaching dialogue (no rubric)
  7. resources: { items: { title, url, type, description }[] }
     - type is one of: article, book, video, pdf, website
  8. assessment: { questions: AssessmentQuestion[], passingScore: 80, maxAttempts: 3 }
     - Each question: { id: "q1", question, options: [4 strings], correctIndex: 0-3, explanation }

OPTIONAL: You may also include:
- "externalTools": [{ title, url, description, height? }]  (add to tabs if applicable)
- "journeyStages": [{ label, description, position: 0-100 }]  (add to root)
- "certificateConfig": { instructorName, instructorSignatureUrl, directorName, directorSignatureUrl, logoUrl?, ceuApprovals? }

CONTENT GUIDELINES:
- essentialUnderstanding: must be ONE sentence that is sticky and memorable
- practice.systemContext: tell the AI to evaluate against the rubric, focus on 1-2 areas, ask probing questions
- reflect.systemContext: tell the AI to act as a warm mentor, validate feelings, build confidence, NO rubric evaluation
- learn.content: use rich markdown with ## headings, **bold**, paragraphs
- Be generous with content -- more is better than less
- Generate 3-5 assessment questions per section
    - Generate 2-4 guiding questions per section
- Generate 1-3 rubric criteria per section

===== COURSE CONTENT TO PARSE =====

[PASTE YOUR COURSE NOTES, OUTLINE, OR SYLLABUS HERE]`}</CodeBlock>
        </section>

        {/* Important Notes */}
        <section className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="mb-3 text-lg font-bold text-foreground">Important Notes</h3>
            <ul className="list-disc space-y-2 pl-6 text-sm text-muted-foreground leading-relaxed">
              <li>The <Code>systemContext</Code> fields in Practice and Reflect tabs are <strong className="text-foreground">never shown to students</strong>. They are hidden instructions sent to the AI to control its behavior during dialogues.</li>
              <li>The <Code>rubric</Code> in the Understanding tab is automatically passed to the Cognitive Dialogue AI. Write rubrics that the AI can evaluate against.</li>
              <li>The <Code>externalTools</Code> field is optional and goes inside the <Code>tabs</Code> object. If present, it creates an additional tab between Reflect and Resources.</li>
              <li>Video URLs should use the embed format (e.g. <Code>https://www.youtube.com/embed/VIDEO_ID</Code>), not the standard watch URL.</li>
              <li>After generating JSON with an external AI, always review and edit the content in the Course Editor before publishing. AI-generated content is a starting point, not a finished product.</li>
              <li>The platform stores published course data in Vercel Blob storage. The live site reads from Blob on each page load, so changes take effect immediately after publishing.</li>
            </ul>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            Practical Innovations Course Platform
          </p>
          <div className="mt-3 flex items-center justify-center gap-4">
            <Link href="/" className="text-xs text-muted-foreground transition-colors hover:text-primary">Home</Link>
            <Link href="/admin" className="text-xs text-muted-foreground transition-colors hover:text-primary">Course Editor</Link>
          </div>
        </footer>
      </div>
    </div>
  )
}
