'use client'

export const AboutSection = () => {
  return (
    <section id="about" className="py-24">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-semibold tracking-tight">The Engineer</h2>
        </div>
        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>
            I’m a product-minded engineer who bridges the gap between design and development. With a
            background in building complex SaaS applications and a passion for perfecting user interaction,
            I help teams ship software that feels inevitable.
          </p>
          <p>
            My philosophy is simple: complexity should be managed, not avoided. I embrace hard engineering
            challenges—distributed systems, real-time sync, performance at scale—so that the end user
            experiences a product that just works.
          </p>
          <p className="font-medium text-foreground">
            Currently building the next generation of developer tools.
          </p>
        </div>
      </div>
    </section>
  )
}
