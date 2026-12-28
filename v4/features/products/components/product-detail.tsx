import { Product } from '@/v4/shared/types'
import { Badge } from '@/v4/components/ui/badge'
import { Button } from '@/v4/components/ui/button'
import { TechStackList } from '@/v4/shared/ui/tech-badge'
import { ArrowLeft, ExternalLink, Github, Layers, Target, Rocket, Lightbulb } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

interface ProductDetailProps {
  product: Product
}

export function ProductDetail({ product }: ProductDetailProps) {
  return (
    <article className="space-y-16 py-10">
      {/* Header Section */}
      <div className="space-y-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/v4/products">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Link>
        </Button>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="px-3 py-1 text-sm">
                {product.category.toUpperCase()}
              </Badge>
              <Badge variant={product.status === 'live' ? 'default' : 'outline'}>{product.status}</Badge>
              <span className="text-sm text-muted-foreground">{product.year}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">{product.name}</h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl font-light">
              {product.tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {product.links.github && (
              <Button size="lg" variant="outline" asChild>
                <Link href={product.links.github} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-5 w-5" />
                  Source Code
                </Link>
              </Button>
            )}
            {product.links.live && (
              <Button size="lg" asChild>
                <Link href={product.links.live} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-5 w-5" />
                  Live Preview
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative aspect-video w-full overflow-hidden rounded-3xl border bg-muted shadow-2xl">
        {product.thumbnail ? (
          <Image src={product.thumbnail} alt={product.name} fill className="object-cover" priority />
        ) : (
          <div className="flex h-full items-center justify-center bg-linear-to-br from-primary/10 via-background to-secondary/10">
            <span className="text-8xl font-bold text-muted-foreground/10">{product.name}</span>
          </div>
        )}
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
        <div className="lg:col-span-2 space-y-12">
          {/* Main Content */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              The Problem
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">{product.problem}</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-primary" />
              The Solution
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">{product.solution}</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Layers className="h-5 w-5 text-primary" />
              Architecture Highlights
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.architecture.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-xl bg-muted/50 border border-border/50"
                >
                  <span className="h-6 w-6 shrink-0 flex items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    {index + 1}
                  </span>
                  <span className="text-sm font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Rocket className="h-5 w-5 text-primary" />
              Impact & Results
            </h2>
            <div className="p-6 rounded-2xl bg-primary/2 border border-primary/10 ring-1 ring-primary/5">
              <p className="text-xl font-medium mb-6 italic">"{product.impact}"</p>
              {product.metrics && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  {product.metrics.map((metric, index) => (
                    <div key={index} className="space-y-1">
                      <p className="text-3xl font-bold tracking-tight text-primary">{metric.value}</p>
                      <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-10">
          <aside className="space-y-6 sticky top-24">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">
                Tech Stack
              </h3>
              <TechStackList techStack={product.techStack} />
            </div>

            <div className="pt-6 border-t">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">
                Project Highlights
              </h3>
              <ul className="space-y-3">
                {product.highlights.map((highlight, index) => (
                  <li key={index} className="text-sm flex gap-3 text-muted-foreground">
                    <span className="text-primary mt-1">•</span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            {product.duration && (
              <div className="pt-6 border-t">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                  Timeline
                </h3>
                <p className="text-sm font-medium">{product.duration}</p>
              </div>
            )}
          </aside>
        </div>
      </div>
    </article>
  )
}
