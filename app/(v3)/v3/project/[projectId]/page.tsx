import ProjectDetail from '@/v3/pages/ProjectDetail'
import { projects } from '@/v3/projects'

export const dynamicParams = false
export function generateStaticParams() {
  return Object.keys(projects).map((projectId) => ({ projectId }))
}

export default function Page() {
  return <ProjectDetail />
}
