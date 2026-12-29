import {PDFDocument, degrees, rgb, StandardFonts} from 'pdf-lib'
import {bundle,ranges} from './media-core.mjs'

export async function pdfExamples(){
  return Promise.all([0,1].map(async i=>{
    const doc=await PDFDocument.create()
    for(let n=1;n<=2;n++){
      const page=doc.addPage([320+i*30,440+n*20])
      page.drawRectangle({x:0,y:310,width:360,height:210,color:i?rgb(.06,.51,.46):rgb(.11,.33,.83)})
      page.drawText((i?'Lagoon':'Horizon')+' '+n,{x:24,y:370,size:30,color:rgb(1,1,1)})
      page.drawText('Example page '+n,{x:24,y:262,size:16})
    }
    return new File([await doc.save()],'chapter-'+(i+1)+'.pdf',{type:'application/pdf'})
  }))
}

export async function editPDF(slug,files,pages,o){
  const docs=[]
  for(const file of files){
    try{docs.push(await PDFDocument.load(await file.arrayBuffer(),{updateMetadata:false,throwOnInvalidObject:true}))}
    catch(e){throw Error(/encrypt/i.test(e.message)?'Password-protected PDF. Choose an unlocked copy.':'Could not open that PDF. Choose a valid, unencrypted copy.')}
  }
  const ids=ranges(o.range,pages.length)
  const chosen=new Set(ids)
  if(slug==='delete-pdf-pages'&&!o.range.trim())throw Error('Enter the pages to remove.')
  let ordered=pages
  if(slug==='extract-pdf-pages')ordered=ids.map(i=>pages[i])
  if(slug==='delete-pdf-pages')ordered=pages.filter((_,i)=>!chosen.has(i))
  if(!ordered.length)throw Error('Keep at least one page.')
  let groups=[ordered]
  if(slug==='split-pdf'){
    if(ids.length!==pages.length)throw Error('Include every page exactly once. Use Extract pages for a subset.')
    groups=o.range.trim()?o.range.split(',').map(part=>ranges(part,pages.length).map(i=>pages[i])):pages.map(p=>[p])
  }
  const output=[]
  let total=0
  for(const group of groups){
    const out=await PDFDocument.create()
    const font=await out.embedFont(StandardFonts.Helvetica)
    // Copy all pages of a source together so shared image resources stay shared.
    const copied=new Map()
    for(const [i,doc] of docs.entries()){
      const refs=group.filter(p=>p.index===i)
      if(!refs.length)continue
      const copies=await out.copyPages(doc,refs.map(p=>p.page))
      refs.forEach((p,j)=>copied.set(p,copies[j]))
    }
    for(const [j,ref] of group.entries()){
      const page=out.addPage(copied.get(ref))
      if(!chosen.has(j))continue
      if(slug==='rotate-pdf')page.setRotation(degrees((page.getRotation().angle+Number(o.angle))%360))
      if(['number-pdf','watermark-pdf','annotate-pdf'].includes(slug)){
        const number=slug==='number-pdf',mark=slug==='watermark-pdf'
        const text=number?String(j+1)+' / '+group.length:o.label.trim()
        if(!text||/[^\x20-\x7e]/.test(text))throw Error('Use printable English letters, numbers and punctuation for PDF text.')
        const {x,y,width:w,height:h}=page.getCropBox()
        const turn=(page.getRotation().angle+360)%360
        const width=turn%180?h:w,height=turn%180?w:h
        const left=number||mark?0:Number(o.left)/100
        const size=Math.min(number?12:mark?48:18,width*(.96-left)/font.widthOfTextAtSize(text,1),height/10)
        if(size<3)throw Error('Shorten the label or choose a larger page.')
        const dx=number||mark?(width-font.widthOfTextAtSize(text,size))/2:left*width
        const dy=number?height*.045:mark?height*.5:height*(1-Number(o.top)/100)-size
        const [a,b]=turn===90?[w-dy,dx]:turn===180?[w-dx,h-dy]:turn===270?[dy,h-dx]:[dx,dy]
        page.drawText(text,{x:x+a,y:y+b,size,font,rotate:degrees(turn),opacity:mark?.28:1,color:rgb(.08,.21,.54)})
      }
    }
    const blob=new Blob([await out.save()],{type:'application/pdf'})
    total+=blob.size
    if(total>64000000)throw Error('Output exceeds 64 MB. Use a smaller PDF.')
    output.push({blob,name:slug+'-'+(output.length+1)+'.pdf'})
  }
  return bundle(output)
}
