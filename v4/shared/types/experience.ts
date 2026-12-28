import { Metric } from './product'

export interface Experience {
  id: string
  company: string
  role: string
  type: 'full-time' | 'contract' | 'freelance' | 'internship'
  location: string
  remote: boolean

  startDate: string
  endDate?: string // undefined means current

  description: string
  achievements: string[]
  impact: Metric[]

  techStack: string[]
  skills: string[]

  companyLogo?: string
  companyUrl?: string
}
