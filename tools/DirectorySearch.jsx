'use client'

import { Children, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Search, X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function DirectorySearch({terms,children,page,base,pageSize}){
  const [query,setQuery]=useState('')
  const [filteredPage,setFilteredPage]=useState(1)
  const input=useRef(null)
  useEffect(()=>setQuery(input.current.value),[])
  const words=query.toLowerCase().trim().split(/\s+/)
  const cards=Children.toArray(children).filter((_,i)=>words.every(word=>terms[i].includes(word)))
  const filtering=!!query.trim()
  const current=filtering?filteredPage:page
  const count=Math.ceil(cards.length/pageSize)
  const start=(current-1)*pageSize
  const visible=cards.slice(start,start+pageSize)
  const first=Math.max(1,Math.min(current-2,count-4))
  function search(text){
    setQuery(text)
    setFilteredPage(1)
  }
  function control(target,content,label,rel){
    const attrs={'aria-label':label,'aria-current':target===current?'page':undefined}
    if(target<1||target>count)return <button disabled {...attrs}>{content}</button>
    if(!filtering)return <Link href={target===1?base:base+'page/'+target+'/'} prefetch={false} rel={rel} {...attrs}>{content}</Link>
    return <button {...attrs} onClick={()=>{
      setFilteredPage(target)
      input.current.focus({preventScroll:true})
      input.current.closest('.directory-search').scrollIntoView({block:'start'})
    }}>{content}</button>
  }
  return <>
    <div className="directory-search">
      <Search aria-hidden="true"/>
      <input type="search" aria-label="Search tools" placeholder="Find a tool or task" autoComplete="off"
        ref={input} onChange={event=>search(event.target.value)}/>
      {query&&<button aria-label="Clear search" onClick={()=>{input.current.value='';search('');input.current.focus()}}><X/></button>}
      <span role="status">{cards.length?start+1+'–'+(start+visible.length):0} of {cards.length}</span>
    </div>
    {cards.length===0&&<p>No matching tools. Try a shorter phrase or clear the search.</p>}
    <div className="utility-grid">{visible}</div>
    {count>1&&<nav className="tool-pages" aria-label="Tool pages">
      <span>Page {current} of {count}</span>
      <div>
        {control(current-1,<ChevronLeft/>,'Previous page','prev')}
        {Array.from({length:Math.min(5,count)},(_,i)=>first+i).map(n=>
          <span key={n}>{control(n,n,'Page '+n)}</span>)}
        {control(current+1,<ChevronRight/>,'Next page','next')}
      </div>
    </nav>}
  </>
}
