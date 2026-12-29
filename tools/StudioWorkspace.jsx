'use client'
import {useEffect,useRef,useState} from 'react'
import {RotateCcw,ShieldCheck,WandSparkles} from 'lucide-react'
import {diagram} from './relations.mjs'
import {consoleFrame,markupPreview} from './sandbox.mjs'

function save(text,name){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([text],{type:name.endsWith('.svg')?'image/svg+xml':'text/plain'}))
  a.download=name
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function clock(seconds){
  return [Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,'0')).join(':')
}
export default function Studio({tool}){
  const dataset=tool.slug==='dataset-explorer',timer=tool.slug==='countdown',speech=tool.slug==='text-to-speech'
  const playground=tool.slug==='code-playground',er=tool.slug==='er-diagram'
  const [mode,select]=useState(tool.modes[0])
  const js=mode==='JavaScript console'
  const [source,setSource]=useState('')
  const [query,setQuery]=useState(''),[column,setColumn]=useState('')
  const [message,notify]=useState(''),[output,setOutput]=useState(null)
  const [busy,working]=useState(false),[copied,feedback]=useState('')
  const [voices,setVoices]=useState([]),[voice,choose]=useState(''),[rate,speed]=useState('1')
  const [seconds,show]=useState(null)
  const file=useRef(),job=useRef(0),cleanup=useRef(null),frame=useRef()
  function stop(){
    job.current++
    cleanup.current?.()
    cleanup.current=null
  }
  useEffect(()=>{
    const api=speech&&window.speechSynthesis
    function refresh(){setVoices(api.getVoices().filter(v=>v.localService))}
    if(api){refresh();api.addEventListener('voiceschanged',refresh)}
    return ()=>{stop();if(api)api.removeEventListener('voiceschanged',refresh)}
  },[speech])
  function clear(){
    stop();setOutput(null);working(false);notify('');show(null);feedback('')
  }
  function reset(example=false){
    clear()
    if(file.current)file.current.value=''
    setQuery('');setColumn('');speed('1');choose('')
    if(!example)select(tool.modes[0])
    setSource(example?js?'const scores = [7, 8, 9]\nconsole.log(scores.reduce((a,b) => a+b, 0))':tool.example:'')
  }
  function begin(n){
    stop()
    const id=job.current,deadline=Date.now()+n*1000
    show(n);working(true);notify('Timer ready. Counting down.')
    const interval=setInterval(()=>{
      if(id!==job.current)return
      const left=Math.max(0,Math.ceil((deadline-Date.now())/1000))
      show(left)
      if(!left){stop();working(false);notify('Time is up.')}
    },200)
    cleanup.current=()=>clearInterval(interval)
  }
  async function run(page=0){
    if(busy){stop();working(false);notify(timer?'Paused.':'Stopped.');return}
    clear()
    const id=job.current
    try{
      if(dataset){
        const data=file.current.files[0]||(source?new File([source],'example.csv'):null)
        if(!data||data.size>25*1024**2)throw Error('Choose a UTF-8 CSV up to 25 MB or load the example.')
        working(true)
        const worker=new Worker(new URL('./dataset-worker.js',import.meta.url),{type:'module'})
        function finish(value){
          if(id!==job.current)return
          stop();working(false)
          if(value.error)notify(value.error)
          else{setOutput(value);notify('Results ready.')}
        }
        const timeout=setTimeout(()=>finish({error:'Time limit reached. Try fewer rows.'}),30000)
        cleanup.current=()=>{clearTimeout(timeout);worker.terminate()}
        worker.onmessage=({data})=>{
          if(id!==job.current)return
          if(data.progress!==undefined)notify('Scanned '+data.progress+' rows')
          else finish(data)
        }
        worker.onerror=()=>finish({error:'Cannot read this CSV. Check formatting.'})
        worker.postMessage({file:data,query,column,page})
        return
      }
      if(!source.trim())throw Error('Enter a value or load the example.')
      if(timer){
        const parts=/^(\d{1,2}):([0-5]\d):([0-5]\d)$/.exec(source.trim())
        const n=parts&&+parts[1]*3600 + +parts[2]*60 + +parts[3]
        if(!n)throw Error('Use HH:MM:SS from 00:00:01 through 99:59:59.')
        begin(seconds||n)
        return
      }
      if(speech){
        const api=window.speechSynthesis
        const chosen=voices.find(v=>v.voiceURI===voice)||voices[0]
        if(!chosen||!api){notify('No installed local voice available in this browser.');return}
        const utterance=new SpeechSynthesisUtterance(source)
        utterance.voice=chosen;utterance.lang=chosen.lang;utterance.rate=Number(rate)
        utterance.onend=()=>{if(id===job.current){working(false);notify('Reading complete.')}}
        utterance.onerror=()=>{if(id===job.current){working(false);notify('Reading unavailable. Try another installed voice.')}}
        cleanup.current=()=>api.cancel()
        working(true);notify('Voice ready. Reading aloud.');api.speak(utterance)
        return
      }
      if(er)setOutput({text:diagram(source)})
      else if(js){
        working(true)
        const timeout=setTimeout(()=>finish('The sandbox did not respond.'),4000)
        function finish(text){
          if(id!==job.current)return
          stop();working(false);setOutput({text});notify('Console ready.')
        }
        function receive(event){
          if(event.source===frame.current?.contentWindow&&typeof event.data?.text==='string')finish(event.data.text)
        }
        window.addEventListener('message',receive)
        cleanup.current=()=>{clearTimeout(timeout);window.removeEventListener('message',receive)}
        setOutput({bridge:consoleFrame()})
        return
      }else{
        const html=await markupPreview(source)
        if(id!==job.current)return
        setOutput({html})
      }
      notify('Preview ready.')
    }catch(e){stop();working(false);notify(e.message)}
  }
  const text=dataset&&output?[output.header,...output.rows].map(r=>r.join('\t')).join('\n'):er||js?output?.text:timer&&seconds!=null?clock(seconds):source
  return <section className="bench studio" aria-label={tool.name}>
    <div className="bench-top"><span><ShieldCheck/>Local browser session</span>
      <button onClick={()=>reset()}><RotateCcw/>Reset</button></div>
    <div className="panels">
      <div>
        <div className="panel-head">Input<button onClick={()=>reset(true)}><WandSparkles/>Try example</button></div>
        {dataset?<div onDragOver={e=>e.preventDefault()} onDrop={e=>{
          e.preventDefault();clear();setSource('');file.current.files=e.dataTransfer.files
        }}>
          <label>Drop or choose a CSV · 25 MB maximum<input type="file" ref={file} accept=".csv,text/csv" onChange={()=>{clear();setSource('')}}/></label>
          {source&&<small>Loaded the three-row example.</small>}
          <label className="tool-field">Filter across columns<input value={query} onChange={e=>{clear();setQuery(e.target.value)}}/></label>
          <label className="tool-field">Numeric column (optional)<input value={column} onChange={e=>{clear();setColumn(e.target.value)}}/></label>
        </div>:timer?<label>Duration (HH:MM:SS)<input value={source} maxLength={8} onChange={e=>{clear();setSource(e.target.value)}}/></label>:
          <textarea aria-label="Source" maxLength={speech?2000:20000} placeholder={er?'table: id, name':speech?'Type your text…':'Type your code…'} value={source}
            spellCheck={false} onChange={e=>{clear();setSource(e.target.value)}}/>}
        {speech&&<>
          <label>Installed voice<select value={voice} onChange={e=>{clear();choose(e.target.value)}}>
            <option value="">First available local voice</option>{voices.map(v=><option key={v.voiceURI} value={v.voiceURI}>{v.name} · {v.lang}</option>)}
          </select></label>
          <label>Speed · {rate}×<input type="range" min=".5" max="2" step=".1" value={rate} onChange={e=>{clear();speed(e.target.value)}}/></label>
        </>}
        <div className="operations">
          {playground&&<select aria-label="Language" value={mode} onChange={e=>{clear();select(e.target.value);setSource('')}}>
            {tool.modes.map(m=><option key={m}>{m}</option>)}
          </select>}
          <button className="primary-action" onClick={()=>run()}>{busy?timer?'Pause':'Stop':timer&&seconds?'Resume':playground?'Run example':tool.modes[0]}</button>
        </div>
        <p role="status">{message}</p>
      </div>
      <div>
        <div className="panel-head">Result<div>
          <button disabled={!text} onClick={async()=>{try{await navigator.clipboard.writeText(text);feedback('Copied.')}catch{feedback('Clipboard unavailable. Use Download.')}}}>Copy</button>
          <button disabled={!text} onClick={()=>save(text,tool.slug+(er?'.svg':'.txt'))}>Download</button>
        </div></div>
        {copied&&<p>{copied}</p>}
        {timer&&<div className="timer-face">{clock(seconds??0)}</div>}
        {speech&&<p>{voices.length} local voices · {source.length} / 2,000 characters</p>}
        {output?.html&&<iframe className="lab-frame" title="Isolated markup" sandbox="" srcDoc={output.html}/>}
        {output?.bridge&&busy&&<iframe hidden title="Console" sandbox="allow-scripts" srcDoc={output.bridge} ref={frame}
          onLoad={()=>frame.current?.contentWindow?.postMessage(source,'*')}/>}
        {er&&output&&<img className="relation-chart" src={'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(output.text)} alt="Table relationships from the source"/>}
        {js&&output?.text&&<textarea readOnly aria-label="Console result" value={output.text}/>}
        {dataset&&output&&<>
          <p>{output.matches} matching rows of {output.total}</p>
          {column&&<p>{output.numeric?'Numeric rows '+output.numeric+' · Sum '+output.sum+' · Min '+output.min+' · Max '+output.max:'No numeric values.'}</p>}
          <div className="dataset-scroll" tabIndex={0}><table><thead><tr>{output.header.map(h=><th key={h}>{h}</th>)}</tr></thead>
            <tbody>{output.rows.map((row,i)=><tr key={i}>{row.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody></table></div>
          <div className="operations">
            <button disabled={!output.page} onClick={()=>run(output.page-1)}>Earlier rows</button>
            <span>Page {output.page+1}</span>
            <button disabled={(output.page+1)*50>=output.matches} onClick={()=>run(output.page+1)}>More rows</button>
          </div>
        </>}
        {!timer&&!speech&&!output&&<p>{tool.explanation}</p>}
      </div>
    </div>
  </section>
}
