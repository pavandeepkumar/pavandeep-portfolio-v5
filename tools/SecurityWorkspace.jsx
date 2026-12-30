'use client'
import {useEffect,useRef,useState} from 'react'
import {ShieldCheck,RotateCcw,WandSparkles,Copy,Download} from 'lucide-react'

function save(content,name){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([content],{type:'text/plain'}))
  a.download=name
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
export default function SecurityWorkspace({tool}){
  const {slug,modes}=tool
  const cert=slug==='certificate-inspector',check=slug==='checksum-verifier',jwt=slug==='jwt-verifier'
  const password=slug==='password-strength',hmac=slug==='hmac-generator',generate=slug==='keypair-generator'
  const [input,setInput]=useState(''),[key,setKey]=useState(''),[mode,setMode]=useState(modes[0])
  const [file,setFile]=useState(null),[data,setData]=useState(null),[message,notify]=useState('')
  const [busy,pending]=useState(''),[consent,agree]=useState(false)
  const worker=useRef(),timer=useRef(),result=useRef(),privateKey=useRef()
  function stop(){
    clearTimeout(timer.current)
    worker.current?.terminate()
    worker.current=null
    privateKey.current=null
  }
  useEffect(()=>()=>stop(),[])
  function clear(){
    stop();setData(null);notify('');agree(false);pending('')
  }
  function reset(){
    clear();setFile(null);setInput('');setKey('');setMode(modes[0])
  }
  function upload(files){
    clear();setFile(null)
    if(!files.length)return
    if(files.length!==1||files[0].size>(cert?100000:50*1024**2)){notify('Choose one file within the size limit.');return}
    setFile(files[0])
    if(cert)setInput('')
  }
  function execute(example=false){
    clear()
    if(example){setKey('');setInput('');setFile(null)}
    if(generate&&example){notify('ES256 and RS256 both create fresh disposable keys. Choose Generate pair.');return}
    try{
      const w=new Worker(new URL('./security-worker.js',import.meta.url),{type:'module'})
      worker.current=w
      pending(example?'example':'run')
      function finish(value){
        if(worker.current!==w)return
        stop();pending('')
        if(value.error){notify(value.error);return}
        if(example){
          setInput(value.input||'');setKey(value.key||'');setFile(value.file||null)
          notify('Example loaded.')
        }else{
          privateKey.current=value.privateKey
          setData({output:value.output,score:value.score,valid:value.valid})
          notify('Result ready.')
        }
      }
      w.onerror=()=>finish({error:'Local worker unavailable. Check browser support and reload.'})
      w.onmessage=e=>finish(e.data)
      timer.current=setTimeout(()=>finish({error:'Operation timed out. Try a smaller input.'}),30000)
      w.postMessage(example?{slug,mode,example}:{slug,mode,input,key,file})
    }catch{stop();pending('');notify('Cannot start a local worker.')}
  }
  async function exportPrivate(){
    const saved=privateKey.current
    if(!consent||!saved)return
    try{
      const {exportPKCS8}=await import('jose')
      const text=await exportPKCS8(saved)
      if(privateKey.current!==saved)return
      save(text,'test-private-key.pem')
      agree(false);notify('Private key exported. Store the file securely.')
    }catch{notify('Unable to export this key.')}
  }
  const attrs={value:input,id:'secure-source',autoComplete:'off',spellCheck:false,autoCapitalize:'off',autoCorrect:'off',
    maxLength:password?72:100000,onChange:e=>{clear();setInput(e.target.value);if(cert)setFile(null)}}
  return <section className="bench security" aria-label={tool.name}>
    <div className="bench-top"><span><ShieldCheck/>Local processing only</span>
      <button onClick={reset}><RotateCcw/>Reset</button></div>
    <div className="panels">
      <div>
        <div className="panel-head">Test input<button disabled={!!busy} onClick={()=>execute(true)}><WandSparkles/>Try example</button></div>
        <p>{generate?'Generate disposable development keys only. Each run replaces the previous pair.':check?'Use an expected digest from a trusted source.':'Use sample data only. Keep live passwords, tokens and private keys out of this page.'}</p>
        {(cert||check)&&<label className="tool-field" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();upload(e.dataTransfer.files)}}>
          {cert?'Drop or choose one certificate (100 KB)':'Drop or choose one file (50 MB)'}
          <input type="file" onChange={e=>{upload(e.target.files);e.target.value=''}}/>
          {file&&<small>{file.name} · {file.size} bytes</small>}
        </label>}
        {!generate&&<div className="tool-field"><label htmlFor="secure-source">{tool.label}</label>
          {password||check?<input {...attrs} type={password?'password':'text'} autoComplete={password?'new-password':'off'}/>:<textarea {...attrs}/>}
        </div>}
        {hmac&&<label className="tool-field">Test key (UTF-8)<input type="password" value={key} maxLength={8192} autoComplete="new-password" onChange={e=>{clear();setKey(e.target.value)}}/></label>}
        {jwt&&<label className="tool-field">SPKI public key<textarea value={key} maxLength={8192} spellCheck={false} autoComplete="off" onChange={e=>{clear();setKey(e.target.value)}}/></label>}
        <div className="operations">
          {modes.length>1&&<select aria-label="Algorithm" value={mode} onChange={e=>{clear();setMode(e.target.value)}}>
            {modes.map(m=><option key={m}>{m}</option>)}
          </select>}
          <button className="primary-action" disabled={busy==='example'} onClick={()=>busy?clear():execute()}>{busy?'Cancel':generate?'Generate pair':jwt?'Verify signature':check?'Compare checksum':hmac?'Generate HMAC':modes[0]}</button>
        </div>
        <p role="status">{busy?'Processing…':message}</p>
      </div>
      <div>
        <div className="panel-head">{generate?'Public key':'Result'}<div>
          <button disabled={!data} onClick={async()=>{try{await navigator.clipboard.writeText(data.output);notify('Copied.')}catch{result.current.select();notify('Select Copy on your device.')}}}><Copy/>Copy</button>
          <button disabled={!data} onClick={()=>save(data.output,generate?'test-public-key.pem':slug+'.txt')}><Download/>Download</button>
        </div></div>
        {data?.score!==undefined&&<meter min="0" max="4" value={data.score} aria-label="Strength estimate"/>}
        {data?.valid!==undefined&&<strong>{data.valid?'Match':'Check failed'}</strong>}
        <textarea ref={result} readOnly aria-label="Result" value={data?.output||''} placeholder="Your result will appear here." spellCheck={false}/>
        {generate&&data&&<div className="key-warning">
          <label><input type="checkbox" checked={consent} onChange={e=>agree(e.target.checked)}/> I understand that the private key file is unencrypted. Anyone with the file can sign with it.</label>
          <button disabled={!consent} onClick={exportPrivate}>Export unencrypted private key</button>
        </div>}
      </div>
    </div>
  </section>
}
