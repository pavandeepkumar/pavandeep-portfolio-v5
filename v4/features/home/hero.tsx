'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Mail } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/v4/components/ui/button'

export const Hero = () => {
  return (
    <section className="relative flex min-h-[90vh] flex-col justify-center pt-12 md:pt-4">
      <div className="max-w-4xl space-y-10">
        {/* Intro / Label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-3"
        >
          <div className="h-[2px] w-12 bg-primary/40" />
          <span className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
            Product Engineer
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.215, 0.61, 0.355, 1] }}
          className="font-display text-6xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-7xl md:text-8xl"
        >
          Building systems <br />
          that <span className="text-muted-foreground">scale</span> &{' '}
          <span className="text-muted-foreground">perform</span>.
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.215, 0.61, 0.355, 1] }}
          className="max-w-2xl text-xl leading-relaxed text-muted-foreground sm:text-2xl"
        >
          I help companies build high-quality web applications with a focus on performance, accessibility,
          and world-class user experience.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.215, 0.61, 0.355, 1] }}
          className="flex flex-wrap items-center gap-6"
        >
          <Button
            size="lg"
            className="group h-14 rounded-full px-8 text-lg hover:ring-2 hover:ring-primary/20 hover:ring-offset-2 hover:ring-offset-background"
            asChild
          >
            <Link href="#work">
              View Work
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>

          <Button
            variant="ghost"
            size="lg"
            className="h-14 rounded-full px-8 text-lg text-muted-foreground hover:bg-transparent hover:text-foreground"
            asChild
          >
            <Link href="mailto:pavandeepkumarmlk@gmail.com">
              <Mail className="mr-2 h-5 w-5" />
              Get In Touch
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
