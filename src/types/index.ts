import type { Dictionary } from '@/i18n/es'

export type ProjectId = keyof Dictionary['projects']['items']
export type ExperienceId = keyof Dictionary['experience']['items']
export type StackGroupId = keyof Dictionary['about']['stack']

export interface Project {
  id: ProjectId
  title: string
  stack: string[]
  /** Screenshot or cover, imported from src/assets/projects. */
  image: string
  /** Where the row links to: the live site, the package page or the repo. Absent for private work. */
  href?: string
}

export interface Experience {
  id: ExperienceId
  company: string
  remote?: boolean
  stack: string[]
}

export interface StackGroup {
  id: StackGroupId
  items: string[]
}

export interface SocialLink {
  label: string
  href: string
}
