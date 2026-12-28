import { SkillsShowcase } from '@/v4/features/skills/components/skills-showcase'
import { Metadata } from 'next'
import { siteConfig } from '@/v4/shared/config/site'
import { Quote } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/v4/components/ui/button'

export const metadata: Metadata = {
  title: 'About | Pavandeep Kumar',
  description: 'Engineering mindset and the journey of building digital products.',
}

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-7xl py-24 px-4 md:px-6 space-y-32">
      {/* Intro Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1 space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-7xl font-bold tracking-tight">
              Product Mindset. Engineering Soul.
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed">
              I'm {siteConfig.author.name}, a Full Stack Engineer and B.Tech Student at Silver Oak
              University who believes that the best code is the code that solves a real problem efficiently.
            </p>
          </div>

          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              I am a dedicated and passionate software developer with a strong foundation in both frontend
              and backend technologies. With hands-on experience across the MERN stack, I’m proficient in
              building scalable, efficient, and user-friendly applications.
            </p>
            <p>
              Currently pursuing my B.Tech in Computer Engineering (2022-2026), I have already delivered
              over 10 large-scale projects at Devstree IT, ranging from real estate platforms to complex
              salon management systems.
            </p>
            <p>
              I thrive in the intersection of engineering and product design. I don't just implement
              features; I'm constantly expanding my skills in cloud technologies and DevOps to design
              solutions that are not just functional but also scalable and robust.
            </p>
          </div>

          <div className="flex gap-4">
            <Button className="rounded-full px-8" asChild>
              <Link href="/v4/contact">Let's Work Together</Link>
            </Button>
          </div>
        </div>

        <div className="order-1 lg:order-2 relative aspect-square max-w-md mx-auto lg:max-w-none w-full">
          <div className="absolute inset-4 rounded-[3rem] bg-muted overflow-hidden border shadow-2xl">
            {/* Interactive Placeholder */}
            <div className="w-full h-full bg-linear-to-br from-primary/20 to-secondary/20 flex flex-col items-center justify-center p-12 text-center">
              <span className="text-6xl font-extrabold text-primary/30 mb-4">
                {siteConfig.author.name.split(' ')[0]}
              </span>
              <p className="text-primary/40 font-mono text-sm uppercase tracking-[0.2em]">
                Building high priority systems
              </p>
            </div>
          </div>
          {/* Decorative shapes */}
          <div className="absolute -top-4 -right-4 h-32 w-32 bg-primary/10 rounded-full blur-2xl -z-10" />
          <div className="absolute -bottom-4 -left-4 h-32 w-32 bg-secondary/10 rounded-full blur-2xl -z-10" />
        </div>
      </section>

      {/* Values Section */}
      <section className="space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Principles I Build By</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            These are the non-negotiables that guide every product decision I make.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4 p-8 rounded-3xl bg-white/2 border border-white/5 hover:bg-white/4 transition-all duration-300">
            <h3 className="text-xl font-bold">Scalability First</h3>
            <p className="text-muted-foreground leading-relaxed">
              Architecture must be ready for 10x growth. I build modular systems that evolve with the
              product without requiring massive refactors.
            </p>
          </div>
          <div className="space-y-4 p-8 rounded-3xl bg-white/2 border border-white/5 hover:bg-white/4 transition-all duration-300">
            <h3 className="text-xl font-bold">Performance is UX</h3>
            <p className="text-muted-foreground leading-relaxed">
              Users shouldn't wait. I obsess over LCP, network latency, and perceived performance to create
              interfaces that feel instantaneous.
            </p>
          </div>
          <div className="space-y-4 p-8 rounded-3xl bg-white/2 border border-white/5 hover:bg-white/4 transition-all duration-300">
            <h3 className="text-xl font-bold">Type-Safe Resilience</h3>
            <p className="text-muted-foreground leading-relaxed">
              I leverage Strong Typing (TypeScript) to catch bugs before they reach production. Stable
              systems build trust with users and stakeholders.
            </p>
          </div>
        </div>
      </section>

      {/* Technical Arsenal */}
      <section className="space-y-16 pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Technical Arsenal</h2>
            <p className="text-xl text-muted-foreground max-w-xl">
              Deep expertise in MERN, Next.js, and Cloud technologies grouped by capability.
            </p>
          </div>
          <Button variant="outline" className="rounded-full" asChild>
            <Link
              href="https://drive.google.com/file/d/1HFs8q56v4iO6ya9bCt45zmfgLf0ajRUH/view"
              target="_blank"
            >
              Download Resume
            </Link>
          </Button>
        </div>

        <SkillsShowcase />
      </section>

      {/* Testimonial/Quote */}
      <section className="relative p-12 md:p-24 rounded-[3rem] bg-muted/50 border overflow-hidden">
        <Quote className="absolute top-12 left-12 h-24 w-24 text-primary/5 z-0" />
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-10">
          <p className="text-2xl md:text-4xl font-medium leading-relaxed italic">
            "Engineering is not just about writing code; it's about solving human problems at scale. When
            architecture aligns with user intent, that's where the magic happens."
          </p>
          <div className="flex flex-col items-center gap-2">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
              P
            </div>
            <div>
              <p className="font-bold text-lg">{siteConfig.author.name}</p>
              <p className="text-muted-foreground">Software Engineer @ Devstree IT</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
