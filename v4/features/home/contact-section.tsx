'use client'

import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/v4/components/ui/button'

export const ContactSection = () => {
  return (
    <section id="contact" className="">
      <div className="relative overflow-hidden rounded-3xl bg-secondary/30 px-6 py-24 sm:px-12 sm:py-32 text-center">
        <div className="mx-auto max-w-2xl space-y-8">
          <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            Ready to ship?
          </h2>
          <p className="mx-auto max-w-xl text-xl text-muted-foreground">
            I’m currently available for select projects and consulting. If you have a serious problem to
            solve, let's talk.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="h-14 rounded-full px-8 text-lg" asChild>
              <Link href="mailto:pavandeepkumarmlk@gmail.com">Start a Conversation</Link>
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="h-14 rounded-full px-8 text-lg hover:bg-background/50"
              asChild
            >
              <Link
                href="https://in.linkedin.com/in/pavandeepkumar"
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect on LinkedIn
                <ArrowUpRight className="ml-2 h-5 w-5 opacity-50" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
