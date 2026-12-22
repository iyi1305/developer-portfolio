import type { LucideIcon } from 'lucide-react'

export type SkillColour =
  | 'lavender'
  | 'lime'
  | 'coral'
  | 'yellow'
  | 'blue'

export interface SkillCategory {
  id: string
  title: string
  heading: string
  description: string
  icon: LucideIcon
  colour: SkillColour
  skills: string[]
}
