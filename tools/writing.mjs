export function run(slug,input,mode,{find,replacement}){
  if(!input)throw Error('Enter a draft or load the example.')
  const lines=input.split(/\r\n?|\n/)
  switch(slug){
    case 'case-converter':
      if(mode==='Uppercase')return input.toUpperCase()
      if(mode==='Lowercase')return input.toLowerCase()
      return input.toLowerCase().replace(/(^|[\s-])(\p{L})/gu,(_,space,c)=>space+c.toUpperCase())
    case 'duplicate-lines':{
      const seen=new Set()
      return lines.filter(line=>{
        const key=mode==='Ignore case'?line.toLowerCase():line
        if(seen.has(key))return false
        seen.add(key)
        return true
      }).join('\n')
    }
    case 'whitespace-cleaner':
      if(mode==='Single line')return input.trim().replace(/\s+/gu,' ')
      if(mode==='Remove blank lines')return lines.filter(l=>l.trim()).join('\n')
      return lines.map(l=>l.trim().replace(/[ \t]+/g,' ')).join('\n')
    case 'text-sorter':{
      const order=new Intl.Collator('en',{numeric:mode==='Natural order'})
      return lines.sort((a,b)=>order.compare(a,b)*(mode==='Descending'?-1:1)).join('\n')
    }
    case 'slug-generator':{
      const slug=input.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}\p{M}]+/gu,'-').replace(/^-|-$/g,'')
      if(!slug)throw Error('Include letters or numbers in the title.')
      return slug
    }
    case 'find-replace':
      if(!find)throw Error('Enter a phrase to find.')
      if(input.split(find).length*replacement.length+input.length>1000000)throw Error('Use a shorter replacement or smaller sample.')
      return mode==='Replace first'?input.replace(find,()=>replacement):input.replaceAll(find,()=>replacement)
    default:throw Error('Unknown writing operation.')
  }
}
