import Image from "next/image"
import Link from "next/link"
import { socials } from "@/lib/portfolio-data"
import { assetPath } from "@/lib/utils"

export default function Home() {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col justify-between px-6 py-10 sm:py-16">
      <header className="flex items-center justify-between font-mono text-xs text-muted-foreground/80">
        <span className="inline-flex items-center gap-2 text-foreground/90">
          <span className="h-1.5 w-1.5 rounded-full bg-primary/85" aria-hidden="true" />
          hammad anjum
        </span>
        <span>sydney, au</span>
      </header>

      <main className="my-auto py-14 sm:py-20">
        <div className="mb-8">
          <div className="relative h-32 w-28 overflow-hidden rounded-xl border border-border/90 bg-card ring-1 ring-primary/10 sm:h-36 sm:w-32">
            <Image
              src={assetPath("/hammad.jpg")}
              alt="Hammad Anjum"
              fill
              priority
              sizes="128px"
              className="object-cover object-[50%_58%]"
            />
          </div>
        </div>

        <div className="space-y-5 font-serif text-[1.45rem] font-normal leading-[1.58] tracking-[-0.01em] text-foreground/95 sm:text-[1.75rem]">
          <p>
            Hi, Im Hammad :){" "}
            <span className="text-foreground/85">
              I am trying to be a jack of all trades{" "}
              <em className="italic text-muted-foreground">(and a master of all?)</em>.
            </span>
          </p>

          <p>
            I do my{" "}
            <Link href="/experiments" className="editorial-link">
              own experiments
            </Link>
            ,{" "}
            <Link href="/projects" className="editorial-link">
              my own projects
            </Link>
            ,{" "}
            <Link href="/learning" className="editorial-link">
              learning
            </Link>{" "}
            and sharing on{" "}
            <a
              href={socials.x}
              target="_blank"
              rel="noreferrer"
              className="editorial-link"
            >
              X
            </a>{" "}
            and{" "}
            <a
              href={socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="editorial-link"
            >
              instagram
            </a>{" "}
            and{" "}
            <Link href="/events" className="editorial-link">
              running tons of events and things
            </Link>
            !
          </p>

          <p>
            my previous work is{" "}
            <Link href="/work" className="editorial-link">
              here
            </Link>
            .
          </p>
        </div>
      </main>

      <footer className="border-t border-border/60 pt-5 font-mono text-xs text-muted-foreground/75">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Notebook index" className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/experiments" className="transition-colors hover:text-primary">
              experiments
            </Link>
            <Link href="/projects" className="transition-colors hover:text-primary">
              projects
            </Link>
            <Link href="/learning" className="transition-colors hover:text-primary">
              learning
            </Link>
            <Link href="/events" className="transition-colors hover:text-primary">
              events
            </Link>
            <Link href="/work" className="transition-colors hover:text-primary">
              work
            </Link>
          </nav>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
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
