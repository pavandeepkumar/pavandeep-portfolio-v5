import Link from 'next/link'
import { notFound } from 'next/navigation'
import Frame, {seo} from '@/v6/Frame'
import { tools, groups, toolPath, groupPath } from '@/tools/registry'
import { origin,person } from '@/v6/content'
import { visible } from '@/blog/data'
import { Crumbs, Cards, Directory, icons } from '@/tools/Shell'
import Workspace from '@/tools/Workspace'

export const dynamicParams=false
export function generateStaticParams(){
  return [...new Set([...tools.map(t=>t.slug),...tools.map(t=>t.category)])].map(slug=>({slug}))
}
async function route(params){
  const {slug}=await params
  const tool=tools.find(t=>t.slug===slug)
  if(tool)return {tool,metadata:seo(toolPath(tool),tool.name+' online | Pavandeep Kumar',tool.description)}
  if(!Object.hasOwn(groups,slug))notFound()
  const group=groups[slug]
  return {category:slug,metadata:seo(groupPath(slug),group.title+' | Pavandeep Kumar',group.description)}
}
export async function generateMetadata({params}){return (await route(params)).metadata}

export default async function Page({params}){
  const {tool,category,metadata}=await route(params)
  if(!tool)return <Frame metadata={metadata} type="CollectionPage"><Directory category={category}/></Frame>
  const Icon=icons[tool.slug]
  const article=visible.find(p=>p.slug===tool.article)
  const url=origin+toolPath(tool)
  const entity={'@type':'WebApplication','@id':url+'#app',name:tool.name,url,description:tool.description,creator:person,
    applicationCategory:'UtilitiesApplication',operatingSystem:'Any',offers:{'@type':'Offer',price:0,priceCurrency:'INR'}}
  return <Frame metadata={metadata} entity={entity}>
    <Crumbs items={[[ 'Tools','/tools/'],[groups[tool.category].title,groupPath(tool.category)],[tool.name,toolPath(tool)]]}/>
    <div className="utility-title"><span className="utility-icon"><Icon/></span><h1>{tool.name}<em>.</em></h1></div>
    <p className="utility-sub">{tool.description} Free to use.</p>
    <Workspace key={tool.slug} tool={tool}/>
    <div className="explain-tools">
      <section><h2>How to use it</h2><ol>{tool.steps.map(step=><li key={step}>{step}</li>)}</ol></section>
      <section><h2>Understanding the result</h2><p>{tool.explanation}</p>
        <details><summary>{tool.question}</summary><p>{tool.answer}</p></details>
        {article&&<Link href={article.href}>Read more · {article.title} →</Link>}</section>
    </div>
    <h2>Related tools</h2>
    <Cards list={tools.filter(t=>tool.related.includes(t.slug))}/>
  </Frame>
}
