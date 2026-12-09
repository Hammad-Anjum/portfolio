import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"
import { FilterableCatalog } from "@/components/filterable-list"
import { experiments } from "@/lib/portfolio-data"

export const metadata: Metadata = {
  title: "Experiments — Hammad Anjum",
  description: "Research replications, fine-tuning studies, and AI/ML experiments by Hammad Anjum.",
}

const experimentFilters = [
  {
    id: "research",
    label: "research thingys",
    heading: "Research Thingys",
    blurb: "Paper replications, fine-tuning runs, interpretability studies, and model benchmarks.",
  },
  {
    id: "ml-experiment",
    label: "ai & ml experiments",
    heading: "AI & ML Experiments",
    blurb: "Multi-agent pipelines, multimodal vision prototypes, and retrieval experiments.",
  },
]

export default function ExperimentsPage() {
  return (
    <PageShell
      active="experiments"
      title="Own experiments"
      subtitle="Paper replications, research rabbit holes, and smaller AI/ML prototypes where I test whether an idea actually holds up."
    >
      <FilterableCatalog entries={experiments} filters={experimentFilters} />
    </PageShell>
  )
}
