"use client"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import type { CatalogEntry } from "@/lib/portfolio-data"

export type CategoryFilter = {
  id: string
  label: string
  heading?: string
  blurb?: string
}

export function FilterableCatalog({
  entries,
  filters,
}: {
  entries: CatalogEntry[]
  filters: CategoryFilter[]
}) {
  const [selected, setSelected] = useState<string>("all")

  const counts = filters.reduce<Record<string, number>>((acc, f) => {
    acc[f.id] = entries.filter((e) => e.category === f.id).length
    return acc
  }, {})

  const visibleSections =
    selected === "all" ? filters : filters.filter((f) => f.id === selected)

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter by category"
        className="mb-10 flex flex-wrap items-center gap-2 font-mono text-xs"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selected === "all"}
          onClick={() => setSelected("all")}
          className={`rounded-full border px-3 py-1 transition-colors ${
            selected === "all"
              ? "border-primary/50 bg-primary/10 text-primary"
              : "border-border bg-transparent text-muted-foreground hover:border-border/90 hover:text-foreground"
          }`}
        >
          all <span className="opacity-60">({entries.length})</span>
        </button>

        {filters.map((filter) => {
          const isActive = selected === filter.id
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelected(filter.id)}
              className={`rounded-full border px-3 py-1 transition-colors ${
                isActive
                  ? "border-primary/50 bg-primary/10 text-primary"
                  : "border-border bg-transparent text-muted-foreground hover:border-border/90 hover:text-foreground"
              }`}
            >
              {filter.label} <span className="opacity-60">({counts[filter.id] ?? 0})</span>
            </button>
          )
        })}
      </div>

      <div className="space-y-14">
        {visibleSections.map((section) => {
          const sectionEntries = entries.filter((e) => e.category === section.id)
          if (sectionEntries.length === 0) return null

          return (
            <section key={section.id} aria-labelledby={`heading-${section.id}`}>
              <div className="mb-4 flex items-baseline justify-between border-b border-border/70 pb-2.5">
                <h2
                  id={`heading-${section.id}`}
                  className="font-mono text-xs uppercase tracking-widest text-primary/90"
                >
                  {section.heading ?? section.label}
                </h2>
                <span className="font-mono text-xs text-muted-foreground/60">
                  {sectionEntries.length} {sectionEntries.length === 1 ? "entry" : "entries"}
                </span>
              </div>

              {section.blurb ? (
                <p className="mb-5 text-xs leading-relaxed text-muted-foreground/80">
                  {section.blurb}
                </p>
              ) : null}

              <ul className="divide-y divide-border/50">
                {sectionEntries.map((entry) => (
                  <CatalogRow key={entry.id} entry={entry} />
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}

function CatalogRow({ entry }: { entry: CatalogEntry }) {
  const primaryLink = entry.links[0]

  return (
    <li className="py-6 first:pt-2 last:pb-2">
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-serif text-xl font-normal tracking-tight text-foreground">
            {primaryLink ? (
              <a
                href={primaryLink.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-baseline gap-1.5 transition-colors hover:text-primary"
              >
                <span>{entry.title}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 translate-y-0.5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:translate-y-0 group-hover:text-primary" />
              </a>
            ) : (
              <span>{entry.title}</span>
            )}
          </h3>

          <span className="font-mono text-xs text-muted-foreground/75">{entry.year}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <p className="font-serif text-[15px] italic text-foreground/80">{entry.subtitle}</p>
          {entry.badge ? (
            <span className="rounded border border-primary/25 bg-primary/[0.07] px-2 py-0.5 font-mono text-[11px] text-primary/90">
              {entry.badge}
            </span>
          ) : null}
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">{entry.description}</p>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="font-mono text-[11px] leading-relaxed text-muted-foreground/70">
            {entry.tech.join(" · ")}
          </p>

          {entry.links.length > 0 ? (
            <div className="flex items-center gap-3 font-mono text-xs">
              {entry.links.map((link) => (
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
          ) : null}
        </div>
      </div>
    </li>
  )
}
