import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"
import { FilterableCatalog } from "@/components/filterable-list"
import { projects } from "@/lib/portfolio-data"

export const metadata: Metadata = {
  title: "Projects — Hammad Anjum",
  description: "Personal builds, local AI tools, and hackathon sprints by Hammad Anjum.",
}

const projectFilters = [
  {
    id: "personal",
    label: "personal projects",
    heading: "Personal Projects",
    blurb: "Tools, apps, and systems I build for myself and other developers.",
  },
  {
    id: "hackathon",
    label: "hackathon stuff",
    heading: "Hackathon Stuff",
    blurb: "Weekend sprints shipped under tight clocks across healthcare, accessibility, and education.",
  },
]

export default function ProjectsPage() {
  return (
    <PageShell
      active="projects"
      title="My own projects"
      subtitle="Everything from native macOS and iOS apps, local-first AI nodes, and full-stack products to weekend hackathon sprints."
    >
      <FilterableCatalog entries={projects} filters={projectFilters} />
    </PageShell>
  )
}
