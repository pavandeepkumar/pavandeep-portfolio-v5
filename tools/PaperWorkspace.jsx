'use client'
import {useEffect,useRef,useState} from 'react'
import {createPortal} from 'react-dom'
import {Printer,Copy,Download,ShieldCheck,RotateCcw,WandSparkles} from 'lucide-react'
import {compose,documentText,exportTable} from './paper.mjs'
const storageKey='portfolio.invoice.v1'
function readInvoices(){
  const records=JSON.parse(localStorage.getItem(storageKey)||'[]')
  if(!Array.isArray(records)||records.length>50||records.some(r=>!r?.values?.title||typeof r.id!=='string'||typeof r.mode!=='string'||Object.values(r.values).some(t=>typeof t!=='string')))throw Error()
  return records
}
function saveFile(text,name){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([text],{type:name.endsWith('.csv')?'text/csv':'text/plain'}))
  a.download=name
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function Sheet({doc,checked,toggle,calendar}){
  return <article className={'sheet'+(calendar?' calendar':'')}>
    <h3>{doc.title}</h3>
    {doc.status&&<strong>{doc.status}</strong>}
    {doc.subtitle&&<p>{doc.subtitle}</p>}
    {doc.sections.map(([heading,value],i)=><div key={i}>{heading&&<h4>{heading}</h4>}<p>{value}</p></div>)}
    {doc.tasks?.map((task,i)=><label key={i}>{toggle?<input type="checkbox" checked={checked.has(i)} onChange={()=>toggle(i)}/>:checked.has(i)?'☑ ':'☐ '}{task}</label>)}
    {doc.rows&&<div className="paper-scroll"><table><thead><tr>{doc.columns.map(c=><th key={c}>{c}</th>)}</tr></thead>
      <tbody>{doc.rows.map((row,i)=><tr key={i}>{row.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody></table></div>}
    {doc.summary?.map(([key,value],i)=><div className="paper-sum" key={i}><span>{key}</span><strong>{value}</strong></div>)}
    {doc.footer&&<p className="paper-foot">{doc.footer}</p>}
  </article>
}
export default function PaperWorkspace({tool}){
  const invoice=tool.slug==='invoice-generator',calendar=tool.slug==='calendar-generator'
  const fields=[{key:'title',label:tool.label,sample:tool.example},...tool.fields]
  const defaults=example=>Object.fromEntries([...fields.map(f=>[f.key,example?f.sample:'']),['status',invoice?'Draft':'']])
  const [values,setValues]=useState(()=>defaults(false))
  const [mode,setMode]=useState(tool.modes[0])
  const [doc,setDoc]=useState(null)
  const [checked,mark]=useState(new Set())
  const [message,notify]=useState('')
  const [records,setRecords]=useState([])
  const [current,setCurrent]=useState('')
  const [confirm,ask]=useState(false)
  const [manual,setManual]=useState(false)
  const reading=useRef(0)
  useEffect(()=>{
    if(invoice)try{setRecords(readInvoices())}catch{notify('Stored invoices unavailable. You can still print a new invoice.')}
    return ()=>{reading.current++}
  },[invoice])
  function update(next,choice=mode,id=current){
    reading.current++
    setValues(next);setMode(choice);setCurrent(id);setDoc(null);mark(new Set());notify('');ask(false);setManual(false)
  }
  function preview(){
    try{setDoc(compose(tool.slug,values,mode));notify('Preview ready.')}
    catch(e){notify(e.message);setDoc(null)}
  }
  function toggle(i){
    const next=new Set(checked)
    if(next.has(i))next.delete(i)
    else next.add(i)
    mark(next)
  }
  async function loadCSV(file){
    const id=++reading.current
    if(!file)return
    if(file.size>50000){notify('Choose a UTF-8 CSV up to 50 KB.');return}
    try{
      const items=new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer())
      if(id===reading.current)update({...values,items})
    }catch{if(id===reading.current)notify('Cannot read this CSV as UTF-8.')}
  }
  function persist(remove=false){
    try{
      const list=readInvoices()
      const id=current||crypto.randomUUID()
      const next=list.filter(r=>r.id!==id)
      if(!remove){
        if(next.length>=50){notify('Delete a saved invoice to make space. Limit 50.');return}
        next.unshift({values,mode,id})
      }
      localStorage.setItem(storageKey,JSON.stringify(next))
      setRecords(next)
      if(remove)update(defaults(false),tool.modes[0],'')
      else setCurrent(id)
      ask(false)
      notify(remove?'Saved invoice deleted.':'Invoice saved on this device.')
    }catch{notify('Cannot write invoice storage. Check available browser storage or download a copy.')}
  }
  const text=doc?documentText(doc,checked):''
  return <section className="bench paper" aria-label={tool.name}>
    <div className="bench-top"><span><ShieldCheck/>Prepared on your device</span>
      <button onClick={()=>update(defaults(false),tool.modes[0],'')}><RotateCcw/>Reset</button></div>
    <div className="panels">
      <div>
        <div className="panel-head">Details<button onClick={()=>update(defaults(true),tool.modes[0],'')}><WandSparkles/>Try example</button></div>
        {invoice&&<div className="paper-library">
          <label>Saved invoices ({records.length})
            <select value={current} onChange={e=>{
              const record=records.find(r=>r.id===e.target.value)
              if(record)update(record.values,record.mode,record.id)
              else update(defaults(false),tool.modes[0],'')
            }}>
              <option value="">New invoice</option>
              {records.map(r=><option key={r.id} value={r.id}>{r.values.title} · {r.values.client.slice(0,25)} · {r.values.status}</option>)}
            </select>
          </label>
          <small>Saving stores an unencrypted copy in this browser. Reset clears only the open form.</small>
          {current&&<div className="operations">{confirm?<><button onClick={()=>persist(true)}>Confirm deletion</button><button onClick={()=>ask(false)}>Cancel</button></>:<button onClick={()=>ask(true)}>Delete saved invoice</button>}</div>}
        </div>}
        {tool.slug==='expense-tracker'&&<label className="tool-field">Load CSV (optional, 50 KB)
          <input type="file" accept=".csv,text/csv" onChange={e=>{loadCSV(e.target.files[0]);e.target.value=''}}/>
        </label>}
        {fields.map(f=>{
          const Field=f.multiline?'textarea':'input'
          return <label key={f.key} className="tool-field">{f.label}
            <Field value={values[f.key]??''} type={f.type} autoComplete="off" spellCheck={false}
              step={f.type==='number'?'any':undefined} maxLength={f.multiline?50000:160}
              onChange={e=>update({...values,[f.key]:e.target.value})}/>
          </label>
        })}
        {invoice&&<label className="tool-field">Payment status<select value={values.status} onChange={e=>update({...values,status:e.target.value})}>
          {['Draft','Sent','Paid','Overdue'].map(t=><option key={t}>{t}</option>)}</select></label>}
        <div className="operations">
          {tool.modes.length>1&&<select aria-label={calendar?'Week starts':'Currency'} value={mode} onChange={e=>update(values,e.target.value)}>
            {tool.modes.map(m=><option key={m}>{m}</option>)}
          </select>}
          <button className="primary-action" onClick={preview}>{tool.modes.length>1?'Build preview':mode}</button>
        </div>
        <p role="status" className={doc?'':'notice'}>{message}</p>
      </div>
      <div>
        <div className="panel-head">Preview<div>
          <button disabled={!doc} onClick={async()=>{try{await navigator.clipboard.writeText(text);notify('Copied.')}catch{setManual(true);notify('Copy the text below the preview.')}}}><Copy/>Copy</button>
          <button disabled={!doc} onClick={()=>saveFile(text,tool.slug+'.txt')}><Download/>Download</button>
        </div></div>
        {doc?<><Sheet {...{doc,checked,toggle,calendar}}/>
          {manual&&<textarea aria-label="Copy document" value={text} readOnly onFocus={e=>e.target.select()}/>}
          <div className="operations">
            <button onClick={()=>window.print()}><Printer/>Print / PDF</button>
            {doc.rows&&<button onClick={()=>saveFile(exportTable(doc),tool.slug+'.csv')}>Export CSV</button>}
            {invoice&&<button onClick={()=>persist()}>{current?'Update saved invoice':'Save on this device'}</button>}
          </div>
          {createPortal(<div aria-hidden="true" className="print-sheet"><Sheet {...{doc,checked,calendar}}/></div>,document.body)}
        </>:<p>{tool.explanation}</p>}
      </div>
    </div>
  </section>
}
