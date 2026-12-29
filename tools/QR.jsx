'use client'
import {useEffect,useRef,useState} from 'react'
import {Camera, Download, RotateCcw, ShieldCheck} from 'lucide-react'

async function encode(text){
  if(!text || new TextEncoder().encode(text).length>1000)throw Error('Use 1 to 1,000 UTF-8 bytes.')
  const QR=(await import('qrcode')).default
  const settings={errorCorrectionLevel:'M',margin:4,scale:8}
  const png=await QR.toDataURL(text,settings)
  const svg=await QR.toString(text,{...settings,type:'svg'})
  return {png,svg}
}
async function read(source){
  const w=source.videoWidth||source.width,h=source.videoHeight||source.height
  if(!w||!h)throw Error('Wait for the camera to focus and try again.')
  const ratio=Math.min(1,1800/Math.max(w,h))
  const canvas=document.createElement('canvas')
  canvas.width=Math.max(1,Math.round(w*ratio))
  canvas.height=Math.max(1,Math.round(h*ratio))
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='white'
  ctx.fillRect(0,0,canvas.width,canvas.height)
  ctx.drawImage(source,0,0,canvas.width,canvas.height)
  const pixels=ctx.getImageData(0,0,canvas.width,canvas.height)
  const decode=(await import('jsqr')).default
  const code=decode(pixels.data,pixels.width,pixels.height)
  if(!code?.data)throw Error('No readable text QR code. Try a sharper image with the full border.')
  return code.data
}

export default function QR({tool}){
  const scan=tool.slug==='qr-scanner'
  const video=useRef(null),file=useRef(null),stream=useRef(null),job=useRef(0)
  const [active,setActive]=useState(false)
  const [busy,setBusy]=useState(false)
  const [text,setText]=useState('')
  const [output,setOutput]=useState(null)
  const [message,setMessage]=useState('')
  function stop(){
    job.current++
    stream.current?.getTracks().forEach(track=>track.stop())
    stream.current=null
    if(video.current)video.current.srcObject=null
  }
  useEffect(()=>{
    function hide(){if(document.hidden&&scan)reset()}
    document.addEventListener('visibilitychange',hide)
    return ()=>{document.removeEventListener('visibilitychange',hide);stop()}
  },[scan])
  function reset(value=''){
    stop()
    if(file.current)file.current.value=''
    setBusy(false);setActive(false);setMessage('');setOutput(null);setText(value)
  }
  async function run(task){
    const id=++job.current
    setBusy(true);setOutput(null);setMessage('')
    try{
      const data=await task(id)
      if(job.current===id && data){setOutput(data);setMessage(scan?'Code read. Check the text before using it.':'QR code ready.')}
    }catch(e){if(job.current===id)setMessage(e.message)}
    finally{if(job.current===id)setBusy(false)}
  }
  function camera(){
    reset()
    run(async id=>{
      let media
      try{media=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'},audio:false})}
      catch{throw Error('Camera unavailable or permission declined. Choose a picture instead.')}
      if(id!==job.current){media.getTracks().forEach(t=>t.stop());return}
      stream.current=media
      video.current.srcObject=media
      setActive(true)
    })
  }
  function picture(image){
    reset()
    run(async()=>{
      if(!image||!['image/png','image/jpeg','image/webp'].includes(image.type)||image.size>8*1024**2)
        throw Error('Choose a PNG, JPEG or WebP up to 8 MB.')
      let bitmap
      try{bitmap=await createImageBitmap(image)}
      catch{throw Error('Cannot open this image. Try another PNG or JPEG.')}
      try{
        if(bitmap.width*bitmap.height>24000000)throw Error('Choose an image under 24 megapixels.')
        return await read(bitmap)
      }finally{bitmap.close()}
    })
  }
  function save(ext){
    const a=document.createElement('a')
    a.href=ext==='png'?output.png:URL.createObjectURL(new Blob([output.svg],{type:'image/svg+xml'}))
    a.download='qr-code.'+ext
    a.click()
    if(ext==='svg')setTimeout(()=>URL.revokeObjectURL(a.href),1000)
  }
  return <section className="bench" aria-label={tool.name}>
    <div className="bench-top"><span><ShieldCheck/>Processed on this device</span>
      <button onClick={()=>reset()}><RotateCcw/>{busy?'Cancel':'Reset'}</button></div>
    <div className="panels">
      <div>
        <div className="panel-head">{scan?'QR image':'Text or URL'}
          <button onClick={()=>{
            reset(tool.example)
            if(scan)run(async()=>{const image=new Image();image.src=(await encode(tool.example)).png;await image.decode();return read(image)})
          }}>Try example</button>
        </div>
        {scan?<div onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();picture(e.dataTransfer.files[0])}}>
          <label>Choose or drop a PNG, JPEG or WebP up to 8 MB
            <input ref={file} type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>picture(e.target.files[0])}/>
          </label>
          <video hidden={!active} autoPlay muted playsInline ref={video} style={{width:'100%'}}/>
          <p>Allow camera access to scan one frame. Reset turns it off.</p>
          <div className="operations">
            <button disabled={busy} className="primary-action" onClick={active?()=>run(async id=>{
              try{return await read(video.current)}
              finally{if(job.current===id){stream.current?.getTracks().forEach(t=>t.stop());stream.current=null;video.current.srcObject=null;setActive(false)}}
            }):camera}><Camera/>{active?'Scan frame':'Use camera'}</button>
          </div>
        </div>:<>
          <textarea aria-label="Text or URL" value={text} spellCheck={false} onChange={e=>reset(e.target.value)}/>
          <small>{new TextEncoder().encode(text).length} / 1,000 UTF-8 bytes</small>
          <div className="operations"><button disabled={busy} className="primary-action" onClick={()=>run(()=>encode(text))}>Generate QR code</button></div>
        </>}
      </div>
      <div>
        <div className="panel-head">{scan?'Decoded text':'Preview'}
          {scan?<button disabled={!output} onClick={async()=>{
            try{await navigator.clipboard.writeText(output);setMessage('Copied.')}
            catch{document.getElementById('result').select();setMessage('Text selected. Use your copy command.')}
          }}>Copy</button>:<div>{['png','svg'].map(ext=><button key={ext} disabled={!output} onClick={()=>save(ext)}><Download/>{ext.toUpperCase()}</button>)}</div>}
        </div>
        {scan?<textarea readOnly id="result" aria-label="Decoded text" value={output||''}/>:
          output?<img src={output.png} alt="Generated QR code" style={{width:'100%',maxWidth:380,margin:'auto'}}/>:<p>Enter text or load the sample to preview your code.</p>}
        <p role="status">{busy?'Processing…':message}</p>
      </div>
    </div>
  </section>
}
