import data from './projects.json'
import { stories } from './stories.mjs'

export const projects = Object.entries(stories).map(([id, story], index) => ({
  ...data.find((p) => p.id === id),
  ...story,
  index,
  path: `/projects/${id}/`,
}))
export const origin = 'https://pavandeep.in'
export const name = 'Pavandeep Kumar'
export const email = 'pavandeepkumarmlk@gmail.com'
export const resume = 'https://drive.google.com/file/d/1HFs8q56v4iO6ya9bCt45zmfgLf0ajRUH/view?usp=sharing'
export const profiles = {
  LinkedIn: 'https://in.linkedin.com/in/pavandeepkumar',
  GitHub: 'https://github.com/pavandeepkumar',
  YouTube: 'https://www.youtube.com/@easy-explain-tech',
  Instagram: 'https://www.instagram.com/easy.explain.tech',
}
export const cloudCity = 'https://aws-saa-visual.vercel.app/'
export const craft = 'https://systemcraft.pavandeep.in/'
export const date = new Date()
export const years = Math.floor(((date.getFullYear() - 2023) * 12 + date.getMonth() - 3) / 12)
export const bio = `Full stack engineer in Ahmedabad, India. I build web applications, distributed systems and AI tools with React, Node.js and PostgreSQL.`
export const person = {
  '@type': 'Person',
  '@id': origin + '/#person',
  name,
  url: origin + '/',
  jobTitle: 'Forward Deployed Engineer',
  description: bio,
  sameAs: Object.values(profiles),
  knowsAbout: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'System design', 'AI tool calling'],
}

export const roles = [
  [
    'Nov 2026 – Present',
    'Forward Deployed Engineer',
    'I work with customers to understand their workflows, build integrations around their needs and roll out the software in production.',
  ],
  [
    '2026',
    'Software Engineer',
    'I built distributed services with NestJS and gRPC and connected AI assistants to booking and inventory systems.',
    'travel-buddy',
    'Travel Buddy',
  ],
  [
    '2025',
    'Full Stack Developer',
    'I took on database design and API development alongside React interfaces, including payment integrations and real-time messaging.',
    'aunest',
    'Aunest',
  ],
  [
    '2023 – 2025',
    'React Developer',
    'I built operational dashboards and storefronts with React and TypeScript, including state management and API integration.',
    'netparts',
    'Netparts',
  ],
  [
    '2023',
    'React Intern',
    'I translated Figma designs into responsive interfaces and learned the team’s code review and release process.',
  ],
]
