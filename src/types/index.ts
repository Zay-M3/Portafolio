export interface Project {
  title: string
  summary: string
  stack: string[]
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
