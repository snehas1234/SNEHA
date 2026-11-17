import type { IconType } from 'react-icons'
import type { LucideIcon } from 'lucide-react'

export type AppIcon = IconType | LucideIcon

export interface NavLink {
  label: string
  href: string
  sectionId: string
}

export interface SocialLink {
  label: string
  href?: string
  icon: AppIcon
}

export interface PersonalDetails {
  name: string
  firstName: string
  role: string
  roles: string[]
  location: string
  education: string
  specialization: string
  email: string
  linkedin: string
  github: string
  instagram: string
  resumeUrl: string
}

export interface EducationEntry {
  id: string
  degree: string
  institution: string
  period: string
  score: string
}

export interface ExperienceEntry {
  id: string
  role: string
  company: string
  period: string
  location?: string
  responsibilities: string[]
}

export interface Skill {
  name: string
  icon: AppIcon
}

export interface OrbitSkill {
  id: string
  name: string
  logo: string
  description: string
}

export interface SkillCategory {
  id: string
  title: string
  caption: string
  skills: Skill[]
  wide?: boolean
}

export type ProjectVisual = 'sensor' | 'vision' | 'books' | 'care'

export interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  visual: ProjectVisual
  githubUrl?: string
  liveUrl?: string
}

export interface FormValues {
  name: string
  email: string
  subject: string
  message: string
}

export type FormField = keyof FormValues
export type FormErrors = Partial<Record<FormField, string>>
export type FormStatus = 'idle' | 'submitting' | 'success' | 'error'
