import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"
import { FilterableCatalog } from "@/components/filterable-list"
import { projects } from "@/lib/portfolio-data"

export const metadata: Metadata = {
  title: "Projects - Hammad Anjum",
  description: "Personal apps, local AI tools, and hackathon builds by Hammad Anjum.",
}

const projectFilters = [
  {
    id: "personal",
    label: "personal projects",
    heading: "Personal Projects",
    blurb: "Apps and developer tools I built for myself and others.",
  },
  {
    id: "hackathon",
    label: "hackathon stuff",
    heading: "Hackathon Stuff",
    blurb: "Weekend builds shipped under a deadline.",
  },
]

export default function ProjectsPage() {
  return (
    <PageShell
      active="projects"
      title="My own projects"
      subtitle="macOS and iOS apps, local AI tools, web apps, and weekend hackathon builds."
    >
      <FilterableCatalog entries={projects} filters={projectFilters} />
    </PageShell>
  )
}
