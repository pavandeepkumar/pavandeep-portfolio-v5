import DirectorySearch from './DirectorySearch'
import Link from 'next/link'
import { NotebookPen, Globe, IndianRupee, CodeXml, Table, FileText, ImageIcon, Calculator, QrCode, ScanLine, ArrowUpRight, Braces, Binary, Fingerprint, Link2, Text, Clock, Regex, Diff, KeyRound, Hash, CaseSensitive, ListFilter, Eraser, ArrowDownAZ, LinkIcon, Replace } from 'lucide-react'
import { groups, toolPath, groupPath, tools, pageSize } from './registry'
import { origin } from '@/v6/content'
import { JsonLd } from '@/blog/Elements'

export const icons={...Object.fromEntries(tools.filter(t=>t.engine==='paper').map(t=>[t.slug,NotebookPen])),...Object.fromEntries(tools.filter(t=>t.engine==='web').map(t=>[t.slug,Globe])),...Object.fromEntries(tools.filter(t=>t.engine==='money').map(t=>[t.slug,IndianRupee])),...Object.fromEntries(tools.filter(t=>t.engine==='conversion'||t.engine==='lab'||t.engine==='studio').map(t=>[t.slug,t.category==='data'?Table:CodeXml])),...Object.fromEntries(tools.filter(t=>t.engine==="media").map(t=>[t.slug,t.category==="pdf"?FileText:ImageIcon])),...Object.fromEntries(tools.filter(t=>t.engine==="everyday").map(t=>[t.slug,Calculator])),'qr-generator':QrCode,'qr-scanner':ScanLine,
  'timestamp-converter':Clock,'regex-tester':Regex,'text-diff':Diff,'password-generator':KeyRound,'sha-hash':Hash,
  'case-converter':CaseSensitive,'duplicate-lines':ListFilter,'whitespace-cleaner':Eraser,'text-sorter':ArrowDownAZ,'slug-generator':LinkIcon,'find-replace':Replace,
  'json-formatter':Braces,base64:Binary,'uuid-generator':Fingerprint,'url-encoder':Link2,'word-counter':Text}

export function Crumbs({items}){
  const chain=[['Home','/'],...items]
  return <>
    <JsonLd data={{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:chain.map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:origin+path}))}}/>
    <div role="navigation" aria-label="Breadcrumb" className="utility-crumbs">{chain.map(([name,path],i)=>
      <span key={path}>{i>0&&' / '}{i===chain.length-1?<span aria-current="page">{name}</span>:<Link href={path}>{name}</Link>}</span>)}</div>
  </>
}
export function Cards({list,searchable=false,base,page}){
  const cards=list.map(tool=>{
    const Icon=icons[tool.slug]
    return <Link href={toolPath(tool)} key={tool.slug}>
      <span className="utility-icon"><Icon/></span><ArrowUpRight/>
      <strong>{tool.name}</strong><p>{tool.description}</p>
    </Link>
  })
  if(!searchable)return <div className="utility-grid">{cards}</div>
  const terms=list.map(t=>[t.slug,t.name,t.description,groups[t.category].title,...t.modes].join(' ').toLowerCase())
  return <DirectorySearch key={base+page} terms={terms} page={page} base={base} pageSize={pageSize}>{cards}</DirectorySearch>
}
export function Directory({category,page=1}){
  const group=groups[category]
  const base=group?groupPath(category):'/tools/'
  const crumbs=[['Tools','/tools/']]
  if(group)crumbs.push([group.title,base])
  if(page>1)crumbs.push(['Page '+page,base+'page/'+page+'/'])
  return <>
    <Crumbs items={crumbs}/>
    <h1>{group?.title||'Free online tools'}<em>.</em></h1>
    <p className="utility-sub">{group?.description||'Format, convert and count right in your browser. No uploads or sign-up.'}</p>
    <div className="utility-filters">
      <Link href="/tools/" aria-current={!group?'page':undefined}>All tools</Link>
      {Object.entries(groups).map(([key,g])=><Link key={key} href={groupPath(key)} aria-current={key===category?'page':undefined}>{g.title}</Link>)}
    </div>
    <Cards searchable base={base} page={page} list={tools.filter(t=>!group||t.category===category)}/>
    <h2>How private is my input?</h2><p className="utility-sub">The tools process inputs in your browser. Reset clears the open workspace. Invoices stay in this browser only when you choose to save them. Copies and downloads remain on your device. <Link href="/privacy/">Privacy details →</Link></p>
  </>
}
