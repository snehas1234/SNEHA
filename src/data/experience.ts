import type { ExperienceEntry } from '../types'

/**
 * Add new roles to this array. Only published entries (with a company and
 * period) are rendered, so the unfinished full-stack entry stays hidden until
 * you are ready to share the details.
 */
export const experience: ExperienceEntry[] = [
  {
    id: 'ipsr-ai',
    role: 'Artificial Intelligence Intern',
    company: 'IPSR Solutions Ltd.',
    period: 'June 2025',
    responsibilities: [
      'Data analysis using Generative AI and Power BI.',
      'Case study on Machine Learning concepts and applications.',
      'Developed a Retrieval-Augmented Generation chatbot with LLM integration using Django.',
    ],
  },
  {
    id: 'full-stack',
    role: 'Full Stack Developer Intern',
    company: '', // TODO: add the company name
    period: '', // TODO: add the internship dates, e.g. "2026 — Present"
    responsibilities: [
      // TODO: add your responsibilities here.
    ],
  },
]

export const publishedExperience = experience.filter(
  (entry) => entry.company.trim() !== '' && entry.period.trim() !== '',
)
