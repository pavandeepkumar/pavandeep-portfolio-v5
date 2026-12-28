import { Hero } from '@/v4/features/home/hero'

import { WorkSection } from '@/v4/features/home/work-section'
import { ProductThinking } from '@/v4/features/home/product-thinking'
import { SkillsShowcase } from '@/v4/features/skills/components/skills-showcase'
import { AboutSection } from '@/v4/features/home/about-section'
import { ContactSection } from '@/v4/features/home/contact-section'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="flex flex-col gap-20 ">
      <Hero />
      <WorkSection />

      <div className="container mx-auto max-w-7xl px-4 md:px-6 space-y-32">
        <ProductThinking />

        <section className="border-t border-border/40 pt-24">
          <div className="mb-12">
            <h2 className="font-display text-3xl font-semibold tracking-tight">Technical Arsenal</h2>
          </div>
          <SkillsShowcase />
        </section>
      </div>

      {/* <section className="border-t border-border/40 pt-24">
        <AboutSection />
      </section> */}

      <ContactSection />
    </div>
  )
}
