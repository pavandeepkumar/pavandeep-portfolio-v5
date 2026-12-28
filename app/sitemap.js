import { projects, origin } from '@/v6/content'

export default function sitemap() {
  return ['/', '/projects/', ...projects.map((p) => p.path), '/experience/', '/learn/', '/versions/'].map(
    (path) => ({ url: origin + path }),
  )
}
