import { origin } from '@/v6/content'

export default function robots() {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: origin + '/sitemap.xml' }
}
