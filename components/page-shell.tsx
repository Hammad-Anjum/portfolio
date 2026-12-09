import type React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { socials } from "@/lib/portfolio-data"
import { assetPath } from "@/lib/utils"

type NavSection = "experiments" | "projects" | "learning" | "events" | "work"

const navLinks: { id: NavSection; label: string; href: string }[] = [
  { id: "experiments", label: "experiments", href: "/experiments" },
  { id: "projects", label: "projects", href: "/projects" },
  { id: "learning", label: "learning", href: "/learning" },
  { id: "events", label: "events", href: "/events" },
  { id: "work", label: "work", href: "/work" },
]

export function PageShell({
  active,
  title,
  subtitle,
  children,
}: {
  active: NavSection
  title: string
  subtitle: string
  children: React.ReactNode
}) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col justify-between px-6 py-10 sm:py-16">
      <div>
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-5">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span className="relative h-5 w-5 overflow-hidden rounded-full border border-border/80">
              <Image
                src={assetPath("/hammad.jpg")}
                alt="Hammad Anjum"
                fill
                sizes="20px"
                className="object-cover object-[50%_56%]"
              />
            </span>
            <span>hammad</span>
          </Link>

          <nav aria-label="Sections" className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs">
            {navLinks.map((item) => {
              const isCurrent = item.id === active
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={
                    isCurrent
                      ? "text-primary underline decoration-primary/60 underline-offset-4"
                      : "text-muted-foreground/80 transition-colors hover:text-foreground"
                  }
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </header>

        <section className="pt-10 pb-8 sm:pt-14 sm:pb-10">
          <h1 className="font-serif text-3xl font-normal tracking-tight text-foreground sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {subtitle}
          </p>
        </section>

        <main>{children}</main>
      </div>

      <footer className="mt-20 border-t border-border/70 pt-6 font-mono text-xs text-muted-foreground/80">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="transition-colors hover:text-primary">
            ← back home
          </Link>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href={socials.x}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-primary"
            >
              x
            </a>
            <a
              href={socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-primary"
            >
              instagram
            </a>
            <a
              href={socials.github}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-primary"
            >
              github
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-primary"
            >
              linkedin
            </a>
            <a
              href={`mailto:${socials.email}`}
              className="transition-colors hover:text-primary"
            >
              email
            </a>
            <a
              href={assetPath(socials.resumePath)}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-primary"
            >
              resume
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
