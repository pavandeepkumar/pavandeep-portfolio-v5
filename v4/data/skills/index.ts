import { SkillCategory } from '@/v4/shared/types/skill'

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    name: 'Frontend Engineering',
    description: 'Building high-performance, accessible, and interactive user interfaces.',
    skills: [
      {
        name: 'Next.js',
        level: 'expert',
        yearsOfExperience: 3,
        description: 'App Router, SSR/ISR, Performance Optimization',
      },
      {
        name: 'React.js',
        level: 'expert',
        yearsOfExperience: 3,
        description: 'Hooks, Context API, Redux Toolkit',
      },
      {
        name: 'TypeScript',
        level: 'advanced',
        yearsOfExperience: 3,
        description: 'Strong typing for resilient codebases',
      },
      {
        name: 'TanStack Query',
        level: 'advanced',
        yearsOfExperience: 2,
        description: 'Efficient server state management',
      },
      {
        name: 'Tailwind CSS',
        level: 'expert',
        yearsOfExperience: 3,
        description: 'Modern, utility-first styling',
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend & Systems',
    description: 'Architecting scalable server-side systems and real-time APIs.',
    skills: [
      {
        name: 'Node.js',
        level: 'advanced',
        yearsOfExperience: 3,
        description: 'Event-driven architecture and performance',
      },
      {
        name: 'Nest.js',
        level: 'advanced',
        yearsOfExperience: 1,
        description: 'Modular, enterprise-grade backend development',
      },
      {
        name: 'GraphQL',
        level: 'intermediate',
        yearsOfExperience: 1,
        description: 'Flexible and typed API design',
      },
      {
        name: 'Socket.io',
        level: 'advanced',
        yearsOfExperience: 2,
        description: 'Real-time communication and messaging',
      },
      {
        name: 'Go / Java',
        level: 'intermediate',
        yearsOfExperience: 1,
        description: 'Strong foundation in DSA and system logic',
      },
    ],
  },
  {
    id: 'database-devops',
    name: 'Cloud & Infrastructure',
    description: 'Managing data persistence and automating deployment pipelines.',
    skills: [
      {
        name: 'MongoDB / PostgreSQL',
        level: 'advanced',
        yearsOfExperience: 3,
        description: 'Database design and query optimization',
      },
      {
        name: 'AWS',
        level: 'intermediate',
        yearsOfExperience: 1,
        description: 'Cloud infrastructure and serverless',
      },
      {
        name: 'Docker',
        level: 'intermediate',
        yearsOfExperience: 1,
        description: 'Containerization for consistent environments',
      },
      {
        name: 'Vercel / Firebase',
        level: 'advanced',
        yearsOfExperience: 3,
        description: 'Modern hosting and real-time backends',
      },
      {
        name: 'Git / GitHub Actions',
        level: 'advanced',
        yearsOfExperience: 3,
        description: 'CI/CD and version control',
      },
    ],
  },
]
