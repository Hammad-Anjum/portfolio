import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"
import { FilterableCatalog } from "@/components/filterable-list"
import { experiments } from "@/lib/portfolio-data"

export const metadata: Metadata = {
  title: "Experiments - Hammad Anjum",
  description: "Paper replications, fine-tuning runs, and small ML prototypes by Hammad Anjum.",
}

const experimentFilters = [
  {
    id: "research",
    label: "research thingys",
    heading: "Research Thingys",
    blurb: "Paper replications, fine-tuning runs, and model comparisons.",
  },
  {
    id: "ml-experiment",
    label: "ai & ml experiments",
    heading: "AI & ML Experiments",
    blurb: "Agent prototypes, vision tools, and RAG tests.",
  },
]

export default function ExperimentsPage() {
  return (
    <PageShell
      active="experiments"
      title="Own experiments"
      subtitle="Paper replications and small ML tests to see what actually works."
    >
      <FilterableCatalog entries={experiments} filters={experimentFilters} />
    </PageShell>
  )
}
