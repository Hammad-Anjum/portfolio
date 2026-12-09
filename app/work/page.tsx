import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"
import { PageShell } from "@/components/page-shell"
import { education, socials, toolbox, workExperience } from "@/lib/portfolio-data"
import { assetPath } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Previous Work — Hammad Anjum",
  description: "Work experience, education, and resume of Hammad Anjum.",
}

export default function WorkPage() {
  return (
    <PageShell
      active="work"
      title="Previous work"
      subtitle="Shipping AI features, production RAG pipelines, and operational automations across Sydney and Lahore."
    >
      <div className="mb-10 flex flex-wrap items-center gap-5 font-mono text-xs">
        <a
          href={assetPath(socials.resumePath)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-primary/45 bg-primary/10 px-3.5 py-1.5 text-primary transition-colors hover:bg-primary/15"
        >
          open full resume (pdf)
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
        <a
          href={`mailto:${socials.email}`}
          className="text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary hover:decoration-primary/50"
        >
          {socials.email}
        </a>
      </div>

      <div className="space-y-14">
        <section aria-labelledby="experience-heading">
          <div className="mb-4 flex items-baseline justify-between border-b border-border/70 pb-2.5">
            <h2
              id="experience-heading"
              className="font-mono text-xs uppercase tracking-widest text-primary/90"
            >
              Experience
            </h2>
          </div>

          <ol className="divide-y divide-border/50">
            {workExperience.map((job) => (
              <li key={`${job.role}-${job.company}`} className="py-6 first:pt-2 last:pb-2">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-serif text-xl font-normal tracking-tight text-foreground">
                      {job.role} <span className="text-primary/90">· {job.company}</span>
                    </h3>
                    <span className="font-mono text-xs text-muted-foreground/75">{job.period}</span>
                  </div>

                  <p className="font-mono text-[11px] text-muted-foreground/70">{job.mode}</p>

                  <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                    {job.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span
                          className="mt-2.5 h-px w-2.5 shrink-0 bg-primary/50"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="pt-1 font-mono text-[11px] leading-relaxed text-muted-foreground/70">
                    {job.stack.join(" · ")}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="education-heading">
          <div className="mb-4 flex items-baseline justify-between border-b border-border/70 pb-2.5">
            <h2
              id="education-heading"
              className="font-mono text-xs uppercase tracking-widest text-primary/90"
            >
              Education
            </h2>
          </div>

          <ol className="divide-y divide-border/50">
            {education.map((ed) => (
              <li key={ed.school} className="py-5 first:pt-2 last:pb-2">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <div>
                    <h3 className="font-serif text-lg font-normal text-foreground">{ed.degree}</h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {ed.school} · {ed.location}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground/75">{ed.period}</span>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="stack-heading">
          <div className="mb-4 flex items-baseline justify-between border-b border-border/70 pb-2.5">
            <h2
              id="stack-heading"
              className="font-mono text-xs uppercase tracking-widest text-primary/90"
            >
              Toolbox
            </h2>
          </div>

          <dl className="divide-y divide-border/50">
            {toolbox.map((group) => (
              <div
                key={group.label}
                className="grid gap-1.5 py-4 first:pt-2 last:pb-2 sm:grid-cols-[140px_1fr] sm:gap-6"
              >
                <dt className="font-mono text-xs text-muted-foreground/80">{group.label}</dt>
                <dd className="text-sm leading-relaxed text-foreground/90">
                  {group.items.join(" · ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </PageShell>
  )
}
