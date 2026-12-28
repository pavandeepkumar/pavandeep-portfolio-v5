export interface BlogPost {
  id: string
  slug: string
  title: string
  description: string
  publishedAt: string
  updatedAt?: string

  content: string // Markdown or HTML

  category: string
  tags: string[]

  author: {
    name: string
    avatar: string
  }

  readingTime: string
  featured: boolean

  thumbnail: string
  ogImage?: string
}
