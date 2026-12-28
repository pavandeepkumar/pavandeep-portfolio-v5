'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Search as Lens } from 'lucide-react'

export default function Search({entries}){
  const [q,setQ]=useState('')
  useEffect(()=>{
    function read(){setQ(new URLSearchParams(location.search).get('q')||'')}
    read()
    window.addEventListener('popstate',read)
    return ()=>window.removeEventListener('popstate',read)
  },[])
  const words=q.trim().toLowerCase().split(/\s+/)
  const hits=entries.filter(entry=>words.every(word=>entry.text.includes(word)))
  return <>
    <form className="find-post" role="search" action="/blog/search/" onSubmit={e=>e.preventDefault()}><Lens/>
      <input name="q" type="search" aria-label="Search the engineering blog" placeholder="Try PostgreSQL, webhooks or React" value={q} onChange={e=>{
        const value=e.target.value
        setQ(value)
        history.replaceState(null,'',location.pathname+(value?'?q='+encodeURIComponent(value):''))
      }}/>
    </form>
    <p role="status">{hits.length} {hits.length===1?'guide':'guides'}{hits.length===0?' · Try a different keyword or clear the search.':''}</p>
    {hits.map(p=><Link className="hit" href={p.href} key={p.href}><span><small>{p.category}{p.draft?' · Draft':''}</small><strong>{p.title}</strong>{p.description}</span><ArrowUpRight/></Link>)}
  </>
}
