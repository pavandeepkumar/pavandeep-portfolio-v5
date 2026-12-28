import { published } from '@/blog/data'
import { name, origin } from '@/v6/content'

export const dynamic = 'force-static'
const xml = s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')

export function GET(){
  const items=[...published].sort((a,b)=>b.date.localeCompare(a.date)).map(p=>
    '<item><title>'+xml(p.title)+'</title><description>'+xml(p.description)+'</description>'+
    '<link>'+origin+p.href+'</link><guid>'+origin+p.href+'</guid><category>'+xml(p.category)+'</category>'+
    '<pubDate>'+new Date(p.date).toUTCString()+'</pubDate></item>').join('')
  const feed='<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>'+
    '<title>'+name+' | Engineering blog</title><link>'+origin+'/blog/</link>'+
    '<atom:link href="'+origin+'/rss.xml" rel="self" type="application/rss+xml"/>'+
    '<description>Visual guides to software engineering and system design.</description><language>en</language>'+
    items+'</channel></rss>'
  return new Response(feed,{headers:{'Content-Type':'application/rss+xml; charset=utf-8'}})
}
