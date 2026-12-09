import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"
import { PageShell } from "@/components/page-shell"
import { communityRoles, eventHighlights } from "@/lib/portfolio-data"

export const metadata: Metadata = {
  title: "Events & Communities — Hammad Anjum",
  description: "Community roles, game nights, and hackathons hosted and run by Hammad Anjum in Sydney.",
}

export default function EventsPage() {
  return (
    <PageShell
      active="events"
      title="Events & communities"
      subtitle="Bringing builders, researchers, and students into the same room — from game nights and hackathons to campus developer groups in Sydney."
    >
      <div className="space-y-14">
        <section aria-labelledby="events-recent-heading">
          <div className="mb-4 flex items-baseline justify-between border-b border-border/70 pb-2.5">
            <h2
              id="events-recent-heading"
              className="font-mono text-xs uppercase tracking-widest text-primary/90"
            >
              Recent Events
            </h2>
            <span className="font-mono text-xs text-muted-foreground/60">sydney</span>
          </div>

          <ul className="divide-y divide-border/50">
            {eventHighlights.map((ev) => (
              <li key={ev.title} className="py-6 first:pt-2 last:pb-2">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-serif text-xl font-normal tracking-tight text-foreground">
                      {ev.title}
                    </h3>
                    <span className="font-mono text-xs text-muted-foreground/75">{ev.date}</span>
                  </div>

                  <p className="font-serif text-[15px] italic text-foreground/80">
                    {ev.role} · {ev.location}
                  </p>

                  <p className="text-sm leading-relaxed text-muted-foreground">{ev.description}</p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <p className="font-mono text-[11px] leading-relaxed text-primary/80">
                      {ev.partners}
                    </p>

                    {ev.links.length > 0 ? (
                      <div className="flex items-center gap-3 font-mono text-xs">
                        {ev.links.map((link) => (
                          <a
                            key={link.label}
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
                    ) : null}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="communities-heading">
          <div className="mb-4 flex items-baseline justify-between border-b border-border/70 pb-2.5">
            <h2
              id="communities-heading"
              className="font-mono text-xs uppercase tracking-widest text-primary/90"
            >
              Communities & Ongoing Roles
            </h2>
            <span className="font-mono text-xs text-muted-foreground/60">active</span>
          </div>

          <ul className="divide-y divide-border/50">
            {communityRoles.map((role) => (
              <li key={`${role.role}-${role.org}`} className="py-6 first:pt-2 last:pb-2">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-serif text-xl font-normal tracking-tight text-foreground">
                      {role.role} <span className="text-primary/90">· {role.org}</span>
                    </h3>
                    <span className="font-mono text-xs text-muted-foreground/75">
                      {role.period}
                    </span>
                  </div>
                  <p className="font-mono text-[11px] text-muted-foreground/70">{role.location}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {role.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageShell>
  )
}
