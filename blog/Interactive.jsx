'use client'

import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { Sun, Moon, Check, Copy, RotateCcw, Play, ArrowRight, Database, Server, UserRound, Cloud, Layers, ShieldCheck, CheckCircle2, Radio, CreditCard, MapPin, Monitor, Bot, ListChecks } from 'lucide-react'


const Theme = createContext(null)
export function ReaderTheme({children}){
  const [dark,setDark]=useState(false)
  useEffect(()=>{try{setDark(localStorage.getItem('reader')==='dark')}catch{}},[])
  return <Theme.Provider value={{dark,setDark}}><div className={'publication'+(dark?' night':'')}>{children}</div></Theme.Provider>
}

export function ThemeButton(){
  const {dark,setDark}=useContext(Theme)
  const label=dark?'Use light theme':'Use dark theme'
  return <button aria-label={label} title={label} onClick={()=>{
    setDark(!dark)
    try{localStorage.setItem('reader',dark?'light':'dark')}catch{}
  }}>{dark?<Sun/>:<Moon/>}</button>
}

export function Progress() {
  const bar = useRef(null)
  useEffect(() => {
    const node = bar.current
    const article = node?.closest('article')
    if (!article) return

    function update() {
      // Navigation can clear the ref before React removes these listeners.
      if (bar.current !== node) return
      const { top, height } = article.getBoundingClientRect()
      const ratio = Math.min(1, Math.max(0, -top / Math.max(1, height - window.innerHeight)))
      node.style.transform = 'scaleX(' + ratio + ')'
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return <span ref={bar} className="read-progress" aria-hidden="true" />
}

export function CopyCode({value}){
  const [copied,setCopied]=useState(false)
  useEffect(()=>{if(copied){const timer=setTimeout(()=>setCopied(false),2400);return ()=>clearTimeout(timer)}},[copied])
  return <button aria-live="polite" onClick={async()=>{
    try{await navigator.clipboard.writeText(value);setCopied(true)}catch{window.prompt('Copy this example',value)}
  }}>{copied?<Check/>:<Copy/>}{copied?'Copied':'Copy code'}</button>
}

function symbol(label){
  if(/seat|row|table|postgres|ledger|index|outbox|cache|redis|storage|record|range|availability/i.test(label))return Database
  if(/driver|passenger|user|seller|planner|operator|customer|editor|staff/i.test(label))return UserRound
  if(/card|capture|checkout|credit|payment/i.test(label))return CreditCard
  if(/sse|socket|stream|gps/i.test(label))return Radio
  if(/agent|adk/i.test(label))return Bot
  if(/guard|scope|check|verification/i.test(label))return ShieldCheck
  if(/server|service|api|grpc|nginx|nestjs|gateway/i.test(label))return Server
  if(/provider|ecs|balance/i.test(label))return Cloud
  if(/map|coordinates/i.test(label))return MapPin
  if(/client|ui|form/i.test(label))return Monitor
  if(/list|audit|order/i.test(label))return ListChecks
  return Layers
}

export function Experiment({demo,nodes,kind}){
  const [changed,setChanged]=useState(false)
  const [mode,setMode]=useState('safe')
  const [round,setRound]=useState(0)
  const race=kind==='prevent-double-booking-postgresql'
  const cache=kind==='postgresql-denormalization-redis'
  const payment=kind==='stripe-authorization-vs-capture'
  const unsafe=race&&mode==='unsafe'
  const values=changed?demo.after:demo.before
  function run(){setChanged(!changed);setRound(x=>x+1)}
  return <figure className={'experiment-blog '+(changed?'second':'')}>
    <div className="exp-top"><span className="kicker"><Radio/> Interactive example</span>
      {race && <div className="mode">{['safe','unsafe'].map(m=><button key={m} aria-pressed={mode===m} onClick={()=>{setMode(m);setChanged(false)}}>{m==='safe'?'Guarded update':'Read then write'}</button>)}</div>}
    </div>
    <ol className="flow-blog" key={round}>
      {nodes.map((n,i)=>{
        const Sym=symbol(n)
        const label=race?['Passenger A','Seat inventory','Passenger B'][i]:n
        const value=race?['Reserved','0 left',changed?(unsafe?'Reserved':'Sold out'):'Waiting'][i]:values[i]
        return <li key={n} style={{'--step':i}}>
          <span className="node-pic"><Sym/></span>
          <span>{label}</span><strong>{value}</strong>
          {i!==2 && <i className={race&&i===1?'reverse':''}><ArrowRight/></i>}
        </li>
      })}
    </ol>
    {cache && <div className="query-bars">{['Cold read','Repeat read'].map((l,i)=><div key={l}>{l}<span><b style={{width:i&&changed?'0%':'100%'}}/></span>{i&&changed?0:1} data query</div>)}</div>}
    {payment && <div className="hold">{['Confirmed','Hold placed',changed?'Released':'Captured'].map((s,i)=><span key={s}><CheckCircle2/>{s}</span>)}</div>}
    <figcaption aria-live="polite">
      {race?<><strong>{changed&&unsafe?'2 receipts for 1 seat': '1 receipt for 1 seat'}</strong> {changed?(unsafe?'Both passengers read one available seat and both wrote zero. The counter hides the second booking.':demo.note):'Passenger A claimed the final seat. Let B try the same departure.'}</>:changed?demo.note:'Baseline · '+demo.reset+'. '+values.join(' → ')+'.'}
    </figcaption>
    <button className="run-blog" onClick={run}>{changed?<RotateCcw/>:<Play/>}{changed?'Reset example':demo.action}</button>
  </figure>
}
