"use client"

import type React from "react"
import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  GitBranch,
  Lock,
  LogOut,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react"
import type {
  CatalogEntry,
  CertificationItem,
  CommunityRole,
  EducationItem,
  EntryLink,
  EventHighlight,
  LearningRepo,
  PortfolioData,
  WorkItem,
} from "@/lib/portfolio-data"

type SectionTab =
  | "projects"
  | "experiments"
  | "events"
  | "communities"
  | "learning"
  | "certifications"
  | "work"
  | "education"

const TABS: { id: SectionTab; label: string }[] = [
  { id: "projects", label: "projects" },
  { id: "experiments", label: "experiments" },
  { id: "events", label: "events" },
  { id: "communities", label: "communities" },
  { id: "learning", label: "learning" },
  { id: "certifications", label: "certs" },
  { id: "work", label: "work" },
  { id: "education", label: "education" },
]

const AI_WORDS = [
  "delve",
  "delving",
  "leverage",
  "leveraging",
  "utilize",
  "utilizing",
  "streamline",
  "streamlining",
  "seamless",
  "seamlessly",
  "robust",
  "cutting-edge",
  "orchestrated",
  "pioneered",
  "unified",
  "arsenal",
  "landscape",
  "realm",
  "tapestry",
  "foster",
  "fostering",
  "empower",
  "empowering",
  "showcase",
  "showcasing",
  "underscore",
  "paradigm",
  "transformative",
  "pivotal",
  "harness",
]

function detectAiWords(text: string): string[] {
  const lower = text.toLowerCase()
  return AI_WORDS.filter((w) => new RegExp(`\\b${w.replace("-", "[- ]")}\\b`, "i").test(lower))
}

function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || `item-${Date.now()}`
  )
}

function splitCsv(raw: string): string[] {
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
}

function CopyHint({ text }: { text: string }) {
  const chars = text.trim().length
  const estLines = chars === 0 ? 0 : Math.ceil(chars / 82)
  const hits = useMemo(() => detectAiWords(text), [text])
  const tooLong = chars > 215 || estLines > 3

  return (
    <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
      <span className={tooLong ? "text-amber-300" : "text-muted-foreground/75"}>
        {chars} chars · ~{estLines} {estLines === 1 ? "line" : "lines"}
        {tooLong ? " (trim to keep <= 3 lines)" : ""}
      </span>
      {hits.length > 0 ? (
        <span className="text-amber-300">
          AI-speak spotted: {hits.join(", ")}
        </span>
      ) : null}
    </div>
  )
}

