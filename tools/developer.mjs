function timestamp(input, mode){
  let ms
  if(mode==='ISO to Unix'){
    const match=/^(\d{4}-\d\d-\d\d)T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,3})?(Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.exec(input)
    ms=Date.parse(input)
    if(!match||!Number.isFinite(ms)||new Date(match[1]).toISOString().slice(0,10)!==match[1])
      throw Error('Use an ISO date and time with seconds and a zone, like 2026-01-01T12:00:00+05:30.')
  }else{
    ms=Number(input)*(mode==='Seconds to UTC'?1000:1)
    if(!/^-?\d+$/.test(input)||!Number.isSafeInteger(ms)||Math.abs(ms)>8640000000000000)
      throw Error('Enter whole Unix seconds or milliseconds within the supported date range.')
  }
  return 'UTC: '+new Date(ms).toISOString()+'\nUnix seconds: '+ms/1000+'\nUnix milliseconds: '+ms
}

function regex(text,{pattern,flags}){
  if(!pattern||pattern.length>500)throw Error('Enter a pattern up to 500 characters without surrounding slashes.')
  if(!/^[gimsuy]*$/.test(flags))throw Error('Supported flags are g, i, m, s, u and y.')
  let re
  try{re=new RegExp(pattern,flags)}catch{throw Error('Check the pattern and remove duplicate flags.')}
  const output=[]
  const matches=re.global?text.matchAll(re):[re.exec(text)].filter(Boolean)
  let size=0
  for(const match of matches){
    const line=JSON.stringify({index:match.index,match:match[0],captures:match.slice(1),named:match.groups},null,2)
    size+=line.length
    if(size>500000||output.length===500)throw Error('Too many results. Narrow your pattern or shorten the text.')
    output.push(line)
  }
  return output.length?output.join('\n'):'No matches.'
}

// Longest common subsequence of whole lines. Bound the matrix before allocating.
function diff(before,after){
  const lines=s=>s===''?[]:s.split(/\r\n?|\n/)
  const a=lines(before), b=lines(after)
  if(before===after)return 'No differences.'
  const stride=b.length+1
  if((a.length+1)*stride>4000000)throw Error('Compare smaller sections. The line comparison exceeds four million cells.')
  const rows=new Uint32Array((a.length+1)*stride)
  for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--){
    const k=i*stride+j
    rows[k]=a[i]===b[j]?1+rows[k+stride+1]:Math.max(rows[k+stride],rows[k+1])
  }
  let i=0,j=0
  const result=[]
  while(i<a.length||j<b.length){
    const k=i*stride+j
    if(a[i]===b[j]){result.push('  '+a[i++]);j++}
    else if(j===b.length||i<a.length&&rows[k+stride]>=rows[k+1])result.push('- '+a[i++])
    else result.push('+ '+b[j++])
  }
  return result.join('\n')
}

function password(input,{alphabet}){
  const n=Number(input),chars=[...new Set(alphabet)]
  if(!/^\d+$/.test(input)||n<12||n>256)throw Error('Select a length from 12 to 256.')
  if(chars.length<16||chars.length>256||/\s/u.test(alphabet))
    throw Error('Use 16 to 256 different characters without whitespace.')
  const ceiling=256-256%chars.length
  let output='',count=0
  while(count<n){
    for(const value of crypto.getRandomValues(new Uint8Array(256))){
      if(value>=ceiling)continue
      output+=chars[value%chars.length]
      if(++count===n)break
    }
  }
  return output
}

export async function run(slug,input,mode,options){
  switch(slug){
    case 'timestamp-converter':return timestamp(input.trim(),mode)
    case 'regex-tester':return regex(input,options)
    case 'text-diff':return diff(input,options.after)
    case 'password-generator':return password(input,options)
    case 'sha-hash':{
      if(!globalThis.crypto?.subtle)throw Error('Web Crypto requires HTTPS or localhost.')
      const bytes=await crypto.subtle.digest(mode,new TextEncoder().encode(input))
      return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')
    }
    default:throw Error('Unknown developer operation.')
  }
}
