import type { LucideIcon } from 'lucide-react'

export type ProjectColour =
  | 'lime'
  | 'blue'
  | 'coral'
  | 'lavender'
  | 'yellow'

export type ProjectStatus =
  | 'Completed'
  | 'In Development'
  | 'Planned'

export interface Project {
  id: string
  title: string
  category: string
  description: string
  technologies: string[]
  colour: ProjectColour
  icon: LucideIcon
  year: string
  projectType: 'Individual' | 'Team'
  status: ProjectStatus
  githubUrl?: string
  liveUrl?: string
}

export interface ProjectDetails {
    problem: string
    approach: string
    architecture: string[]
    contributions: string[]
    roadmap: string[]
  }
