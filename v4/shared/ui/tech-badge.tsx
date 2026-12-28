import { Badge } from '@/v4/components/ui/badge'
import { TechStack } from '@/v4/shared/types'

interface TechBadgeProps {
  tech: TechStack
  variant?: 'default' | 'outline'
}

export function TechBadge({ tech, variant = 'outline' }: TechBadgeProps) {
  const categoryColors = {
    frontend: 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20',
    backend: 'bg-green-500/10 text-green-700 dark:text-green-300 border-green-500/20',
    database: 'bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/20',
    infrastructure: 'bg-orange-500/10 text-orange-700 dark:text-orange-300 border-orange-500/20',
    tools: 'bg-gray-500/10 text-gray-700 dark:text-gray-300 border-gray-500/20',
    other: 'bg-pink-500/10 text-pink-700 dark:text-pink-300 border-pink-500/20',
  }

  return (
    <Badge variant={variant} className={variant === 'outline' ? categoryColors[tech.category] : ''}>
      {tech.icon && <span className="mr-1">{tech.icon}</span>}
      {tech.name}
    </Badge>
  )
}

interface TechStackListProps {
  techStack: TechStack[]
  limit?: number
}

export function TechStackList({ techStack, limit }: TechStackListProps) {
  const displayedStack = limit ? techStack.slice(0, limit) : techStack
  const remaining = limit && techStack.length > limit ? techStack.length - limit : 0

  return (
    <div className="flex flex-wrap gap-2">
      {displayedStack.map((tech, index) => (
        <TechBadge key={index} tech={tech} />
      ))}
      {remaining > 0 && (
        <Badge variant="outline" className="bg-muted">
          +{remaining} more
        </Badge>
      )}
    </div>
  )
}
