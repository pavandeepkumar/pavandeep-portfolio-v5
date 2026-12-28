'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Activity, ArrowUpRight, CircleCheck, CircleAlert, Power, RotateCcw, Zap, Network } from 'lucide-react'
import { craft } from '@/v6/content'
import s from './learn.module.css'

function ServerArt() {
  return <svg className={s.machine} viewBox="0 0 64 68" aria-hidden="true">
    {[32,17,2].map(y => <g key={y} transform={'translate(2 '+y+')'}>
      <path d="M2 10v10q0 3 4 5l21 8q3 1 6 0l22-8q3-1 3-5V10Z" fill="#2547b6"/>
      <path d="M2 10v10q0 3 4 5l21 8 3 1V20Z" fill="#4779f5"/>
      <path d="M4 8 26 1q4-1 8 0l22 7q5 2 0 5l-22 8q-4 1-8 0L4 13Q0 11 4 8" fill={y===2?'#b4d5ff':'#80aefa'}/>
      <path d="m4 12 22 8q4 2 8 0l22-8" fill="none" stroke="#dbebff" strokeWidth="1.5"/>
      <circle cx="9" cy="20" r="2" fill="#93ffdc"/><circle cx="15" cy="22" r="1.6" fill="#fff"/>
      <path d="m40 24 12-4" stroke="#7696ff" strokeWidth="3" strokeLinecap="round"/>
    </g>)}
  </svg>
}

export default function Lab() {
  const [total, setTotal] = useState(120)
  const [offline, setOffline] = useState(false)
  const count = offline ? 2 : 3
  const served = Math.min(count * 100, total)
  const lost = total - served
  const load = served / count
  const spike = total >= 270
  const status = lost ? 'Overloaded' : load === 100 ? 'At capacity' : load >= 85 ? 'High load' : offline ? 'Reduced capacity' : 'Healthy'
  const tip = lost ? (offline && total <= 300 ? 'Restore server 3 to handle all the traffic.' : 'Lower the slider to ' + count * 100 + ' req/s or less to avoid dropped requests.')
    : offline ? 'The remaining two servers share the traffic evenly.'
    : load >= 85 ? 'Try stopping a server to see what happens at high load.'
    : total ? 'Spike traffic, then stop a server to test the system.' : 'Increase traffic to send requests through the system.'

  return <section className={s.lab} aria-labelledby="lab-title" data-busy={load >= 85}>
    <div className={s.controls}>
      <span className={s.eyebrow}><Activity/> Interactive lab</span>
      <h2 id="lab-title">Load balancing</h2>
      <p>Split incoming traffic across three servers. Each can handle 100 requests per second.</p>
      <div className={s.value}>
        <label htmlFor="traffic">Incoming traffic</label>
        <span><b>{total}</b> req/s</span>
      </div>
      <input id="traffic" className={s.slider} type="range" min="0" max="360" step="6"
        value={total} aria-valuetext={total+' requests per second'}
        style={{'--amount':total/3.6+'%'}} onChange={e=>setTotal(Number(e.target.value))}/>
      <div className={s.ends}><span>0</span><span>360 req/s</span></div>
      <div className={s.actions}>
        <button onClick={()=>setTotal(spike ? 120 : 270)}><Zap/>{spike?'Reset traffic':'Spike traffic'}</button>
        <button onClick={()=>setOffline(!offline)}><Power/>{offline?'Restore server':'Stop server'}</button>
      </div>
      <Link href={craft}>Explore SystemCraft <ArrowUpRight/></Link>
    </div>
    <div className={s.canvas}>
      <div className={s.toolbar}>
        <span className={s.health}><i/>{status}</span>
        <button onClick={()=>{setTotal(120);setOffline(false)}}><RotateCcw/>Reset</button>
      </div>
      <div className={s.diagram}>
        <div className={s.hub}><Network/><span>Load balancer</span></div>
        <svg className={s.lines} viewBox="0 0 600 76" preserveAspectRatio="none" aria-hidden="true">
          {['M300 0 V17 Q300 32 285 32 H108 Q93 32 93 47 V76','M300 0 V76','M300 0 V17 Q300 32 315 32 H492 Q507 32 507 47 V76'].map((d,i)=>
            <g key={d} opacity={i<count?1:0.2}>
              <path d={d}/>
              {i<count && total>0 && <path className={s.packet} d={d} style={{animationDuration:(2.3-load/70)+'s'}}/>}
            </g>)}
        </svg>
        <div className={s.nodes}>
          {[1,2,3].map(n=><div key={n} className={s.server} data-off={n>count}>
            <ServerArt/>
            <span>Server {n}</span>
            <strong>{n<=count?load+'%':'Offline'}</strong>
            <div className={s.gauge} aria-hidden="true"><div style={{width:n<=count?load+'%':'0%'}}/></div>
          </div>)}
        </div>
      </div>
      <div role="status" className={s.result}>
        {lost?<CircleAlert/>:<CircleCheck/>}
        <div><strong>{served} of {total} req/s served{lost>0?' · '+lost+' dropped':''}</strong>
          <p>{tip}</p></div>
      </div>
    </div>
  </section>
}
