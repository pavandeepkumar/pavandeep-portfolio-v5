import { errorOffset } from './json-error.mjs'
// Keep original JSON tokens, including numbers beyond Number.MAX_SAFE_INTEGER.
function json(text, mode) {
  try { JSON.parse(text) } catch (error) {
    const position = error.message.match(/position (\d+)/)?.[1]
    const offset = position ? Number(position) : errorOffset(text)
    const lines = text.slice(0, offset).split(/\r\n?|\n/)
    throw new Error('Invalid JSON at line '+lines.length+', column '+(lines.at(-1).length+1)+'.')
  }
  if (mode==='Validate') return 'Valid JSON'
  const pretty = mode==='Format'
  let depth=0, result='', previous=''
  const newline=()=>pretty?'\n'+'  '.repeat(depth):''
  for(const [token] of text.matchAll(/"(?:\\.|[^"\\])*"|[^\s]/gu)){
    if(token==='}'||token===']'){
      depth--
      if(previous!=='{'&&previous!=='[')result+=newline()
    }else if(previous==='{'||previous==='['||previous===',')result+=newline()
    result+=token===':'&&pretty?': ':token
    if(token==='{'||token==='[')depth++
    if(depth>100 || result.length>1000000)throw new Error('Reduce nesting or use a smaller JSON sample.')
    previous=token
  }
  return result
}

export function transform(slug, input, mode, limit) {
  if(slug==='uuid-generator'){
    const n=Number(input)
    if(!/^\d+$/.test(input)||n<1||n>limit)throw new Error('Choose a whole number from 1 to 100.')
    if(!globalThis.crypto?.randomUUID)throw new Error('UUID generation requires HTTPS or localhost in a modern browser.')
    const ids=Array.from({length:n},()=>crypto.randomUUID()).join('\n')
    return mode==='Uppercase'?ids.toUpperCase():ids
  }
  if(!input.length)throw new Error('Enter text or load an example first.')
  if(input.length>limit)throw new Error('Input exceeds the '+limit+' character limit. Use a smaller sample.')
  switch(slug){
    case 'json-formatter':return json(input,mode)
    case 'url-encoder':
      try{return mode==='Encode'?encodeURIComponent(input):decodeURIComponent(input)}
      catch{throw new Error('Invalid URL component. Check the percent escapes and UTF-8 text.')}
    case 'base64':{
      if(mode==='Encode'){
        let bytes=''
        for(const b of new TextEncoder().encode(input))bytes+=String.fromCharCode(b)
        return btoa(bytes)
      }
      try{
        const raw=input.replace(/[\t\n\r ]/g,'')
        const decoded=atob(raw)
        if(!raw||btoa(decoded)!==raw)throw new Error()
        return new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(Uint8Array.from(decoded,c=>c.charCodeAt(0)))
      }catch{throw new Error('Enter standard padded Base64 containing valid UTF-8 text.')}
    }
    case 'word-counter':{
      if(!Intl.Segmenter)throw new Error('Use a browser with Intl.Segmenter support.')
      let words=0,chars=0
      for(const item of new Intl.Segmenter('en',{granularity:'word'}).segment(input))if(item.isWordLike)words++
      for(const item of new Intl.Segmenter('en',{granularity:'grapheme'}).segment(input))chars++
      return ['Words: '+words,'Characters: '+chars,'Lines: '+input.split(/\r\n?|\n/).length,'Reading time: '+Math.ceil(words/200)+' min'].join('\n')
    }
    default:throw new Error('Unknown tool')
  }
}
