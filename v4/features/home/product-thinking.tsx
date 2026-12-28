'use client'

import { motion } from 'framer-motion'
import { GitMerge, LayoutTemplate, Share2, Users } from 'lucide-react'

const principles = [
  {
    icon: LayoutTemplate,
    title: 'System First',
    description:
      'I don’t just build pages; I build design systems and component libraries that ensure consistency and speed up future development.',
  },
  {
    icon: GitMerge,
    title: 'Trade-offs',
    description:
      'Every technical decision has a cost. I prioritize simplicity and maintainability over the latest hype, choosing boring technology when it makes sense.',
  },
  {
    icon: Share2,
    title: 'Scalability',
    description:
      'Architecture that handles growth. From database schema design to edge caching strategies, I build for the future without over-engineering today.',
  },
  {
    icon: Users,
    title: 'User Centric',
    description:
      'Performance is UX. Accessibility is UX. I obsess over Core Web Vitals and interaction states because they directly impact user retention.',
  },
]

export const ProductThinking = () => {
  return (
    <section className="pt-12">
      <div className="mb-16">
        <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">How I Think</h2>
        <p className="mt-4 max-w-2xl text-xl text-muted-foreground">
          Software engineering is more than code. It’s about solving business problems with predictable,
          maintainable systems.
        </p>
      </div>

      <div className="grid gap-12 sm:grid-cols-2">
        {principles.map((principle, index) => (
          <motion.div
            key={principle.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group space-y-4"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/5 text-primary transition-colors group-hover:bg-primary/10">
              <principle.icon className="h-6 w-6" />
            </div>
            <h3 className="font-display text-2xl font-bold">{principle.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{principle.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
