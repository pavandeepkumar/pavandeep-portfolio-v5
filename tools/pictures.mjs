import {bundle,dimensions,integer,inspectImage} from './media-core.mjs'

function canvas(w,h,white=false){
  dimensions(w,h)
  const ctx=new OffscreenCanvas(w,h).getContext('2d')
  if(!ctx)throw Error('Canvas unavailable. Try a modern browser.')
  ctx.imageSmoothingQuality='high'
  if(white){ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h)}
  return ctx
}
async function encode(ctx,type='image/png',quality=.85){
  const blob=await ctx.canvas.convertToBlob({type,quality})
  if(blob.type!==type)throw Error('This browser cannot export that format. Choose PNG.')
  return blob
}
async function bitmap(file){
  try{return await createImageBitmap(file,{imageOrientation:'from-image'})}
  catch{throw Error('The image cannot be decoded. Check that it opens in your browser.')}
}
export async function thumbnails(files){
  let total=0
  const pages=[]
  for(const [index,file] of files.entries()){
    total+=await inspectImage(file)
    if(total>32000000)throw Error('Choose fewer pictures. Total limit is 32 megapixels.')
    const img=await bitmap(file)
    try{
      const {width,height}=img
      dimensions(width,height)
      const scale=Math.min(1,480/Math.max(width,height))
      const ctx=canvas(Math.max(1,Math.round(width*scale)),Math.max(1,Math.round(height*scale)))
      ctx.drawImage(img,0,0,ctx.canvas.width,ctx.canvas.height)
      pages.push({index,width,height,thumb:await encode(ctx)})
    }finally{img.close()}
  }
  return pages
}
export async function exampleImages(){
  return Promise.all(['#2456d8','#00887a'].map(async(color,i)=>{
    const ctx=canvas(640,400)
    ctx.fillStyle=color;ctx.fillRect(0,0,640,400)
    ctx.fillStyle='#ffdc87';ctx.beginPath();ctx.arc(460,124,65,0,Math.PI*2);ctx.fill()
    ctx.fillStyle='#a7d7ff';ctx.beginPath();ctx.moveTo(0,400);ctx.lineTo(210,145);ctx.lineTo(420,400);ctx.fill()
    ctx.fillStyle='#fff';ctx.font='bold 42px sans-serif';ctx.fillText(i?'Lagoon':'Horizon',30,65)
    return new File([await encode(ctx)],'sample-'+i+'.png',{type:'image/png'})
  }))
}
export async function pictures(slug,files,pages,o){
  const results=[]
  const format=o.format
  const quality=integer(o.quality,1,100,'Quality')/100
  const collage=slug==='collage-maker'
  const columns=collage?Math.min(pages.length,integer(o.columns,1,4,'Columns')):1
  const sheet=collage?canvas(columns*640,Math.ceil(pages.length/columns)*480,true):null
  let pixels=0
  for(const [i,page] of pages.entries()){
    const file=files[page.index]
    if(slug==='image-to-base64'){
      if(file.size>2*1024*1024)throw Error('Base64 conversion accepts up to 2 MB.')
      const raw=new Uint8Array(await file.arrayBuffer())
      const type=raw[0]===255?'jpeg':raw[0]===137?'png':'webp'
      let binary=''
      for(let j=0;j<raw.length;j+=8192)binary+=String.fromCharCode(...raw.subarray(j,j+8192))
      const text=(o.prefix?'data:image/'+type+';base64,':'')+btoa(binary)
      return {name:'image.txt',text,blob:new Blob([text],{type:'text/plain'})}
    }
    const img=await bitmap(file)
    try{
      const {width:w,height:h}=img
      if(collage){
        const scale=Math.min(624/w,464/h)
        sheet.drawImage(img,(i%columns)*640+(640-w*scale)/2,Math.floor(i/columns)*480+(480-h*scale)/2,w*scale,h*scale)
        continue
      }
      if(slug==='image-color-picker'){
        const x=integer(o.x,0,w-1,'X'),y=integer(o.y,0,h-1,'Y'),ctx=canvas(1,1)
        ctx.drawImage(img,x,y,1,1,0,0,1,1)
        const [r,g,b,a]=ctx.getImageData(0,0,1,1).data
        const color='#'+[r,g,b].map(c=>c.toString(16).padStart(2,'0')).join('')
        const text=color+' · rgba('+[r,g,b,(a/255).toFixed(3)].join(', ')+')'
        return {color,text,blob:new Blob([text],{type:'text/plain'}),name:'color.txt'}
      }
      if(slug==='favicon-generator'){
        for(const size of [16,32,48,180,192,512]){
          const ctx=canvas(size,size),scale=size/Math.max(w,h)
          ctx.drawImage(img,(size-w*scale)/2,(size-h*scale)/2,w*scale,h*scale)
          results.push({name:'icon-'+size+'.png',blob:await encode(ctx)})
        }
        continue
      }
      let width=w,height=h,x=0,y=0,sw=w,sh=h
      if(slug==='resize-image'||slug==='batch-images'){
        width=integer(o.width,1,12000,'Width')
        height=o.lock?Math.max(1,Math.round(h*width/w)):integer(o.height,1,12000,'Height')
      }
      if(slug==='crop-image'){
        x=integer(o.x,0,w-1,'X');y=integer(o.y,0,h-1,'Y')
        width=sw=integer(o.width,1,w-x,'Width')
        height=sh=integer(o.height,1,h-y,'Height')
      }
      pixels+=dimensions(width,height)
      if(pixels>32000000)throw Error('Reduce the output size to 32 megapixels total.')
      const ctx=canvas(width,height,format==='jpeg'||slug==='images-to-pdf')
      ctx.drawImage(img,x,y,sw,sh,0,0,width,height)
      if(slug==='image-watermark'){
        if(!o.label.trim())throw Error('Enter watermark text.')
        ctx.font='bold '+Math.max(10,Math.round(Math.min(w,h)/14))+'px sans-serif'
        ctx.textAlign='right';ctx.fillStyle='white';ctx.globalAlpha=Number(o.opacity)/100
        ctx.shadowColor='#000';ctx.shadowBlur=5
        ctx.fillText(o.label,w*.96,h*.93,w*.92)
      }
      const blob=await encode(ctx,'image/'+format,quality)
      results.push({blob,name:slug+'-'+(i+1)+'.'+format,width,height})
      if(results.reduce((n,v)=>n+v.blob.size,0)>64000000)throw Error('Output exceeds 64 MB. Reduce the dimensions.')
    }finally{img.close()}
  }
  if(slug==='images-to-pdf'){
    const {PDFDocument}=await import('pdf-lib')
    const doc=await PDFDocument.create()
    for(const item of results){
      const pic=await doc.embedJpg(await item.blob.arrayBuffer())
      const scale=Math.min(595/pic.width,842/pic.height)
      const size=pic.scale(scale)
      doc.addPage([size.width,size.height]).drawImage(pic,size)
    }
    return {blob:new Blob([await doc.save()],{type:'application/pdf'}),name:'photos.pdf'}
  }
  if(collage)return {blob:await encode(sheet,'image/'+format,quality),name:'collage.'+format}
  return bundle(results)
}
