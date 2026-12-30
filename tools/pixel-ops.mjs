// Four-connected flood fill keeps enclosed regions of the same color intact.
export function transparentBackground({data,width,height},x,y,tolerance){
  const start=y*width+x
  const [r,g,b]=data.slice(start*4,start*4+3)
  const seen=new Uint8Array(width*height)
  const queue=new Uint32Array(width*height)
  let tail=0
  function visit(p){
    if(seen[p])return
    seen[p]=1
    const i=4*p
    if((data[i]-r)**2+(data[i+1]-g)**2+(data[i+2]-b)**2>tolerance**2*3)return
    data[i]=data[i+1]=data[i+2]=data[i+3]=0
    queue[tail++]=p
  }
  visit(start)
  for(let head=0;head<tail;head++){
    const p=queue[head]
    if(p>=width)visit(p-width)
    if(p+width<seen.length)visit(p+width)
    if(p%width!==0)visit(p-1)
    if(p%width!==width-1)visit(p+1)
  }
  return tail
}

// Use a moving local mean to handle uneven lighting across a sheet of paper.
export function scanPixels({data,width,height},mode,offset){
  const gray=new Uint8Array(width*height)
  for(let i=0;i<gray.length;i++){
    const p=i*4
    gray[i]=Math.round(.299*data[p]+.587*data[p+1]+.114*data[p+2])
  }
  const radius=Math.max(4,Math.floor(Math.min(width,height)/40))
  const columns=new Int32Array(width)
  function add(y,sign){
    if(y>=0&&y<height)for(let x=0;x<width;x++)columns[x]+=gray[y*width+x]*sign
  }
  for(let y=0;y<radius;y++)add(y,1)
  for(let y=0;y<height;y++){
    add(y-radius-1,-1)
    add(y+radius,1)
    const rows=Math.min(height-1,y+radius)-Math.max(0,y-radius)+1
    let total=0
    for(let x=0;x<Math.min(width,radius);x++)total+=columns[x]
    for(let x=0;x<width;x++){
      if(x>radius)total-=columns[x-radius-1]
      if(x+radius<width)total+=columns[x+radius]
      const count=rows*(Math.min(width-1,x+radius)-Math.max(0,x-radius)+1)
      const i=y*width+x
      const val=mode==='Grayscale'?gray[i]:gray[i]<Math.max(48,total/count-offset)?0:255
      data[i*4]=data[i*4+1]=data[i*4+2]=val
      data[i*4+3]=255
    }
  }
}
