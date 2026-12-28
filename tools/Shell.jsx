import Link from 'next/link'
import { ArrowUpRight, Braces, Binary, Fingerprint, Link2, Text } from 'lucide-react'
import { groups, toolPath, groupPath, tools } from './registry'
import { origin } from '@/v6/content'
import { JsonLd } from '@/blog/Elements'

export const icons={'json-formatter':Braces,base64:Binary,'uuid-generator':Fingerprint,'url-encoder':Link2,'word-counter':Text}

export function Crumbs({items}){
  const chain=[['Home','/'],...items]
  return <>
    <JsonLd data={{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:chain.map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:origin+path}))}}/>
    <div role="navigation" aria-label="Breadcrumb" className="utility-crumbs">{chain.map(([name,path],i)=>
      <span key={path}>{i>0&&' / '}{i===chain.length-1?<span aria-current="page">{name}</span>:<Link href={path}>{name}</Link>}</span>)}</div>
  </>
}
export function Cards({list}){
  return <div className="utility-grid">{list.map(tool=>{
    const Icon=icons[tool.slug]
    return <Link href={toolPath(tool)} key={tool.slug}>
      <span className="utility-icon"><Icon/></span><ArrowUpRight/>
      <strong>{tool.name}</strong><p>{tool.description}</p>
    </Link>
  })}</div>
}
export function Directory({category}){
  const group=groups[category]
  return <>
    <Crumbs items={group?[['Tools','/tools/'],[group.title,groupPath(category)]]:[['Tools','/tools/']]}/>
    <h1>{group?.title||'Free online tools'}<em>.</em></h1>
    <p className="utility-sub">{group?.description||'Format, convert and count right in your browser. No uploads or sign-up.'}</p>
    <div className="utility-filters">
      <Link href="/tools/" aria-current={!group?'page':undefined}>All tools</Link>
      {Object.entries(groups).map(([key,g])=><Link key={key} href={groupPath(key)} aria-current={key===category?'page':undefined}>{g.title}</Link>)}
    </div>
    <Cards list={tools.filter(t=>!group||t.category===category)}/>
    <h2>How private is my input?</h2><p className="utility-sub">The tools process text in a local browser worker. Reset clears the workspace. Copies and downloads remain on your device. <Link href="/privacy/">Privacy details →</Link></p>
  </>
}
