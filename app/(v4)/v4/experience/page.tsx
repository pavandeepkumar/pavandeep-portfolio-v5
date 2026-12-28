import { ExperienceTimeline } from '@/v4/features/experience/components/experience-timeline'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Experience & Impact | Pavandeep Kumar',
  description: 'Product-focused engineering career history with a focus on metrics and impact.',
}

export default function ExperiencePage() {
  return (
    <div className="container mx-auto max-w-7xl py-24 px-4 md:px-6">
      <div className="flex flex-col gap-6 mb-20 max-w-3xl">
        <h1 className="text-4xl md:text-7xl font-bold tracking-tight">Career Path</h1>
        <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed">
          Over 3 years of experience building digital products. I specialize in MERN stack development,
          architecting real-time systems, and delivering high-value features for enterprise clients.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        <div className="lg:col-span-3">
          <ExperienceTimeline />
        </div>

        <aside className="space-y-12">
          <div className="p-8 rounded-3xl bg-primary text-primary-foreground space-y-4 shadow-xl shadow-primary/20">
            <h3 className="text-xl font-bold">Career Philosophy</h3>
            <p className="text-primary-foreground/80 leading-relaxed text-sm">
              I believe engineering is a means to create business value. My approach focuses on creating
              sustainable, scalable systems that empower users and solve real-world problems.
            </p>
          </div>

          <div className="space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
              Core Competencies
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="font-medium">MERN Stack Development</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="font-medium">Real-time Architecture</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="font-medium">API Design & Security</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="font-medium">Cloud & DevOps Basics</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}
