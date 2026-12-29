export function integer(value,min,max,label){
  if(!/^\d+$/.test(String(value))||Number(value)<min||Number(value)>max)
    throw Error(label+' must be a whole number from '+min+' to '+max+'.')
  return Number(value)
}
export function ranges(raw,count){
  if(!raw.trim())return Array.from({length:count},(_,i)=>i)
  const result=new Set()
  for(const part of raw.split(',')){
    const match=/^(\d+)(?:\s*-\s*(\d+))?$/.exec(part.trim())
    if(!match)throw Error('Use page numbers and ranges like 1, 3-5.')
    const a=integer(match[1],1,count,'Page'),b=integer(match[2]??a,a,count,'Last page')
    for(let i=a-1;i<b;i++){
      if(result.has(i))throw Error('Page '+(i+1)+' appears more than once.')
      result.add(i)
    }
  }
  return [...result]
}
export function dimensions(w,h){
  if(!w||!h||w>12000||h>12000||w*h>16000000)throw Error('Each picture must fit within 12,000 pixels per side and 16 megapixels.')
  return w*h
}

// Inspect dimensions before decoding so a tiny compressed file cannot allocate an enormous canvas.
export async function inspectImage(file){
  const data=new Uint8Array(await file.slice(0,524288).arrayBuffer())
  const view=new DataView(data.buffer)
  const str=(start,length)=>String.fromCharCode(...data.subarray(start,start+length))
  let width,height
  if(data.length>=24&&view.getUint32(0)===0x89504e47&&view.getUint32(4)===0x0d0a1a0a&&str(12,4)==='IHDR'){
    width=view.getUint32(16);height=view.getUint32(20)
  }else if(data.length>=30&&str(0,4)==='RIFF'&&str(8,4)==='WEBP'){
    const type=str(12,4)
    if(type==='VP8X'){
      if(data[20]&2)throw Error('Choose a static WebP image.')
      width=1+(view.getUint32(24,true)&0xffffff)
      height=1+(view.getUint32(26,true)&0xffffff)
    }else if(type==='VP8L'){
      const bits=view.getUint32(21,true)
      width=1+(bits&16383);height=1+((bits>>>14)&16383)
    }else if(type==='VP8 '){
      width=view.getUint16(26,true)&16383;height=view.getUint16(28,true)&16383
    }
  }else if(data[0]===255&&data[1]===216){
    for(let i=2;i+9<data.length&&data[i]===255;){
      const tag=data[i+1]
      if(tag===255){i++;continue}
      if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(tag)){
        height=view.getUint16(i+5);width=view.getUint16(i+7);break
      }
      const length=view.getUint16(i+2)
      if(length<2||tag===218)break
      i+=length+2
    }
  }
  if(!width||!height)throw Error('Choose a valid PNG, JPEG or static WebP with a readable header.')
  return dimensions(width,height)
}
export async function bundle(entries){
  if(entries.length===1)return entries[0]
  const {zipSync}=await import('fflate')
  const files={}
  for(const {blob,name} of entries)files[name]=new Uint8Array(await blob.arrayBuffer())
  return {name:'results.zip',blob:new Blob([zipSync(files,{level:0})],{type:'application/zip'})}
}
