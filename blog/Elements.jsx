import Link from 'next/link'
import { ArrowUpRight, ArrowRight, Rss, Search, Timer, ChevronRight } from 'lucide-react'
import { origin, name } from '@/v6/content'
import { Artwork } from '@/v6/ui'
import { ThemeButton } from './Interactive'
import { categories, categoryPath, authorPath } from './data'

export const projectArt = {mitgo:0,aunest:1,'travel-buddy':2,netparts:4,dtep:6,naibeau:7}

export function JsonLd({data}){
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replaceAll('<','\\u003c')}}/>
}

export function Top({crumbs=[]}){
  const chain=[['Home','/'],['Blog','/blog/'],...crumbs]
  return <div className="blog-top">
    <JsonLd data={{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:chain.map(([label,path],i)=>({'@type':'ListItem',position:i+1,name:label,item:origin+path}))}}/>
    <div className="crumbs" role="navigation" aria-label="Breadcrumb">{chain.map(([label,path],i)=><span key={path}>
      {i>0&&<ChevronRight/>}{i===chain.length-1?<span aria-current="page">{label}</span>:<Link href={path}>{label}</Link>}
    </span>)}</div>
    <div className="blog-tools">
      <Link href="/blog/search/" aria-label="Search articles"><Search/><span>Search</span></Link>
      <Link href="/rss.xml" prefetch={false} aria-label="RSS feed"><Rss/></Link>
      <ThemeButton/>
    </div>
  </div>
}

export function Byline({post}){
  return <div className="byline">
    <Link href={post.profile?"/experience/":authorPath}><img src="/assets/pk.svg" width="32" height="32" alt=""/>{name}</Link>
    <span><Timer/>{post.minutes} min read</span>
    {post.draft?<span>Draft</span>:<time dateTime={post.date}>{post.date}</time>}
  </div>
}

export function Feature({post}){
  return <section className="blog-feature">
    <div className="feature-text">
      <span className="kicker"><i/> Featured guide</span>
      <h2><Link href={post.href}>{post.title}</Link></h2>
      <p>{post.description}</p>
      <Byline post={post}/>
      <Link className="read-post" href={post.href}>Explore the guide <ArrowRight/></Link>
    </div>
    <div className="poster" aria-hidden="true">
      <div className="poster-ring"/><div className="poster-ring inner"/>
      <span className="poster-coord">01 / {post.tags[0]}</span>
      <div className="poster-art"><Artwork index={projectArt[post.project]??1}/></div>
      <div className="poster-chip left"><i/> {post.nodes[0]}</div>
      <div className="poster-chip right"><i/> {post.nodes[2]}</div>
      <div className="poster-chip foot">{post.nodes[1]}</div>
      <svg viewBox="0 0 480 340" preserveAspectRatio="none"><path d="M56 105 H135 Q160 105 160 135 V170 H330 V95 Q330 75 360 75 H422 M245 170 V310"/></svg>
    </div>
  </section>
}

export function Topics({active}){
  return <div role="navigation" aria-label="Article categories" className="topics">
    {['All topics',...categories].map((c,i)=><Link key={c} aria-current={(active||'All topics')===c?'page':undefined} href={i?categoryPath(c):'/blog/'}>{c}</Link>)}
  </div>
}

export function Rows({posts}){
  return <div className="post-rows">{posts.map(p=>
    <Link key={p.slug} className="post-row" href={p.href}>
      <span className={'row-art shade'+p.series%4}><Artwork index={projectArt[p.project]??1}/></span>
      <div><span className="row-category">{p.category}</span><h3>{p.title}</h3><p>{p.description}</p></div>
      <span className="read-length">{p.draft?'Draft · ':''}{p.minutes} min</span><ArrowUpRight/>
    </Link>)}</div>
}
