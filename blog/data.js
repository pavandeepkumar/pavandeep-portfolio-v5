import { readFileSync } from 'node:fs'
import path from 'node:path'
import catalog from './catalog.json'
import { origin, name } from '@/v6/content'

export const slugify = value => value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
export const urlFor = slug => '/blog/'+slug+'/'
export const isPublic = p => p.status==='published' && !!p.date && p.date <= new Date().toISOString().slice(0,10)
const preview = process.env.NODE_ENV === 'development' || process.env.BLOG_PREVIEW==='1'
export const sourceFor = p => readFileSync(path.join(process.cwd(),'blog','articles',p.slug+'.mdx'),'utf8')
export const visible = catalog.filter(p=>isPublic(p)||preview).map((p,i)=>({
  ...p, href:urlFor(p.slug), draft:!isPublic(p), series:i+1,
  minutes:Math.max(1,Math.ceil(sourceFor(p).split(/\s+/).length/190))
}))
export const published = visible.filter(p=>!p.draft)
export const authorPath = visible.find(p=>p.profile)?.href ?? '/about/'
export const categories = [...new Set(visible.map(p=>p.category))]
export const tags = [...new Set(visible.flatMap(p=>p.tags))]
export const byCategory = group=>visible.filter(p=>p.category===group)
export const byTag = tag=>visible.filter(p=>p.tags.includes(tag))
export function metadataFor(path,title,description,index,post){
  const url = origin+path
  const images = [{url:post?url+'cover.png':origin+'/assets/developer-blue.webp',alt:post?.title||name+' at his laptop'}]
  return {title,description,alternates:{canonical:url,types:{'application/rss+xml':origin+'/rss.xml'}},
    robots:{index,follow:true},authors:[{name,url:origin+authorPath}],
    openGraph:{title,description,url,images,siteName:name,...(post?{type:'article',authors:[name],publishedTime:post.date,modifiedTime:post.updated||post.date,tags:post.tags,section:post.category}:{type:'website'})},
    twitter:{card:'summary_large_image',title,description,images}
  }
}
export const categoryPath = c=>'/blog/category/'+slugify(c)+'/'
export const tagPath = t=>'/blog/tag/'+slugify(t)+'/'
