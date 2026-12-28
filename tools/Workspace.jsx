'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Copy, Download, RotateCcw, ShieldCheck, WandSparkles } from 'lucide-react'

export default function Workspace({tool}){
  const uuid=tool.slug==='uuid-generator'
  const initial=uuid?'1':''
  const [input,setInput]=useState(initial)
  const [mode,setMode]=useState(tool.modes[0])
  const [output,setOutput]=useState('')
  const [message,setMessage]=useState('')
  const [busy,setBusy]=useState(false)
  const current=useRef(null)
  const result=useRef(null)
  function stop(){
    current.current?.terminate()
    current.current=null
  }
  useEffect(()=>()=>stop(),[])
  function change(text,choice=mode){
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
        setMessage(error||'Result ready.')
      }
      worker.onmessage=e=>finish(e.data)
      worker.onerror=()=>finish({error:'Processing stopped. Reset and try a smaller sample.'})
      worker.postMessage({input,mode,limit:tool.limit,slug:tool.slug})
    } catch {setMessage('Local processing is unavailable. Enable workers in your browser.')}
  }
  async function copy(){
    try{await navigator.clipboard.writeText(output);setMessage('Copied to clipboard.')}
    catch{result.current.select();setMessage('Result selected. Use your device’s copy command.')}
  }
  function download(){
    const url=URL.createObjectURL(new Blob([output],{type:'text/plain;charset=utf-8'}))
    const a=document.createElement('a')
    a.href=url
    a.download=tool.slug+'.txt'
    a.click()
    setTimeout(()=>URL.revokeObjectURL(url),1000)
  }
  const action=uuid?'Generate UUIDs':mode==='Count'?'Count words':mode
  return <section className="bench" aria-label={tool.name}>
    <div className="bench-top"><span><ShieldCheck/>Processed in this browser</span>
      <button onClick={()=>change(initial,tool.modes[0])}><RotateCcw/>Reset</button></div>
    <div className="panels">
      <div>
        <div className="panel-head"><label htmlFor="source">{uuid?'Quantity':'Input'}</label>
          <button onClick={()=>change(tool.example,tool.modes[0])}><WandSparkles/>Try example</button></div>
        {uuid?<input id="source" type="number" min="1" max={tool.limit} value={input} onChange={e=>change(e.target.value)}/>:
          <textarea id="source" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} placeholder="Paste or type here…" value={input} onChange={e=>change(e.target.value)}/>}
        <small>{uuid?'1 to 100 identifiers':input.length.toLocaleString('en-US')+' / '+tool.limit.toLocaleString('en-US')+' UTF-16 units'}</small>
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
          <button disabled={!output} onClick={download}><Download/>Download</button></div></div>
        <textarea id="result" ref={result} readOnly spellCheck={false} placeholder="Your result will appear here." value={output}/>
        <p role="status" className={!output?'notice':''}>{busy?'Processing…':message}</p>
      </div>
    </div>
  </section>
}
