import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"
import { PageShell } from "@/components/page-shell"
import { certifications, learningRepos, socials } from "@/lib/portfolio-data"

export const metadata: Metadata = {
  title: "Learning — Hammad Anjum",
  description: "Scratch notebooks, visual breakdowns, and certifications by Hammad Anjum.",
}

export default function LearningPage() {
  return (
    <PageShell
      active="learning"
      title="Learning & sharing"
      subtitle="Implementing primitives from scratch, keeping public lab notebooks, and turning dense papers into short visual essays."
    >
      <div className="space-y-14">
        <section aria-labelledby="learning-public-heading">
          <div className="mb-4 flex items-baseline justify-between border-b border-border/70 pb-2.5">
            <h2
              id="learning-public-heading"
              className="font-mono text-xs uppercase tracking-widest text-primary/90"
            >
              Notebooks & Learning in Public
            </h2>
            <div className="flex items-center gap-3 font-mono text-xs">
              <a
                href={socials.x}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                {socials.xHandle}
              </a>
              <a
                href={socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                {socials.instagramHandle}
              </a>
            </div>
          </div>

          <ul className="divide-y divide-border/50">
            {learningRepos.map((item) => {
              const primary = item.links[0]
              return (
                <li key={item.title} className="py-6 first:pt-2 last:pb-2">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-serif text-xl font-normal tracking-tight text-foreground">
                        {primary ? (
                          <a
                            href={primary.href}
                            target="_blank"
                            rel="noreferrer"
                            className="group inline-flex items-baseline gap-1.5 transition-colors hover:text-primary"
                          >
                            <span>{item.title}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 translate-y-0.5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:translate-y-0 group-hover:text-primary" />
                          </a>
                        ) : (
                          item.title
                        )}
                      </h3>
                      <span className="font-mono text-xs text-muted-foreground/75">
                        {item.period}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <p className="font-mono text-[11px] text-muted-foreground/70">
                        {item.topics.join(" · ")}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                        {item.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-primary/90 underline decoration-primary/35 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
                          >
                            {link.label.toLowerCase()}
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>

        <section aria-labelledby="certs-heading">
          <div className="mb-4 flex items-baseline justify-between border-b border-border/70 pb-2.5">
            <h2
              id="certs-heading"
              className="font-mono text-xs uppercase tracking-widest text-primary/90"
            >
              Certifications & Scholarships
            </h2>
            <span className="font-mono text-xs text-muted-foreground/60">
              {certifications.length} credentials
            </span>
          </div>

          <ul className="divide-y divide-border/50">
            {certifications.map((cert) => (
              <li key={cert.title} className="py-4 first:pt-2 last:pb-2">
                <a
                  href={cert.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
                >
                  <div>
                    <h3 className="font-serif text-lg font-normal text-foreground transition-colors group-hover:text-primary">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">{cert.issuer}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground/75">
                    {cert.date}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageShell>
  )
}
