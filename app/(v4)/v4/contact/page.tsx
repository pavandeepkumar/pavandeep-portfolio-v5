'use client'

import Link from 'next/link'
import EmailDraft from '@/app/EmailDraft'
import { Button } from '@/v4/components/ui/button'
import { Input } from '@/v4/components/ui/input'
import { Textarea } from '@/v4/components/ui/textarea'
import { Card, CardContent } from '@/v4/components/ui/card'
import { Mail, MessageCircle, Send, Sparkles, Phone } from 'lucide-react'

import { siteConfig } from '@/v4/shared/config/site'

export default function ContactPage() {
  return (
    <div className="container mx-auto max-w-7xl py-24 px-4 md:px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Left Side: Info */}
        <div className="space-y-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
              <Sparkles className="h-3 w-3" />
              Available for new opportunities
            </div>
            <h1 className="text-4xl md:text-7xl font-bold tracking-tight">
              Let's build <br /> together.
            </h1>
            <p className="text-xl text-muted-foreground font-light leading-relaxed max-w-lg">
              Whether you're looking for a developer to build a new product from scratch, need a MERN stack
              specialist, or want to discuss scalable architectures — I'm just a message away.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Direct Email</h3>
                <p className="text-muted-foreground">Always ready for a technical chat.</p>
                <Link
                  href={siteConfig.links.email}
                  className="text-primary font-medium hover:underline mt-1 block"
                >
                  {siteConfig.links.email.replace('mailto:', '')}
                </Link>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-2xl bg-secondary flex items-center justify-center text-white shrink-0">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Mobile Contact</h3>
                <p className="text-muted-foreground">For urgent project discussions.</p>
                <span className="text-primary font-medium mt-1 block">{siteConfig.links.mobile}</span>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-2xl bg-muted flex items-center justify-center text-muted-foreground shrink-0">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">LinkedIn</h3>
                <p className="text-muted-foreground">Professional network and insights.</p>
                <Link
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-medium hover:underline mt-1 block"
                >
                  linkedin.com/in/pavandeepkumar
                </Link>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-white/2 border border-white/5 space-y-4 shadow-2xl">
            <h4 className="font-bold">Core Focus Areas:</h4>
            <ul className="space-y-2 text-sm text-muted-foreground font-medium">
              <li className="flex items-center gap-2">• Scalable MERN Stack Applications</li>
              <li className="flex items-center gap-2">• Real-time Communication Systems</li>
              <li className="flex items-center gap-2">• Responsive Next.js Architecture</li>
              <li className="flex items-center gap-2">• Complex Relational Database Design</li>
            </ul>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="relative">
          <div className="absolute inset-0 bg-primary/5 rounded-[3rem] blur-3xl -z-10" />

          <Card className="rounded-[3rem] border-0 shadow-2xl p-4 md:p-8 bg-background/80 backdrop-blur-sm ring-1 ring-border/50">
            <CardContent className="pt-6">
              <EmailDraft className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest ml-1">
                      Your Name
                    </label>
                    <Input
                      name="name"
                      id="name"
                      placeholder="Full Name"
                      required
                      className="h-12 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest ml-1">
                      Email Address
                    </label>
                    <Input
                      name="email"
                      id="email"
                      type="email"
                      placeholder="email@address.com"
                      required
                      className="h-12 rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs font-bold uppercase tracking-widest ml-1">
                    Subject
                  </label>
                  <Input
                    name="subject"
                    id="subject"
                    placeholder="What are you building?"
                    required
                    className="h-12 rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest ml-1">
                    Message
                  </label>
                  <Textarea
                    name="message"
                    id="message"
                    placeholder="Briefly describe your project or requirements..."
                    className="min-h-[150px] rounded-2xl p-4"
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full h-14 text-lg rounded-2xl group">
                  Open email app
                  <Send className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Button>
              </EmailDraft>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
