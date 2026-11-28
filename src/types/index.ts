export interface Project {
  title: string
  summary: string
  stack: string[]
  /** Screenshot or cover, imported from src/assets/projects. */
  image: string
  /** Where the row links to: the live site, the package page or the repo. Absent for private work. */
  href?: string
}

export interface StackGroup {
  label: string
  items: string[]
}

export interface SocialLink {
  label: string
  href: string
}

export interface Experience {
  role: string
  company: string
  period: string
  summary: string
  stack: string[]
}
