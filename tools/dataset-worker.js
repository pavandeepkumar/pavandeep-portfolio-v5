import Papa from 'papaparse'
self.onmessage=({data:{file,query,column,page}})=>{
  let header,position=-1,matches=0,numeric=0,sum=0,min=Infinity,max=-Infinity,total=0,failed=false
  const rows=[]
  const needle=query.trim().toLowerCase()
  const error=message=>{failed=true;self.postMessage({error:message})}
  Papa.parse(file,{
    delimiter:',',skipEmptyLines:'greedy',chunkSize:256*1024,
    chunk(result,parser){
      function fail(msg){error(msg);parser.abort()}
      if(result.errors.length)return fail('Invalid CSV. Check quotation marks.')
      for(const row of result.data){
        if(row.some(c=>c.length>50000))return fail('Limit cell size to 50,000 characters.')
        if(!header){
          header=row.map(k=>k.trim())
          if(header.length>100||header.some(k=>!k||k.length>200)||new Set(header).size!==header.length)return fail('Use 1–100 unique column headers, each up to 200 characters.')
          position=header.indexOf(column.trim())
          if(column.trim()&&position<0)return fail('Check the numeric column name, including letter case.')
          continue
        }
        total++
        if(row.length!==header.length)return fail('Incorrect column count in data row '+total+'.')
        if(needle&&!row.some(c=>c.toLowerCase().includes(needle)))continue
        if(matches>=page*50&&matches<(page+1)*50)rows.push(row)
        matches++
        if(position>=0){
          const raw=row[position].trim(),x=Number(raw)
          if(/^-?\d+(?:\.\d+)?$/.test(raw)&&Number.isFinite(x)){
            numeric++;sum+=x;min=Math.min(min,x);max=Math.max(max,x)
          }
        }
      }
      self.postMessage({progress:total})
    },
    complete(){
      if(failed)return
      if(!header)return error('Choose a CSV containing a header.')
      self.postMessage({header,rows,matches,total,numeric,sum,min,max,page})
    },
    error:()=>error('The browser could not read the selected file.')
  })
}
