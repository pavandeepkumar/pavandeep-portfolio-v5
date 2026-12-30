'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Copy, Download, RotateCcw, ShieldCheck, WandSparkles } from 'lucide-react'

import dynamic from 'next/dynamic'
const WebPreview=dynamic(()=>import('./WebPreview'))
const TablePreview=dynamic(()=>import('./TablePreview'))
const LabPreview=dynamic(()=>import('./LabPreview'))
const Security=dynamic(()=>import('./SecurityWorkspace'))
const Studio=dynamic(()=>import('./StudioWorkspace'))
const Paper=dynamic(()=>import('./PaperWorkspace'))
const Money=dynamic(()=>import('./MoneyWorkspace'))
const Media=dynamic(()=>import("./MediaWorkspace"))
const QR=dynamic(()=>import('./QR'))
export default function Workspace({tool}){
  if(tool.engine==='secure')return <Security tool={tool}/>
  if(tool.engine==='studio')return <Studio tool={tool}/>
  if(tool.engine==='paper')return <Paper tool={tool}/>
  if(tool.engine==='money')return <Money tool={tool}/>
  if(tool.engine==="media")return <Media tool={tool}/>
  return tool.engine==='qr'?<QR tool={tool}/>:<TextWorkspace tool={tool}/>
}
function TextWorkspace({tool}){
  const uuid=tool.slug==='uuid-generator'
  const initial=tool.initial??(uuid?'1':'')
  const fields=tool.fields??[]
  const defaults=example=>Object.fromEntries(fields.map(f=>[f.key,(example?f.sample:undefined)??f.initial??'']))
  const [options,setOptions]=useState(()=>defaults(false))
  const timer=useRef(null)
  const [input,setInput]=useState(initial)
  const [mode,setMode]=useState(tool.modes[0])
  const [output,setOutput]=useState('')
  const [message,setMessage]=useState('')
  const [busy,setBusy]=useState(false)
  const current=useRef(null)
  const result=useRef(null)
  function stop(){
    clearTimeout(timer.current)
    current.current?.terminate()
    current.current=null
  }
  useEffect(()=>()=>stop(),[])
  function change(text,choice=mode,values=options){
    setOptions(values)
    stop()
    setBusy(false)
    setInput(text)
    setMode(choice)
    setMessage('')
    setOutput('')
  }
  function run(){
    if(busy){change(input);return}
    setMessage('')
    setOutput('')
    try{
      const worker=new Worker(new URL('./worker.js',import.meta.url),{type:'module'})
      current.current=worker
      setBusy(true)
      function finish({output,error}){
        if(current.current!==worker)return
        stop()
        setBusy(false)
        setOutput(output||'')
        setMessage(error||(output?'Result ready.':'Result is empty.'))
      }
      worker.onmessage=e=>finish(e.data)
      worker.onerror=()=>finish({error:'Processing stopped. Reset and try a smaller sample.'})
      timer.current=setTimeout(()=>finish({error:'Time limit reached. Simplify the pattern or reduce the input.'}),5000)
      worker.postMessage({input,mode,options,limit:tool.limit,slug:tool.slug,engine:tool.engine})
    } catch {stop();setBusy(false);setMessage('Local processing is unavailable. Enable workers in your browser.')}
  }
  async function copy(){
    try{await navigator.clipboard.writeText(output);setMessage('Copied to clipboard.')}
    catch{result.current.select();setMessage('Result selected. Use your device’s copy command.')}
  }
  function download(){
    const url=URL.createObjectURL(new Blob([output],{type:'text/plain;charset=utf-8'}))
    const a=document.createElement('a')
    a.href=url
    const ext={'mock-json':'json','sql-to-json':'json','css-minifier':'css','json-to-csv':'csv','tsv-converter':mode==='CSV to TSV'?'tsv':'csv','csv-to-json':'json','json-to-yaml':'yaml','yaml-to-json':'json','xml-to-json':'json','json-schema':'json','xml-formatter':'xml'}[tool.slug]
    a.download=({'robots-generator':'robots.txt','sitemap-generator':'sitemap.xml'})[tool.slug]||tool.slug+'.'+(ext||'txt')
    a.click()
    setTimeout(()=>URL.revokeObjectURL(url),1000)
  }
  const action=uuid?'Generate UUIDs':mode==='Count'?'Count words':mode
  return <section className="bench" aria-label={tool.name}>
    <div className="bench-top"><span><ShieldCheck/>Processed in this browser</span>
      <button onClick={()=>change(initial,tool.modes[0],defaults(false))}><RotateCcw/>Reset</button></div>
    <div className="panels">
      <div>
        <div className="panel-head"><label htmlFor="source">{tool.label??(uuid?'Quantity':'Input')}</label>
          <button onClick={()=>change(tool.example,tool.modes[0],defaults(true))}><WandSparkles/>Try example</button></div>
        {tool.inputType?<input id="source" type={tool.inputType} step="any" value={input} onChange={e=>change(e.target.value)}/>:uuid||tool.numeric?<input id="source" type="number" min={tool.numeric?.[0]??1} max={tool.numeric?.[1]??tool.limit} value={input} onChange={e=>change(e.target.value)}/>:
          <textarea id="source" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} placeholder="Paste or type here…" value={input} onChange={e=>change(e.target.value)}/>}
        <small>{tool.inputType?'':tool.numeric?tool.numeric.join(' to '):uuid?'1 to 100 identifiers':input.length.toLocaleString('en-US')+' / '+tool.limit.toLocaleString('en-US')+' UTF-16 units'}</small>
        {fields.map(f=>{
          const Field=f.multiline?'textarea':'input'
          return <label key={f.key} className="tool-field">{f.label}
            <Field type={f.type} step={f.type==='number'?'any':undefined} value={options[f.key]} autoComplete="off" spellCheck={false}
              onChange={e=>change(input,mode,{...options,[f.key]:e.target.value})}/>
          </label>
        })}
        <div className="operations">
          {tool.modes.length>1&&<select aria-label="Operation" value={mode} onChange={e=>change(input,e.target.value)}>
            {tool.modes.map(m=><option key={m}>{m}</option>)}
          </select>}
          <button className="primary-action" onClick={run}>{busy?'Cancel':action}<ArrowRight/></button>
        </div>
      </div>
      <div>
        <div className="panel-head"><label htmlFor="result">Result</label>
          <div><button disabled={!output} onClick={copy}><Copy/>Copy</button>
          {!tool.secret&&<button disabled={!output} onClick={download}><Download/>Download</button>}</div></div>
        {tool.slug==='csv-viewer'&&output&&<TablePreview output={output}/>}
        {output&&['meta-preview','open-graph'].includes(tool.slug)&&<WebPreview title={input} options={options} social={tool.slug==='open-graph'}/>}
        {output&&tool.engine==='lab'&&<LabPreview slug={tool.slug} input={input} output={output}/>}
        <textarea id="result" ref={result} readOnly spellCheck={false} placeholder="Your result will appear here." value={output}/>
        <p role="status" className={!output?'notice':''}>{busy?'Processing…':message}</p>
      </div>
    </div>
  </section>
}
