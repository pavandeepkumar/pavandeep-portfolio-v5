import { Metadata } from 'next'
import { Button } from '@/v4/components/ui/button'
import { Rocket } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Blog | Portfolio 2026',
  description: 'Engineering notes, product insights, and technical deep dives.',
}

export default function BlogPage() {
  return (
    <div className="container mx-auto max-w-7xl py-24 px-4 md:px-6">
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8">
        <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center text-primary animate-bounce">
          <Rocket className="h-12 w-12" />
        </div>
        <div className="space-y-4 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight italic">Coming Soon</h1>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            I'm currently drafting technical deep dives on distributed systems, Next.js performance
            patterns, and product-first engineering strategies.
          </p>
        </div>
        <Button size="lg" className="rounded-full" asChild>
          <Link href="/v4/">Back to Home</Link>
        </Button>
      </div>
    </div>
  )
}
