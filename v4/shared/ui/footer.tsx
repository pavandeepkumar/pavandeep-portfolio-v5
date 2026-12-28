import Link from 'next/link'
import { Separator } from '@/v4/components/ui/separator'
import { siteConfig } from '@/v4/shared/config/site'
import { Github, Linkedin, Mail } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-muted/30 pt-20 pb-10">
      <div className="container max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 space-y-6">
            <Link href="/v4/" className="flex items-center gap-2 group">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                {siteConfig.author.name.charAt(0)}
              </div>
              <span className="font-bold text-xl tracking-tight">{siteConfig.author.name}</span>
            </Link>
            <p className="text-muted-foreground max-w-sm leading-relaxed">
              Full Stack Engineer focused on building scalable, performant, and highly usable digital
              products that solve real-world problems.
            </p>
            <div className="flex gap-4">
              <Link
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Github className="h-5 w-5" />
              </Link>
              <Link
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Linkedin className="h-5 w-5" />
              </Link>

              <Link
                href={siteConfig.links.email}
                className="p-2 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Mail className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary">Sitemap</h3>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/v4/products"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/v4/experience"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Experience
                </Link>
              </li>
              <li>
                <Link
                  href="/v4/about"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/v4/contact"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Availability */}
          <div className="space-y-6 p-6 rounded-2xl bg-primary/5 border border-primary/10">
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary text-center">
              Collaboration
            </h3>
            <p className="text-sm text-center text-muted-foreground">
              Currently accepting select product partnerships and senior consultant roles for 2026.
            </p>
            <Link
              href="/v4/contact"
              className="block text-center text-sm font-bold text-primary hover:underline"
            >
              Check availability →
            </Link>
          </div>
        </div>

        <Separator className="mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>
            © {currentYear} {siteConfig.author.name}. All rights reserved.
          </p>
          <div className="flex gap-6"></div>
        </div>
      </div>
    </footer>
  )
}
