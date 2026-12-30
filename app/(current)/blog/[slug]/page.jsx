import {tools,toolPath} from '@/tools/registry'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import { ArrowRight, ArrowLeft, ArrowUpRight } from 'lucide-react'
import Frame from '@/v6/Frame'
import { origin,person,projects,name } from '@/v6/content'
import {authorPath,visible,slugify,metadataFor,sourceFor,categoryPath,tagPath} from '@/blog/data'
import {Top,Byline,Rows} from '@/blog/Elements'
import ArticleBody from '@/blog/ArticleBody'
import {Progress} from '@/blog/Interactive'

export const dynamicParams=false
export function generateStaticParams(){return visible.map(p=>({slug:p.slug}))}

async function findPost(params){
  const {slug}=await params
  return visible.find(p=>p.slug===slug)??notFound()
}

function meta(p){
  return metadataFor(p.href,p.profile?p.title:p.title+' | '+name,p.description,!p.draft,p)
}
export async function generateMetadata({params}){return meta(await findPost(params))}

export default async function Article({params}){
  const p=await findPost(params)
  const source=sourceFor(p)
  const utility=tools.find(t=>t.article===p.slug)
  const project=projects.find(item=>item.id===p.project)
  const related=p.related.map(slug=>visible.find(q=>q.slug===slug)).filter(Boolean)
  const index=visible.indexOf(p)
  const prev=visible[index-1],next=visible[index+1]
  const sections=[...source.matchAll(/^## (.+)$/gm)].map(m=>m[1].trim())
  const url=origin+p.href
  const entity={'@type':'BlogPosting','@id':url+'#article',headline:p.title,description:p.description,
    url,mainEntityOfPage:url,datePublished:p.date,dateModified:p.updated||p.date,
    image:[url+'cover.png'],author:{...person,url:origin+authorPath},about:p.profile?person:undefined,articleSection:p.category,keywords:p.tags,inLanguage:'en'}
  return <Frame metadata={meta(p)} entity={entity}>
    <Top crumbs={[[p.category,categoryPath(p.category)],[p.title,p.href]]}/>
    <article className="reading" key={p.slug}>
      <Progress/>
      <Link className="kicker" href={categoryPath(p.category)}>{p.category}</Link>
      <div className={p.profile?'story-intro':undefined}><div>
      <h1>{p.title}</h1>
      <p className="dek">{p.description}</p>
      <Byline post={p}/></div>{p.profile&&<img width="300" height="242" src="/assets/developer-blue.webp" alt=""/>}</div>
      <div className="article-layout">
        <aside><div className="article-index">
          <strong>On this page</strong>
          {sections.map(s=><Link key={s} href={'#'+slugify(s)}>{s}</Link>)}
          <Link href="#references">References</Link>
        </div></aside>
        <div className="prose">
          {!p.profile&&<p className="evidence">{p.draft?'Draft for technical review. ':''}Educational example{project?<> inspired by the domain of <Link href={project.path}>{project.title}</Link></>:null}. Code and sample data are illustrative.</p>}
          <ArticleBody post={p} source={source}/>
          {utility && <Link href={toolPath(utility)} className="teaser">Try the {utility.name} <ArrowRight/></Link>}
          <h2 id="references">References</h2>
          {[p.source,...(p.slug==='postgresql-denormalization-redis'?['https://redis.io/docs/latest/develop/use-cases/cache-aside/']:[]),...(p.slug==='zustand-vs-tanstack-query'?['https://zustand.docs.pmnd.rs/reference/middlewares/persist.html']:[])].map(href=>
            <Link key={href} className="ref-source" href={href}>{new URL(href).hostname} · {new URL(href).pathname.split('/').filter(Boolean).at(-1).replace(/[-_]/g,' ').replace('.html','')} <ArrowUpRight/></Link>)}
          <div className="topics">{p.tags.map(tag=><Link key={tag} href={tagPath(tag)}>#{tag}</Link>)}</div>
          <div className="author-box"><img src="/assets/developer-blue.webp" loading="lazy" width="88" height="71" alt=""/><div><Link href={p.profile?"/contact/":authorPath}>{p.profile?"Contact "+name:name} <ArrowUpRight/></Link><p>I’m a full stack engineer in Ahmedabad. I build React interfaces and Node.js services for payments, ride sharing and travel.</p></div></div>
        </div>
      </div>
    </article>
    <div className="article-pager">
      {prev&&<Link href={prev.href}><ArrowLeft/><span><small>Previous guide</small>{prev.title}</span></Link>}
      {next&&<Link href={next.href}><span><small>Next guide</small>{next.title}</span><ArrowRight/></Link>}
    </div>
    {related.length>0&&<><h2 className="tag-title">Related reading</h2><Rows posts={related}/></>}
  </Frame>
}