function LinksInput({
  links,
  onChange,
}: {
  links: EntryLink[]
  onChange: (next: EntryLink[]) => void
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-muted-foreground">links</span>
        <button
          type="button"
          onClick={() => onChange([...links, { label: "GitHub", href: "" }])}
          className="inline-flex items-center gap-1 font-mono text-xs text-primary hover:underline"
        >
          <Plus className="h-3 w-3" /> add link
        </button>
      </div>
      {links.map((link, idx) => (
        <div key={idx} className="grid grid-cols-[120px_1fr_auto] gap-2">
          <input
            type="text"
            placeholder="Label"
            value={link.label}
            onChange={(e) => {
              const copy = [...links]
              copy[idx] = { ...copy[idx], label: e.target.value }
              onChange(copy)
            }}
            className="rounded border border-border bg-background px-2.5 py-1.5 text-xs text-foreground focus:border-primary focus:outline-none"
          />
          <input
            type="url"
            placeholder="https://..."
            value={link.href}
            onChange={(e) => {
              const copy = [...links]
              copy[idx] = { ...copy[idx], href: e.target.value }
              onChange(copy)
            }}
            className="rounded border border-border bg-background px-2.5 py-1.5 text-xs text-foreground focus:border-primary focus:outline-none"
          />
          <button
            type="button"
            onClick={() => onChange(links.filter((_, i) => i !== idx))}
            className="rounded border border-border px-2 text-muted-foreground hover:border-destructive/60 hover:text-red-300"
            aria-label="Remove link"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  )
}

export default function AdminPage() {
  const [checking, setChecking] = useState(true)
  const [serverAvailable, setServerAvailable] = useState(true)
  const [authenticated, setAuthenticated] = useState(false)
  const [password, setPassword] = useState("")
  const [authError, setAuthError] = useState("")

  const [data, setData] = useState<PortfolioData | null>(null)
  const [activeTab, setActiveTab] = useState<SectionTab>("projects")
  const [statusNote, setStatusNote] = useState<string>("")
  const [saving, setSaving] = useState(false)
  const [publishing, setPublishing] = useState(false)

  const [formOpen, setFormOpen] = useState(false)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)

  // Generic draft fields reused across tabs
  const [title, setTitle] = useState("")
  const [subtitle, setSubtitle] = useState("")
  const [category, setCategory] = useState("personal")
  const [year, setYear] = useState("")
  const [badge, setBadge] = useState("")
  const [location, setLocation] = useState("")
  const [partners, setPartners] = useState("")
  const [description, setDescription] = useState("")
  const [bulletsText, setBulletsText] = useState("")
  const [tagsCsv, setTagsCsv] = useState("")
  const [singleHref, setSingleHref] = useState("")
  const [links, setLinks] = useState<EntryLink[]>([])

  useEffect(() => {
    let cancelled = false
    async function boot() {
      try {
        const res = await fetch("/api/admin/session", { cache: "no-store" })
        if (!res.ok) {
          if (!cancelled) setServerAvailable(false)
          return
        }
        const json = await res.json()
        if (cancelled) return
        setServerAvailable(Boolean(json.available))
        if (json.authenticated) {
          setAuthenticated(true)
          await loadPortfolioData()
        }
      } catch {
        if (!cancelled) setServerAvailable(false)
      } finally {
        if (!cancelled) setChecking(false)
      }
    }
    boot()
    return () => {
      cancelled = true
    }
  }, [])

  async function loadPortfolioData() {
    const res = await fetch("/api/admin/data", { cache: "no-store" })
    if (res.ok) {
      const json = (await res.json()) as PortfolioData
      setData(json)
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setAuthError("")
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      })
      const json = await res.json()
      if (!res.ok) {
        setAuthError(json.error || "Login failed.")
        return
      }
      setPassword("")
      setAuthenticated(true)
      await loadPortfolioData()
    } catch {
      setAuthError("Could not reach local admin server.")
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" })
    setAuthenticated(false)
    setData(null)
  }

  async function persistData(nextData: PortfolioData, note = "Saved to data/portfolio.json") {
    setSaving(true)
    setStatusNote("saving...")
    try {
      const res = await fetch("/api/admin/data", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextData),
      })
      const json = await res.json()
      if (!res.ok) {
        setStatusNote(`error: ${json.error || "save failed"}`)
        return false
      }
      setData(nextData)
      setStatusNote(note)
      return true
    } catch {
      setStatusNote("error: could not reach local server")
      return false
    } finally {
      setSaving(false)
    }
  }

  async function handlePublish() {
    setPublishing(true)
    setStatusNote("pushing to github...")
    try {
      const res = await fetch("/api/admin/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: "Update portfolio entries via admin" }),
      })
      const json = await res.json()
      if (!res.ok) {
        setStatusNote(`push failed: ${json.error || "unknown error"}`)
        return
      }
      setStatusNote(json.message || "pushed to github")
    } catch {
      setStatusNote("push failed: server unreachable")
    } finally {
      setPublishing(false)
    }
  }

  function resetDraft(tab: SectionTab = activeTab) {
    setEditingIndex(null)
    setTitle("")
    setSubtitle("")
    setCategory(tab === "experiments" ? "research" : "personal")
    setYear("")
    setBadge("")
    setLocation("Sydney, Australia")
    setPartners("")
    setDescription("")
    setBulletsText("")
    setTagsCsv("")
    setSingleHref("")
    setLinks([])
  }

  function openNewForm() {
    resetDraft(activeTab)
    setFormOpen(true)
  }

  function openEditForm(index: number) {
    if (!data) return
    resetDraft(activeTab)
    setEditingIndex(index)

    if (activeTab === "projects" || activeTab === "experiments") {
      const item = data[activeTab][index]
      setTitle(item.title)
      setSubtitle(item.subtitle)
      setCategory(item.category)
      setYear(item.year)
      setBadge(item.badge || "")
      setDescription(item.description)
      setTagsCsv(item.tech.join(", "))
      setLinks(item.links || [])
    } else if (activeTab === "learning") {
      const item = data.learningRepos[index]
      setTitle(item.title)
      setYear(item.period)
      setDescription(item.description)
      setTagsCsv(item.topics.join(", "))
      setLinks(item.links || [])
    } else if (activeTab === "certifications") {
      const item = data.certifications[index]
      setTitle(item.title)
      setSubtitle(item.issuer)
      setYear(item.date)
      setSingleHref(item.href)
    } else if (activeTab === "events") {
      const item = data.eventHighlights[index]
      setTitle(item.title)
      setSubtitle(item.role)
      setYear(item.date)
      setLocation(item.location)
      setPartners(item.partners)
      setDescription(item.description)
      setLinks(item.links || [])
    } else if (activeTab === "communities") {
      const item = data.communityRoles[index]
      setTitle(item.role)
      setSubtitle(item.org)
      setYear(item.period)
      setLocation(item.location)
      setDescription(item.description)
    } else if (activeTab === "work") {
      const item = data.workExperience[index]
      setTitle(item.role)
      setSubtitle(item.company)
      setLocation(item.mode)
      setYear(item.period)
      setBulletsText(item.bullets.join("\n"))
      setTagsCsv(item.stack.join(", "))
    } else if (activeTab === "education") {
      const item = data.education[index]
      setTitle(item.degree)
      setSubtitle(item.school)
      setLocation(item.location)
      setYear(item.period)
    }

    setFormOpen(true)
  }

  async function handleSaveEntry(e: React.FormEvent) {
    e.preventDefault()
    if (!data) return

    const cleanLinks = links.filter((l) => l.label.trim() && l.href.trim())
    const next: PortfolioData = structuredClone(data)

    function upsert<T>(arr: T[], item: T) {
      if (editingIndex !== null && editingIndex >= 0 && editingIndex < arr.length) {
        arr[editingIndex] = item
      } else {
        arr.unshift(item)
      }
    }

    if (activeTab === "projects" || activeTab === "experiments") {
      const catLabel =
        activeTab === "projects"
          ? category === "hackathon"
            ? "Hackathon Stuff"
            : "Personal Project"
          : category === "research"
            ? "Research Thingy"
            : "AI / ML Experiment"

      const existingId =
        editingIndex !== null ? next[activeTab][editingIndex]?.id : undefined

      const item: CatalogEntry = {
        id: existingId || slugify(title),
        title: title.trim(),
        subtitle: subtitle.trim(),
        category,
        categoryLabel: catLabel,
        year: year.trim(),
        ...(badge.trim() ? { badge: badge.trim() } : {}),
        description: description.trim(),
        tech: splitCsv(tagsCsv),
        links: cleanLinks,
      }
      upsert(next[activeTab], item)
    } else if (activeTab === "learning") {
      const existingId =
        editingIndex !== null ? next.learningRepos[editingIndex]?.id : undefined
      const item: LearningRepo = {
        id: existingId || slugify(title),
        title: title.trim(),
        period: year.trim(),
        description: description.trim(),
        topics: splitCsv(tagsCsv),
        links: cleanLinks,
      }
      upsert(next.learningRepos, item)
    } else if (activeTab === "certifications") {
      const existingId =
        editingIndex !== null ? next.certifications[editingIndex]?.id : undefined
      const item: CertificationItem = {
        id: existingId || slugify(title),
        title: title.trim(),
        issuer: subtitle.trim(),
        date: year.trim(),
        href: singleHref.trim(),
      }
      upsert(next.certifications, item)
    } else if (activeTab === "events") {
      const existingId =
        editingIndex !== null ? next.eventHighlights[editingIndex]?.id : undefined
      const item: EventHighlight = {
        id: existingId || slugify(title),
        title: title.trim(),
        role: subtitle.trim(),
        date: year.trim(),
        location: location.trim(),
        partners: partners.trim(),
        description: description.trim(),
        links: cleanLinks,
      }
      upsert(next.eventHighlights, item)
    } else if (activeTab === "communities") {
      const existingId =
        editingIndex !== null ? next.communityRoles[editingIndex]?.id : undefined
      const item: CommunityRole = {
        id: existingId || slugify(`${title}-${subtitle}`),
        role: title.trim(),
        org: subtitle.trim(),
        period: year.trim(),
        location: location.trim(),
        description: description.trim(),
      }
      upsert(next.communityRoles, item)
    } else if (activeTab === "work") {
      const existingId =
        editingIndex !== null ? next.workExperience[editingIndex]?.id : undefined
      const item: WorkItem = {
        id: existingId || slugify(`${title}-${subtitle}`),
        role: title.trim(),
        company: subtitle.trim(),
        mode: location.trim(),
        period: year.trim(),
        bullets: bulletsText
          .split(/\r?\n/)
          .map((b) => b.trim())
          .filter(Boolean),
        stack: splitCsv(tagsCsv),
      }
      upsert(next.workExperience, item)
    } else if (activeTab === "education") {
      const existingId =
        editingIndex !== null ? next.education[editingIndex]?.id : undefined
      const item: EducationItem = {
        id: existingId || slugify(`${title}-${subtitle}`),
        degree: title.trim(),
        school: subtitle.trim(),
        location: location.trim(),
        period: year.trim(),
      }
      upsert(next.education, item)
    }

    const ok = await persistData(
      next,
      editingIndex !== null ? "Updated entry" : "Added new entry"
    )
    if (ok) {
      setFormOpen(false)
      resetDraft(activeTab)
    }
  }

  function getActiveList(source: PortfolioData): unknown[] {
    switch (activeTab) {
      case "projects":
        return source.projects
      case "experiments":
        return source.experiments
      case "learning":
        return source.learningRepos
      case "certifications":
        return source.certifications
      case "events":
        return source.eventHighlights
      case "communities":
        return source.communityRoles
      case "work":
        return source.workExperience
      case "education":
        return source.education
    }
  }

  async function moveEntry(index: number, delta: -1 | 1) {
    if (!data) return
    const next: PortfolioData = structuredClone(data)
    const list = getActiveList(next)
    const target = index + delta
    if (target < 0 || target >= list.length) return
    const [moved] = list.splice(index, 1)
    list.splice(target, 0, moved)
    await persistData(next, "Reordered list")
  }

  async function deleteEntry(index: number) {
    if (!data) return
    if (!window.confirm("Delete this entry?")) return
    const next: PortfolioData = structuredClone(data)
    const list = getActiveList(next)
    list.splice(index, 1)
    await persistData(next, "Deleted entry")
  }

  if (checking) {
    return (
      <div className="mx-auto flex min-h-dvh max-w-2xl items-center justify-center px-6 font-mono text-xs text-muted-foreground">
        checking admin session...
      </div>
    )
  }

  if (!serverAvailable) {
    return (
      <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-6 py-16">
        <h1 className="font-serif text-2xl text-foreground">Local admin panel</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Admin edits write straight to <code className="font-mono text-primary">data/portfolio.json</code> on
          your machine. Run <code className="font-mono text-foreground">npm run dev</code> locally and open{" "}
          <code className="font-mono text-foreground">http://localhost:3000/admin</code>.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs text-primary hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> back home
        </Link>
      </div>
    )
  }

  if (!authenticated) {
    return (
      <div className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-6 py-16">
        <div className="mb-6 flex items-center justify-between font-mono text-xs text-muted-foreground">
          <Link href="/" className="inline-flex items-center gap-1.5 hover:text-primary">
            <ArrowLeft className="h-3.5 w-3.5" /> hammad
          </Link>
          <span>/admin</span>
        </div>

        <div className="rounded-xl border border-border bg-card/70 p-6">
          <div className="mb-4 flex items-center gap-2">
            <Lock className="h-4 w-4 text-primary" />
            <h1 className="font-serif text-xl text-foreground">Admin login</h1>
          </div>

          <p className="mb-5 text-xs leading-relaxed text-muted-foreground">
            Enter <code className="font-mono text-foreground">ADMIN_PASSWORD</code> from your local{" "}
            <code className="font-mono text-foreground">.env</code> file.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              autoFocus
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
            />
            {authError ? (
              <p className="font-mono text-xs text-red-300">{authError}</p>
            ) : null}
            <button
              type="submit"
              className="w-full rounded-md border border-primary/50 bg-primary/15 px-3 py-2 font-mono text-xs text-primary transition-colors hover:bg-primary/25"
            >
              unlock admin
            </button>
          </form>
        </div>
      </div>
    )
  }

  const activeItems = data ? getActiveList(data) : []

  return (
    <div className="mx-auto min-h-dvh w-full max-w-3xl px-6 py-10 sm:py-14">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-5">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> view site
          </Link>
          <span className="font-serif text-xl text-foreground">Portfolio admin</span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
          {statusNote ? (
            <span className="inline-flex items-center gap-1 text-muted-foreground">
              <Check className="h-3 w-3 text-primary" />
              {statusNote}
            </span>
          ) : null}

          <button
            type="button"
            disabled={publishing || saving}
            onClick={handlePublish}
            className="inline-flex items-center gap-1.5 rounded-full border border-primary/45 bg-primary/10 px-3 py-1 text-primary transition-colors hover:bg-primary/20 disabled:opacity-50"
          >
            <GitBranch className="h-3.5 w-3.5" />
            {publishing ? "pushing..." : "push to github"}
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-muted-foreground transition-colors hover:text-foreground"
          >
            <LogOut className="h-3 w-3" />
            out
          </button>
        </div>
      </header>

      <nav
        aria-label="Admin sections"
        className="mt-6 flex flex-wrap items-center gap-2 font-mono text-xs"
      >
        {TABS.map((t) => {
          const isCurrent = t.id === activeTab
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setActiveTab(t.id)
                setFormOpen(false)
                resetDraft(t.id)
              }}
              className={`rounded-full border px-3 py-1 transition-colors ${
                isCurrent
                  ? "border-primary/50 bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          )
        })}
      </nav>

      <div className="mt-8 flex items-center justify-between">
        <p className="font-mono text-xs uppercase tracking-widest text-primary/90">
          {activeTab} ({activeItems.length})
        </p>

        {!formOpen ? (
          <button
            type="button"
            onClick={openNewForm}
            className="inline-flex items-center gap-1.5 rounded-md border border-primary/45 bg-primary/10 px-3 py-1.5 font-mono text-xs text-primary transition-colors hover:bg-primary/20"
          >
            <Plus className="h-3.5 w-3.5" /> add new
          </button>
        ) : null}
      </div>

      {formOpen ? (
        <form
          onSubmit={handleSaveEntry}
          className="mt-5 space-y-4 rounded-xl border border-primary/30 bg-card/70 p-5"
        >
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <h2 className="font-serif text-lg text-foreground">
              {editingIndex !== null ? `Edit ${activeTab} item` : `New ${activeTab} item`}
            </h2>
            <button
              type="button"
              onClick={() => {
                setFormOpen(false)
                resetDraft(activeTab)
              }}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-mono text-xs text-muted-foreground">
                {activeTab === "communities" || activeTab === "work"
                  ? "role *"
                  : activeTab === "education"
                    ? "degree *"
                    : "title *"}
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded border border-border bg-background px-3 py-1.5 text-sm text-foreground focus:border-primary focus:outline-none"
              />
            </div>

            {activeTab !== "learning" ? (
              <div>
                <label className="mb-1 block font-mono text-xs text-muted-foreground">
                  {activeTab === "certifications"
                    ? "issuer *"
                    : activeTab === "events"
                      ? "your role *"
                      : activeTab === "communities"
                        ? "organization *"
                        : activeTab === "work"
                          ? "company *"
                          : activeTab === "education"
                            ? "school *"
                            : "one-line subtitle *"}
                </label>
                <input
                  type="text"
                  required
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="w-full rounded border border-border bg-background px-3 py-1.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
            ) : null}

            <div>
              <label className="mb-1 block font-mono text-xs text-muted-foreground">
                date / period *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Dec 2026"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full rounded border border-border bg-background px-3 py-1.5 text-sm text-foreground focus:border-primary focus:outline-none"
              />
            </div>

            {activeTab === "projects" || activeTab === "experiments" ? (
              <div>
                <label className="mb-1 block font-mono text-xs text-muted-foreground">
                  category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded border border-border bg-background px-3 py-1.5 text-sm text-foreground focus:border-primary focus:outline-none"
                >
                  {activeTab === "projects" ? (
                    <>
                      <option value="personal">Personal Project</option>
                      <option value="hackathon">Hackathon Stuff</option>
                    </>
                  ) : (
                    <>
                      <option value="research">Research Thingy</option>
                      <option value="ml-experiment">AI / ML Experiment</option>
                    </>
                  )}
                </select>
              </div>
            ) : null}

            {activeTab === "projects" || activeTab === "experiments" ? (
              <div>
                <label className="mb-1 block font-mono text-xs text-muted-foreground">
                  optional badge (e.g. hackathon name)
                </label>
                <input
                  type="text"
                  value={badge}
                  onChange={(e) => setBadge(e.target.value)}
                  className="w-full rounded border border-border bg-background px-3 py-1.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
            ) : null}

            {activeTab === "events" ||
            activeTab === "communities" ||
            activeTab === "work" ||
            activeTab === "education" ? (
              <div>
                <label className="mb-1 block font-mono text-xs text-muted-foreground">
                  location / mode *
                </label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full rounded border border-border bg-background px-3 py-1.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
            ) : null}

            {activeTab === "events" ? (
              <div className="sm:col-span-2">
                <label className="mb-1 block font-mono text-xs text-muted-foreground">
                  sponsors / partners
                </label>
                <input
                  type="text"
                  value={partners}
                  onChange={(e) => setPartners(e.target.value)}
                  className="w-full rounded border border-border bg-background px-3 py-1.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
            ) : null}

            {activeTab === "certifications" ? (
              <div className="sm:col-span-2">
                <label className="mb-1 block font-mono text-xs text-muted-foreground">
                  certificate url *
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://..."
                  value={singleHref}
                  onChange={(e) => setSingleHref(e.target.value)}
                  className="w-full rounded border border-border bg-background px-3 py-1.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
            ) : null}
          </div>

          {activeTab !== "certifications" &&
          activeTab !== "work" &&
          activeTab !== "education" ? (
            <div>
              <label className="mb-1 block font-mono text-xs text-muted-foreground">
                short description * (max 3 lines, plain words)
              </label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded border border-border bg-background px-3 py-2 text-sm leading-relaxed text-foreground focus:border-primary focus:outline-none"
              />
              <CopyHint text={description} />
            </div>
          ) : null}

          {activeTab === "work" ? (
            <div>
              <label className="mb-1 block font-mono text-xs text-muted-foreground">
                bullets * (one per line, keep each short & plain)
              </label>
              <textarea
                rows={4}
                required
                value={bulletsText}
                onChange={(e) => setBulletsText(e.target.value)}
                className="w-full rounded border border-border bg-background px-3 py-2 text-sm leading-relaxed text-foreground focus:border-primary focus:outline-none"
              />
              <CopyHint text={bulletsText} />
            </div>
          ) : null}

          {activeTab === "projects" ||
          activeTab === "experiments" ||
          activeTab === "learning" ||
          activeTab === "work" ? (
            <div>
              <label className="mb-1 block font-mono text-xs text-muted-foreground">
                tags / tech (comma-separated)
              </label>
              <input
                type="text"
                placeholder="Swift, MLX, Python"
                value={tagsCsv}
                onChange={(e) => setTagsCsv(e.target.value)}
                className="w-full rounded border border-border bg-background px-3 py-1.5 text-sm text-foreground focus:border-primary focus:outline-none"
              />
            </div>
          ) : null}

          {activeTab === "projects" ||
          activeTab === "experiments" ||
          activeTab === "learning" ||
          activeTab === "events" ? (
            <LinksInput links={links} onChange={setLinks} />
          ) : null}

          <div className="flex items-center justify-end gap-3 pt-2 font-mono text-xs">
            <button
              type="button"
              onClick={() => {
                setFormOpen(false)
                resetDraft(activeTab)
              }}
              className="rounded border border-border px-3 py-1.5 text-muted-foreground hover:text-foreground"
            >
              cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded border border-primary/50 bg-primary/15 px-4 py-1.5 text-primary hover:bg-primary/25 disabled:opacity-50"
            >
              {saving ? "saving..." : editingIndex !== null ? "save changes" : "add entry"}
            </button>
          </div>
        </form>
      ) : null}

      <ul className="mt-6 divide-y divide-border/60">
        {activeItems.map((raw, idx) => {
          const item = raw as Record<string, unknown>
          const heading = String(item.title || item.role || item.degree || "")
          const sub = String(item.subtitle || item.org || item.company || item.issuer || item.school || "")
          const when = String(item.year || item.period || item.date || "")
          const desc = String(
            item.description ||
              (Array.isArray(item.bullets) ? (item.bullets as string[])[0] : "") ||
              ""
          )
          const tagPill = String(item.categoryLabel || "")

          return (
            <li key={String(item.id || idx)} className="flex items-start justify-between gap-4 py-4">
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-baseline gap-2">
                  <h3 className="font-serif text-lg text-foreground">{heading}</h3>
                  {sub ? <span className="text-xs text-muted-foreground">· {sub}</span> : null}
                  {tagPill ? (
                    <span className="rounded border border-primary/25 bg-primary/[0.07] px-1.5 py-0.5 font-mono text-[10px] text-primary">
                      {tagPill}
                    </span>
                  ) : null}
                </div>
                {when ? <p className="font-mono text-[11px] text-muted-foreground/70">{when}</p> : null}
                {desc ? <p className="text-xs leading-relaxed text-muted-foreground">{desc}</p> : null}
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  disabled={idx === 0 || saving}
                  onClick={() => moveEntry(idx, -1)}
                  aria-label="Move up"
                  className="rounded border border-border p-1.5 text-muted-foreground hover:text-foreground disabled:opacity-30"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === activeItems.length - 1 || saving}
                  onClick={() => moveEntry(idx, 1)}
                  aria-label="Move down"
                  className="rounded border border-border p-1.5 text-muted-foreground hover:text-foreground disabled:opacity-30"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => openEditForm(idx)}
                  aria-label="Edit"
                  className="rounded border border-border p-1.5 text-muted-foreground hover:border-primary/50 hover:text-primary"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => deleteEntry(idx)}
                  aria-label="Delete"
                  className="rounded border border-border p-1.5 text-muted-foreground hover:border-destructive/60 hover:text-red-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
