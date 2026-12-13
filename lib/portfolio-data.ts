import rawData from "@/data/portfolio.json"

export type EntryLink = {
  label: string
  href: string
}

export type CatalogEntry = {
  id: string
  title: string
  subtitle: string
  category: string
  categoryLabel: string
  year: string
  description: string
  tech: string[]
  links: EntryLink[]
  badge?: string
}

export type LearningRepo = {
  id: string
  title: string
  period: string
  description: string
  topics: string[]
  links: EntryLink[]
}

export type CertificationItem = {
  id: string
  title: string
  issuer: string
  date: string
  href: string
}

export type CommunityRole = {
  id: string
  role: string
  org: string
  period: string
  location: string
  description: string
}

export type EventHighlight = {
  id: string
  title: string
  role: string
  date: string
  location: string
  partners: string
  description: string
  links: EntryLink[]
}

export type WorkItem = {
  id: string
  role: string
  company: string
  mode: string
  period: string
  bullets: string[]
  stack: string[]
}

export type EducationItem = {
  id: string
  degree: string
  school: string
  location: string
  period: string
  note?: string
}

export type ToolboxGroup = {
  label: string
  items: string[]
}

export type PortfolioData = {
  socials: {
    x: string
    xHandle: string
    instagram: string
    instagramHandle: string
    github: string
    linkedin: string
    datacamp: string
    email: string
    location: string
    resumePath: string
  }
  experiments: CatalogEntry[]
  projects: CatalogEntry[]
  learningRepos: LearningRepo[]
  certifications: CertificationItem[]
  communityRoles: CommunityRole[]
  eventHighlights: EventHighlight[]
  workExperience: WorkItem[]
  education: EducationItem[]
  toolbox: ToolboxGroup[]
}

const data = rawData as PortfolioData

export const socials = data.socials
export const experiments = data.experiments
export const projects = data.projects
export const learningRepos = data.learningRepos
export const certifications = data.certifications
export const communityRoles = data.communityRoles
export const eventHighlights = data.eventHighlights
export const workExperience = data.workExperience
export const education = data.education
export const toolbox = data.toolbox
export default data
