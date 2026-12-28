import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/v4/components/ui/card'
import { Badge } from '@/v4/components/ui/badge'
import { Button } from '@/v4/components/ui/button'
import { Product } from '@/v4/shared/types'
import { TechStackList } from './tech-badge'
import { ArrowRight, ExternalLink, Github } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

interface ProductCardProps {
  product: Product
  variant?: 'default' | 'featured'
}

export function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  const isFeatured = variant === 'featured' || product.featured

  return (
    <Link
      href={`/v4/products/${product.slug}`}
      className="group relative block h-full overflow-hidden rounded-3xl border border-border/50 bg-card/50 p-6 transition-all duration-500 hover:border-primary/20 hover:bg-card hover:shadow-2xl hover:shadow-primary/5"
    >
      <div className="flex h-full flex-col justify-between space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <h3 className="font-display text-2xl font-bold tracking-tight transition-colors group-hover:text-primary">
                {product.name}
              </h3>
              <p className="line-clamp-2 text-sm text-muted-foreground">{product.tagline}</p>
            </div>
            <Badge
              variant="secondary"
              className="bg-secondary/50 font-mono text-xs font-normal uppercase tracking-wider text-muted-foreground"
            >
              {product.category}
            </Badge>
          </div>

          {/* Metrics/Highlights - Only showing top metric */}
          {product.metrics && product.metrics.length > 0 && (
            <div className="flex items-baseline gap-2 pt-2">
              <span className="text-3xl font-bold text-foreground">{product.metrics[0].value}</span>
              <span className="text-sm text-muted-foreground">{product.metrics[0].label}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="space-y-6">
          <TechStackList techStack={product.techStack} limit={3} />

          <div className="flex items-center text-sm font-medium text-primary opacity-0 transition-all duration-300 group-hover:translate-x-2 group-hover:opacity-100">
            Read Case Study <ArrowRight className="ml-2 h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Simple Gradient Background for "No Image" feel, or subtle overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </Link>
  )
}
