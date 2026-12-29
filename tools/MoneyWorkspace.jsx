'use client'
import {useState,useRef} from 'react'
import Link from 'next/link'
import {RotateCcw,ShieldCheck,Download,Copy,WandSparkles,ArrowRight} from 'lucide-react'
import {calculate,formatINR,summary} from './money.mjs'

const references={
  'income-tax':['Income Tax Department · AY 2026–27','https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/itr-2/itr-2-faqs'],
  'gst-calculator':['CBIC · GST overview','https://cbic-gst.gov.in/about-gst.html'],
  'emi-calculator':['SEBI · EMI calculator','https://investor.sebi.gov.in/calc/emi.html'],
  'sip-calculator':['SEBI · SIP calculator','https://investor.sebi.gov.in/calculators/sip_calculator.html']
}
function save(name,text,type){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([text],{type}))
  a.download=name
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
export default function MoneyWorkspace({tool}){
  const fields=[{key:'amount',label:tool.label,sample:tool.example},...tool.fields]
  const [values,setValues]=useState({})
  const [mode,select]=useState(tool.modes[0])
  const [report,show]=useState(null)
  const [message,notify]=useState('')
  const fallback=useRef()
  const source=references[tool.slug]
  function update(v,m=mode){
    setValues(v);select(m);notify('');show(null)
  }
  function submit(e){
    e.preventDefault()
    try{show(calculate(tool.slug,values,mode));notify('Estimate ready.')}
    catch(error){show(null);notify(error.message)}
  }
  const sum=report?.parts.reduce((n,p)=>n+Math.abs(p[1]),0)
  const output=report?tool.name+'\n'+mode+'\n'+fields.map(f=>f.label+' — '+values[f.key]).join('\n')+'\n\n'+summary(report)+'\n\n'+tool.explanation:''
  return <section className="bench money" aria-label={tool.name}>
    <div className="bench-top"><span><ShieldCheck/>Calculated on your device</span>
      <button onClick={()=>update({},tool.modes[0])}><RotateCcw/>Reset</button></div>
    <div className="panels">
      <div>
        <div className="panel-head">Your figures<button onClick={()=>update(Object.fromEntries(fields.map(f=>[f.key,f.sample])),tool.modes[0])}><WandSparkles/>Try example</button></div>
        <form onSubmit={submit}>
          {fields.map(f=><label key={f.key} className="tool-field">{f.label}
            <input inputMode="decimal" autoComplete="off" maxLength={20} placeholder={f.sample}
              value={values[f.key]??''} onChange={e=>update({...values,[f.key]:e.target.value})}/>
          </label>)}
          <div className="operations">
            {tool.modes.length>1&&<select aria-label="Calculation method" value={mode} onChange={e=>update(values,e.target.value)}>
              {tool.modes.map(m=><option key={m}>{m}</option>)}
            </select>}
            <button className="primary-action">{tool.modes.length===1?mode:'Calculate'}<ArrowRight/></button>
          </div>
        </form>
        <p role="status" className={report?'':'notice'}>{message}</p>
      </div>
      <div>
        <div className="panel-head">Breakdown<div>
          <button disabled={!report} onClick={async()=>{
            try{await navigator.clipboard.writeText(output);notify('Copied.')}
            catch{fallback.current.hidden=false;fallback.current.select();notify('Select Copy on your device.')}
          }}><Copy/>Copy</button>
          <button disabled={!report} onClick={()=>save(tool.slug+'.txt',output,'text/plain')}><Download/>Download</button>
        </div></div>
        {report?<div className="amounts">
          <small>{report.title}</small><strong>{formatINR.format(report.value)}</strong>
          {sum>0&&report.parts.every(p=>p[1]>=0)&&<div className="amount-bar" aria-hidden="true">{report.parts.map(([key,value])=><i key={key} style={{width:value/sum*100+'%'}}/>)}</div>}
          <dl>{[...report.parts,...report.extra].map(([name,value],i)=><div key={name}>
            <dt>{i<report.parts.length&&<i/>}{name}</dt><dd>{formatINR.format(value)}</dd>
          </div>)}</dl>
          {report.schedule&&<button onClick={()=>save('loan-schedule.csv',report.schedule.map(row=>row.join(',')).join('\r\n'),'text/csv')}><Download/>Loan schedule CSV</button>}
          <textarea ref={fallback} hidden readOnly aria-label="Summary to copy" value={output}/>
        </div>:<p className="amount-empty">{tool.explanation}</p>}
        <p className="money-note">For illustration only. {tool.slug==='income-tax'||tool.slug==='gst-calculator'?'Confirm the applicable tax rules before filing.':'Actual amounts may differ. Returns are not guaranteed.'}</p>
        {source&&<Link href={source[1]}>{source[0]} ↗</Link>}
      </div>
    </div>
  </section>
}
