import { projects, origin } from '@/v6/content'
import { published, categories, byCategory, categoryPath } from '@/blog/data'

export default function sitemap() {
  const paths = ['/', '/projects/', ...projects.map(p=>p.path), '/experience/', '/learn/', '/versions/']
  if(published.length) paths.push('/blog/')
  for (const c of categories) {
    if(byCategory(c).filter(p=>!p.draft).length>=2) paths.push(categoryPath(c))
  }
  return [...paths.map(path=>({url:origin+path})), ...published.map(p=>({url:origin+p.href,lastModified:p.updated||p.date}))]
}
