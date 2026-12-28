'use client'
import { projects } from '../projects'
import { Button } from '@/v3/components/ui/button'
import { ArrowLeft, ExternalLink, Github } from 'lucide-react'

import { useParams, useRouter } from 'next/navigation'

const ProjectDetail = () => {
  const { projectId } = useParams()
  const router = useRouter()

  const project = projects[projectId as keyof typeof projects]

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
          <Button onClick={() => router.push('/v3/')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={() => router.push('/v3/')}
                className="flex items-center space-x-2 text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <span>Projects</span>
                <span>/</span>
                <span className="text-foreground">{project.title}</span>
              </div>
            </div>
            <div className="text-xl font-bold hero-text-gradient">Pavandeep Kumar</div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Side - Project Info */}
          <div className="space-y-8">
            <div className="animate-slide-up">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 hero-text-gradient">{project.title}</h1>
              <div className="w-20 h-1 hero-gradient rounded-full mb-6"></div>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">{project.description}</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 animate-slide-up animate-delay-100">
              <div className="glass-card p-6 rounded-2xl text-center">
                <div className="text-3xl font-bold text-primary mb-2">{project.totalTech}</div>
                <div className="text-sm text-muted-foreground">Total Technology</div>
              </div>
              <div className="glass-card p-6 rounded-2xl text-center">
                <div className="text-3xl font-bold text-primary mb-2">{project.keyFeatures}</div>
                <div className="text-sm text-muted-foreground">Key Features</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4 animate-slide-up animate-delay-200">
              {project.github !== '#' && (
                <Button
                  variant="outline"
                  className="flex items-center space-x-2 border-primary/30 hover:bg-primary/10"
                  onClick={() => window.open(project.github, '_blank', 'noopener,noreferrer')}
                >
                  <Github className="h-4 w-4" />
                  <span>Github</span>
                </Button>
              )}
              {project.live !== '#' && (
                <Button
                  className="flex items-center space-x-2 hero-gradient text-primary-foreground"
                  onClick={() => window.open(project.live, '_blank', 'noopener,noreferrer')}
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Live Demo</span>
                </Button>
              )}
            </div>

            {/* Technologies Used */}
            <div className="animate-slide-up animate-delay-300">
              <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
                <span className="text-2xl">💻</span>
                <span>Technologies Used</span>
              </h3>
              <div className="flex flex-wrap gap-3">
                {project.technologies.map((tech, index) => (
                  <span
                    key={tech.name}
                    className="px-4 py-2 bg-primary/10 text-primary rounded-full border border-primary/20 font-medium"
                  >
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Project Image and Features */}
          <div className="space-y-8">
            {/* Project Image */}
            <div className="animate-slide-up animate-delay-100">
              <div className="relative rounded-2xl overflow-hidden glass-card">
                <img src={project.image} alt={project.title} className="w-full h-64 lg:h-80 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
            </div>

            {/* Key Features */}
            <div className="animate-slide-up animate-delay-200">
              <h3 className="text-xl font-semibold mb-6 flex items-center space-x-2">
                <span className="text-2xl">⭐</span>
                <span>Key Features</span>
              </h3>
              <div className="space-y-4">
                {project.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex space-x-4 p-4 glass-card rounded-xl hover:bg-primary/5 transition-colors"
                  >
                    <div className="text-2xl">{feature.icon}</div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectDetail
