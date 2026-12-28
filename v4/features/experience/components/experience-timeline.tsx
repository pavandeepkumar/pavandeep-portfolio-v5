import Link from 'next/link'
import { experiences } from '@/v4/data/experiences'
import { Badge } from '@/v4/components/ui/badge'
import { Card, CardContent } from '@/v4/components/ui/card'
import { Briefcase, Calendar, MapPin, ExternalLink, TrendingUp } from 'lucide-react'
import { formatDate } from '@/v4/lib/utils'

export function ExperienceTimeline() {
  return (
    <div className="space-y-12">
      {experiences.map((exp, index) => (
        <div
          key={exp.id}
          className="relative pl-8 pb-12 last:pb-0 border-l last:border-l-0 border-white/10 ml-4 group"
        >
          {/* Dot */}
          <div className="absolute left-[-9px] top-0 h-4 w-4 rounded-full bg-primary border-4 border-black transition-all group-hover:scale-125 group-hover:shadow-[0_0_20px_rgba(37,99,235,0.6)]" />

          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
              <div className="space-y-1">
                <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                  {exp.role}
                </h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground text-sm font-medium">
                  <div className="flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4" />
                    <span>{exp.company}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    <span>
                      {formatDate(exp.startDate)} — {exp.endDate ? formatDate(exp.endDate) : 'Present'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" />
                    <span>{exp.remote ? 'Remote' : exp.location}</span>
                  </div>
                </div>
              </div>

              {exp.companyUrl && (
                <Link
                  href={exp.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-semibold text-primary hover:underline gap-1 pt-2 md:pt-0"
                >
                  Visit Company <ExternalLink className="h-3 w-3" />
                </Link>
              )}
            </div>

            <p className="text-lg leading-relaxed text-muted-foreground max-w-4xl">{exp.description}</p>

            {/* Impact Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {exp.impact.map((metric, i) => (
                <Card
                  key={i}
                  className="bg-white/3 border-white/5 hover:border-primary/40 hover:bg-white/5 transition-all group/card"
                >
                  <CardContent className="p-4 space-y-1 text-center sm:text-left">
                    <p className="text-2xl font-bold text-primary flex items-center gap-2 justify-center sm:justify-start">
                      <TrendingUp className="h-4 w-4 opacity-50 group-hover/card:scale-110 transition-transform" />
                      {metric.value}
                    </p>
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      {metric.label}
                    </p>
                    <p className="text-[10px] text-muted-foreground leading-tight">{metric.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Achievements */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">
                Key Achievements
              </h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                {exp.achievements.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="pt-4 flex flex-wrap gap-2">
              {exp.techStack.map((tech) => (
                <Badge key={tech} variant="outline" className="bg-muted/50">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
