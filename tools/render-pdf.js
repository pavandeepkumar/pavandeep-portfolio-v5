import {bundle,dimensions,ranges} from './media-core.mjs'
import * as pdfjs from 'pdfjs-dist/build/pdf.mjs'

pdfjs.GlobalWorkerOptions.workerSrc=new URL('pdfjs-dist/build/pdf.worker.min.mjs',import.meta.url).toString()

export async function render(files,signal,progress,slug,options){
  const preview=!slug, entries=[]
  const out=slug==='compress-pdf'?await (await import('pdf-lib')).PDFDocument.create():null
  let total=0,bytes=0
  for(const [index,file] of files.entries()){
    if(!new TextDecoder().decode(await file.slice(0,5).arrayBuffer()).startsWith('%PDF-'))throw Error('Choose a PDF file with a valid header.')
    signal.throwIfAborted()
    const task=pdfjs.getDocument({data:await file.arrayBuffer(),isEvalSupported:false,stopAtErrors:true,maxImageSize:16000000,enableXfa:false,verbosity:0})
    const stop=()=>task.destroy()
    signal.addEventListener('abort',stop,{once:true})
    try{
      const doc=await task.promise
      if(doc.numPages+entries.length>60)throw Error('Choose up to 60 pages in total.')
      const indexes=ranges(preview||out?'':options.range,doc.numPages)
      for(const n of indexes){
        signal.throwIfAborted()
        progress('Rendering page '+(n+1)+' of '+doc.numPages)
        const page=await doc.getPage(n+1)
        const original=page.getViewport({scale:1})
        const longest=Math.max(original.width,original.height)
        const scale=preview?220/longest:Math.min(Number(options.scale),4000/longest)
        const view=page.getViewport({scale})
        const canvas=document.createElement('canvas')
        const w=Math.ceil(view.width),h=Math.ceil(view.height)
        total+=dimensions(w,h)
        if(total>64000000)throw Error('Reduce the resolution or select fewer pages.')
        canvas.width=w;canvas.height=h
        await page.render({canvas,viewport:view}).promise
        const blob=await new Promise(resolve=>canvas.toBlob(resolve,preview?'image/png':'image/'+options.format,preview?1:options.quality/100))
        canvas.width=canvas.height=0
        page.cleanup()
        if(!blob)throw Error('Cannot export a page in this browser.')
        bytes+=blob.size
        if(bytes>64000000)throw Error('Output exceeds 64 MB. Reduce the resolution.')
        if(out){
          const pic=await out.embedJpg(await blob.arrayBuffer())
          out.addPage([original.width,original.height]).drawImage(pic,{width:original.width,height:original.height})
        }
        entries.push(preview?{index,page:n,thumb:blob}:{blob,name:'page-'+(n+1)+'.'+options.format})
      }
    }catch(e){
      if(e.name==='PasswordException')throw Error('Password-protected PDF. Choose an unlocked copy.')
      if(e.name==='InvalidPDFException')throw Error('This PDF appears damaged or incomplete.')
      throw e
    }finally{signal.removeEventListener('abort',stop);await task.destroy()}
  }
  if(preview)return entries
  if(out)return {name:'compressed.pdf',blob:new Blob([await out.save()],{type:'application/pdf'})}
  return bundle(entries)
}
