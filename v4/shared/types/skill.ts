export interface SkillCategory {
  id: string
  name: string
  description: string
  skills: Skill[]
}

export interface Skill {
  name: string
  level: 'expert' | 'advanced' | 'intermediate' | 'learning'
  yearsOfExperience?: number
  icon?: string
  description?: string
}

export type SkillCategoryType =
  'frontend' | 'backend' | 'database' | 'devops' | 'cloud' | 'tools' | 'soft-skills' | 'design'
