'use client'
import {useEffect,useRef,useState} from 'react'
import {ArrowLeft,ArrowRight,Download,FileUp,RotateCcw,ShieldCheck,WandSparkles} from 'lucide-react'

function Preview({blob,...props}){
  const [url,setURL]=useState()
  useEffect(()=>{
    const src=URL.createObjectURL(blob)
    setURL(src)
    return ()=>URL.revokeObjectURL(src)
  },[blob])
  return <img src={url} {...props}/>
}
function download(blob,name){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(blob);a.download=name;a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function size(n){return n.toLocaleString('en-US')+' bytes'}

export default function Media({tool}){
  const s=tool.slug
  const image=tool.category==='images'||s==='images-to-pdf'
  const multiple=['merge-pdf','images-to-pdf','batch-images','collage-maker'].includes(s)
  const order=multiple||s==='reorder-pdf'
  const raster=['pdf-to-images','compress-pdf'].includes(s)
  const picking=s==='image-color-picker'
  const formatChoice=(image&&!['image-color-picker','image-to-base64','favicon-generator','images-to-pdf'].includes(s))||s==='pdf-to-images'
  const range=['extract-pdf-pages','delete-pdf-pages','rotate-pdf','number-pdf','watermark-pdf','annotate-pdf','split-pdf','pdf-to-images'].includes(s)
  const defaults={format:['compress-image','compress-pdf','images-to-pdf'].includes(s)?'jpeg':'png',
    width:320,height:200,x:0,y:0,lock:true,prefix:true,quality:80,range:s==='delete-pdf-pages'?'1':'',
    scale:1.5,angle:90,columns:2,label:s==='annotate-pdf'?'Reviewed':'DRAFT',opacity:70,left:10,top:20}
  const [files,setFiles]=useState([]),[pages,setPages]=useState([])
  const [o,set]=useState(defaults),[result,setResult]=useState(null)
  const [status,notify]=useState(''),[busy,setBusy]=useState(false)
  const task=useRef(),picker=useRef(),drag=useRef()
  const total=files.reduce((n,f)=>n+f.size,0)
  useEffect(()=>()=>task.current?.abort(),[])
  function reset(){
    task.current?.abort()
    setBusy(false);setFiles([]);setPages([]);setResult(null);notify('');set(defaults)
    picker.current.value=''
  }
  function change(values){
    set({...o,...values});setResult(null);notify('')
  }
  function move(i,j){
    if(i===j||i<0||j<0||j>=pages.length||busy)return
    const next=pages.slice()
    next.splice(j,0,...next.splice(i,1))
    setPages(next);setResult(null);notify('Moved to position '+(j+1)+'.')
  }
  async function execute(action,incoming=[]){
    task.current?.abort()
    const controller=new AbortController()
    const {signal}=controller
    task.current=controller
    setBusy(true);setResult(null);notify('Processing…')
    const timer=setTimeout(()=>controller.abort('timeout'),45000)
    const worker=(action,items)=>new Promise((resolve,reject)=>{
      const w=new Worker(new URL('./media-worker.js',import.meta.url),{type:'module'})
      const cancel=()=>{w.terminate();reject(Error('Cancelled.'))}
      signal.addEventListener('abort',cancel,{once:true})
      function finish(data){
        w.terminate();signal.removeEventListener('abort',cancel)
        if(data.error)reject(Error(data.error))
        else resolve(data)
      }
      w.onmessage=e=>finish(e.data)
      w.onerror=()=>finish({error:'File processing failed. Try a smaller file or another browser.'})
      w.postMessage({action,image,multiple,slug:s,files:items,pages:pages.map(({index,page})=>({index,page})),options:o})
    })
    async function render(items,slug){
      const {render}=await import('./render-pdf')
      signal.throwIfAborted()
      return render(items,signal,msg=>{if(!signal.aborted)notify(msg)},slug,o)
    }
    try{
      if(action==='run'){
        if(!pages.length)throw Error('Choose a file or load the example first.')
        const output=raster?await render(files,s):(await worker('run',files)).output
        signal.throwIfAborted()
        setResult(output);notify('Result ready.')
      }else{
        setFiles([]);setPages([]);set(defaults)
        const items=action==='example'?(await worker('example',[])).samples:incoming
        signal.throwIfAborted()
        if(!items.length||items.length>(multiple?12:1))throw Error(multiple?'Choose 1 to 12 files together.':'Choose one file.')
        if(items.some(f=>!f.size)||items.reduce((n,f)=>n+f.size,0)>25*1024**2)throw Error('Choose nonempty files up to 25 MB combined.')
        const list=image?(await worker('preview',items)).pages:await render(items)
        signal.throwIfAborted()
        if(!list.length)throw Error('No pages found.')
        if(s==='crop-image')set({...defaults,width:Math.ceil(list[0].width/2),height:Math.ceil(list[0].height/2)})
        setPages(list);setFiles(items);notify('Preview loaded.')
      }
    }catch(e){if(!signal.aborted)notify(e.message)}
    finally{
      clearTimeout(timer)
      if(task.current===controller){
        if(signal.reason==='timeout')notify('Time limit reached. Try a smaller file.')
        setBusy(false)
      }
    }
  }
  function field(key,label,type='number',choices=[]){
    const attrs={value:o[key],onChange:e=>change({[key]:type==='checkbox'?e.target.checked:e.target.value})}
    return <label>{label}{type==='range'&&' · '+o[key]+'%'}
      {choices.length?<select {...attrs}>{choices.map(v=><option key={v} value={v}>{v}</option>)}</select>:
        <input {...attrs} type={type} checked={type==='checkbox'?o[key]:undefined} maxLength={key==='label'?80:300}
          min={type==='range'?1:undefined} max={type==='range'?key==='top'||key==='left'?80:100:undefined}/>}
    </label>
  }
  return <section className="bench media" aria-label={tool.name}>
    <div className="bench-top"><span><ShieldCheck/>Files stay on your device</span>
      <button onClick={reset}><RotateCcw/>{busy?'Cancel':'Reset'}</button></div>
    <div className="panels">
      <div>
        <div className="panel-head">Source<button disabled={busy} onClick={()=>execute('example')}><WandSparkles/>Try example</button></div>
        <label className="filedrop" onDragOver={e=>e.preventDefault()} onDrop={e=>{
          e.preventDefault();if(!busy)execute('load',Array.from(e.dataTransfer.files))
        }}>
          <FileUp/><strong>Drop or choose {multiple?'files':'a file'}</strong>
          <small>{image?'PNG, JPEG, WebP · 16 MP each, 32 MP total':'PDF · up to 60 pages'} · 25 MB total{multiple?' · up to 12 files':''}</small>
          <input ref={picker} disabled={busy} type="file" multiple={multiple} accept={image?'image/png,image/jpeg,image/webp':'application/pdf'}
            onChange={e=>{const items=Array.from(e.target.files);e.target.value='';if(items.length)execute('load',items)}}/>
        </label>
        {!!pages.length&&<>
          <p>{size(total)} · {image?pages.length+' image(s)':pages.length+' page(s)'}</p>
          {!image&&files.map((f,i)=><small key={i}>{f.name} · {pages.filter(p=>p.index===i).length} pages<br/></small>)}
          {order&&<p>Drag thumbnails or use the arrow buttons to change the order.</p>}
          {picking&&<p>Tap a pixel in the preview or enter coordinates.</p>}
          <div className={'thumbs'+(pages.length===1?' solo':'')}>
            {pages.map((p,i)=><figure key={p.index+'-'+p.page} draggable={order&&!busy}
              onDragStart={e=>{drag.current=i;e.dataTransfer.setData('text/plain',String(i))}}
              onDragOver={e=>e.preventDefault()} onDragEnd={()=>drag.current=null}
              onDrop={e=>{e.preventDefault();if(order&&drag.current!=null)move(drag.current,i)}}>
              <Preview blob={p.thumb} draggable={false} alt={'Source '+(i+1)} onClick={e=>{
                if(!picking||busy)return
                const r=e.currentTarget.getBoundingClientRect()
                change({x:Math.floor((e.clientX-r.left)*p.width/r.width),y:Math.floor((e.clientY-r.top)*p.height/r.height)})
              }}/>
              <figcaption>{files[p.index].name} · {image?p.width+' × '+p.height:'p. '+(p.page+1)}</figcaption>
              {order&&<div><button disabled={busy||!i} aria-label={'Move item '+(i+1)+' earlier'} onClick={()=>move(i,i-1)}><ArrowLeft/></button>
                <button disabled={busy||i===pages.length-1} aria-label={'Move item '+(i+1)+' later'} onClick={()=>move(i,i+1)}><ArrowRight/></button></div>}
            </figure>)}
          </div>
        </>}
      </div>
      <div>
        <div className="panel-head">Settings & output</div>
        <fieldset disabled={busy}>
          {range&&field('range',s==='delete-pdf-pages'?'Pages to remove':s==='split-pdf'?'Groups like 1-2, 3-4 · blank splits every page':'Pages like 1, 3-5 · blank selects all','text')}
          {s==='rotate-pdf'&&field('angle','Clockwise degrees','select',[90,180,270])}
          {['image-watermark','annotate-pdf','watermark-pdf'].includes(s)&&field('label','Text','text')}
          {s==='annotate-pdf'&&<>{field('left','From left','range')}{field('top','From top','range')}</>}
          {s==='image-watermark'&&field('opacity','Opacity','range')}
          {s==='image-to-base64'&&field('prefix','Include data URL prefix','checkbox')}
          {(picking||s==='crop-image')&&<>{field('x','X from left')}{field('y','Y from top')}</>}
          {['resize-image','batch-images','crop-image'].includes(s)&&<>
            {field('width','Width (px)')}
            {s!=='crop-image'&&field('lock','Keep aspect ratio','checkbox')}
            {(!o.lock||s==='crop-image')&&field('height','Height (px)')}
          </>}
          {s==='collage-maker'&&field('columns','Columns','select',[1,2,3,4])}
          {raster&&field('scale','Render scale','select',[.75,1,1.5,2,3])}
          {formatChoice&&field('format','Output format','select',image?['png','jpeg','webp']:['png','jpeg'])}
          {o.format!=='png'&&field('quality','Quality','range')}
        </fieldset>
        {!image&&<p>Keep the original. Signatures, forms, bookmarks and links may be lost. A text overlay does not redact content.</p>}
        {image&&<p>{s==='image-to-base64'?'Original metadata is included.':'Images use the browser’s orientation and are re-encoded without original EXIF. JPEG fills transparency with white.'}</p>}
        {s==='compress-pdf'&&<p>Creates image-only pages. Text search and accessibility information will be lost.</p>}
        <div className="operations"><button className="primary-action" disabled={busy} onClick={()=>execute('run')}>{tool.modes[0]} <ArrowRight/></button></div>
        <p role="status" aria-live="polite">{status}</p>
        {result&&<div className="file-result">
          {result.blob.type.startsWith('image/')&&<Preview blob={result.blob} alt="Output preview"/>}
          {result.color&&<div style={{height:48,background:result.color}}/>}
          {result.text&&<><textarea aria-label="Output" readOnly value={result.text}/>
            <button onClick={async()=>{try{await navigator.clipboard.writeText(result.text);notify('Copied.')}catch{notify('Select and copy the output manually.')}}}>Copy</button></>}
          <p>{size(total)} → {size(result.blob.size)}{result.width?' · '+result.width+' × '+result.height:''}</p>
          <div className="operations"><button onClick={()=>download(result.blob,result.name)}><Download/>Download {result.name.split('.').pop().toUpperCase()}</button>
          {files.length===1&&result.blob.size>=total&&<button onClick={()=>download(files[0],files[0].name)}>Keep original</button>}</div>
        </div>}
      </div>
    </div>
  </section>
}
