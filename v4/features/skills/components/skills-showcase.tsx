import { skillCategories } from '@/v4/data/skills'

export function SkillsShowcase() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
      {skillCategories.map((category) => (
        <div key={category.id} className="space-y-6">
          <div className="space-y-2 border-b border-border/50 pb-4">
            <h3 className="font-display text-lg font-semibold tracking-tight">{category.name}</h3>
          </div>
          <ul className="space-y-3">
            {category.skills.map((skill) => (
              <li key={skill.name} className="group flex items-center justify-between text-sm">
                <span className="font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                  {skill.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
