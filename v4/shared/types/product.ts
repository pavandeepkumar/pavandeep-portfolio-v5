export interface Product {
  id: string
  slug: string
  name: string
  tagline: string
  description: string

  // Problem & Solution
  problem: string
  solution: string

  // Technical Details
  architecture: string[]
  techStack: TechStack[]
  highlights: string[]

  // Metrics & Impact
  metrics?: Metric[]
  impact?: string

  // Links
  links: {
    live?: string
    github?: string
    demo?: string
    case_study?: string
  }

  // Metadata
  category: ProductCategory
  status: ProductStatus
  featured: boolean
  year: number
  duration?: string

  // Media
  thumbnail: string
  images?: string[]
  video?: string
}

export interface TechStack {
  name: string
  category: 'frontend' | 'backend' | 'database' | 'infrastructure' | 'tools' | 'other'
  icon?: string
}

export interface Metric {
  label: string
  value: string
  description?: string
}

export type ProductCategory =
  'saas' | 'enterprise' | 'experiment' | 'open-source' | 'internal-tool' | 'client-work'

export type ProductStatus = 'live' | 'in-development' | 'archived' | 'concept'
