import {parse,stringify,isLosslessNumber} from 'lossless-json'
import {transform} from './engine.mjs'
const json=text=>{
  transform('json-formatter',text,'Validate',100000)
  return parse(text)
}
const pretty=x=>stringify(x,null,2)
const obj=x=>x!==null&&typeof x==='object'&&!isLosslessNumber(x)
const kind=x=>isLosslessNumber(x)?'number':x===null?'null':Array.isArray(x)?'array':typeof x
function diff(before,after){
  const changes=[]
  function walk(a,b,path){
    if(changes.length>=2000)throw Error('Compare a smaller sample with fewer than 2,000 changes.')
    if(obj(a)&&kind(a)===kind(b)){
      for(const key of new Set([...Object.keys(a),...Object.keys(b)])){
        const pointer=path+'/'+key.replaceAll('~','~0').replaceAll('/','~1')
        if(!Object.hasOwn(a,key))changes.push({path:pointer,added:b[key]})
        else if(!Object.hasOwn(b,key))changes.push({path:pointer,removed:a[key]})
        else walk(a[key],b[key],pointer)
      }
    }else if(stringify(a)!==stringify(b))changes.push({path,before:a,after:b})
  }
  walk(before,after,'')
  return changes.length?pretty(changes):'No differences.'
}
function schema(x){
  const type=kind(x)
  if(type==='object'){
    const keys=Object.keys(x)
    return {type,properties:Object.fromEntries(keys.map(k=>[k,schema(x[k])])),required:keys}
  }
  if(type==='array'){
    const variants=[...new Set(x.map(item=>JSON.stringify(schema(item))))].map(s=>JSON.parse(s))
    return {type,items:variants.length>1?{anyOf:variants}:variants[0]||{}}
  }
  return {type}
}
function safeCell(v){
  const value=v==null?'':typeof v==='string'?v:stringify(v)
  return /^[\t\r\n]|^\s*[=+\-@＝＋－＠]/u.test(value)&&!isLosslessNumber(v)?"'"+value:value
}
async function table(slug,input,mode){
  const csv=(await import('papaparse')).default
  if(slug==='json-to-csv'){
    const records=json(input)
    if(!Array.isArray(records)||!records.length||records.some(row=>kind(row)!=='object'))
      throw Error('Enter a nonempty JSON array of objects.')
    const keys=[...new Set(records.flatMap(Object.keys))]
    if(!keys.length||keys.length>200||keys.length*records.length>60000)throw Error('Use 1 to 200 columns and up to 60,000 cells.')
    const rows=records.map(r=>keys.map(k=>Object.hasOwn(r,k)?safeCell(r[k]):''))
    return csv.unparse([keys.map(safeCell),...rows],{quotes:true})
  }
  const {data,errors}=csv.parse(input,{delimiter:mode.startsWith('TSV')?'\t':',',skipEmptyLines:true})
  if(errors.length)throw Error('Check quotes near row '+(1+(errors[0].row??0))+'.')
  const [header,...rows]=data
  if(!header||header.length>200||rows.some(row=>row.length!==header.length))throw Error('Use a header with at most 200 columns and equal row lengths.')
  if(slug==='csv-viewer'){
    if(header.length>50||data.length>2001)throw Error('Preview up to 2,000 rows and 50 columns.')
    return JSON.stringify(data)
  }
  if(slug==='tsv-converter')return csv.unparse(data.map(row=>row.map(safeCell)),{delimiter:mode==='CSV to TSV'?'\t':',',quotes:true})
  if(header.some(k=>!k.trim())||new Set(header).size!==header.length)throw Error('Use distinct, nonempty column names.')
  return pretty(rows.map(row=>Object.fromEntries(header.map((key,i)=>[key,row[i]]))))
}
function decode(segment){
  if(!/^[\w-]+$/.test(segment))throw Error('Invalid Base64URL segment.')
  const bytes=atob(segment.replaceAll('-','+').replaceAll('_','/'))
  return json(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(bytes,c=>c.charCodeAt(0))))
}
async function code(slug,input,mode){
  if(slug==='cron-explainer'){
    if(input.trim().split(/\s+/).length!==5)throw Error('Enter five fields, from minute through weekday.')
    const cron=(await import('cronstrue')).default
    try{return cron.toString(input.trim(),{throwExceptionOnParseError:true,use24HourTimeFormat:true})}
    catch{throw Error('Check all five cron fields and their ranges.')}
  }
  if(slug==='sql-formatter'){
    const {format}=await import('sql-formatter')
    return format(input,{language:mode.toLowerCase(),keywordCase:'upper'})
  }
  const {format}=await import('prettier/standalone')
  const html=slug==='html-formatter'
  const plugins=html?[await import('prettier/plugins/html')]:[await import('prettier/plugins/babel'),await import('prettier/plugins/estree')]
  return format(input,{parser:html?'html':'babel',plugins,embeddedLanguageFormatting:'off',semi:mode!=='No semicolons'})
}
export async function run(slug,input,mode,o){
  if(!input)throw Error('Enter a sample first.')
  switch(slug){
    case 'json-to-csv':case 'csv-to-json':case 'tsv-converter':case 'csv-viewer':return table(slug,input,mode)
    case 'json-diff':return diff(json(input),json(o.after))
    case 'json-schema':return pretty({$schema:'https://json-schema.org/draft/2020-12/schema',...schema(json(input))})
    case 'json-to-yaml':case 'yaml-to-json':{
      const yaml=await import('yaml')
      if(slug==='json-to-yaml'){
        // Reject numeric tokens the serializer cannot represent faithfully.
        const parsed=json(input)
        const value=JSON.parse(input)
        if(stringify(parsed)!==JSON.stringify(value))throw Error('Quote numbers that would be rounded or reformatted before conversion.')
        return yaml.stringify(value,{aliasDuplicateObjects:false,lineWidth:0})
      }
      const doc=yaml.parseDocument(input,{intAsBigInt:true,strict:true})
      if(doc.errors.length||doc.warnings.length)throw Error(doc.errors[0]?.message||'Unsupported YAML tag.')
      yaml.visit(doc,{Pair(_,pair){if(!yaml.isScalar(pair.key)||typeof pair.key.value!=='string')throw Error('YAML keys must be strings.')},
        Scalar(_,node){if(typeof node.value==='number'&&!Number.isFinite(node.value))throw Error('Non-finite numbers cannot be represented in JSON.')}})
      return pretty(doc.toJS({maxAliasCount:0}))
    }
    case 'xml-formatter':case 'xml-to-json':{
      if(/<!DOCTYPE|<!ENTITY/i.test(input))throw Error('Remove document types and entity declarations first.')
      const {XMLValidator,XMLParser,XMLBuilder}=await import('fast-xml-parser')
      const valid=XMLValidator.validate(input)
      if(valid!==true)throw Error('Check XML at line '+valid.err.line+': '+valid.err.msg)
      const settings={preserveOrder:true,ignoreAttributes:false,commentPropName:'#comment',cdataPropName:'#cdata',parseTagValue:false,trimValues:false}
      const nodes=new XMLParser(settings).parse(input)
      if(slug==='xml-to-json')return pretty(nodes)
      return new XMLBuilder({...settings,format:true,indentBy:'  '}).build(nodes)
    }
    case 'jwt-decoder':{
      const parts=input.trim().split('.')
      if(parts.length!==3)throw Error('Enter a three-part JWT.')
      try{return pretty({authenticated:false,header:decode(parts[0]),payload:decode(parts[1])})}
      catch{throw Error('Cannot read the JWT header or payload as Base64URL JSON.')}
    }
    case 'html-entities':{
      const he=await import('he')
      const codec=he.default||he
      return mode==='Encode'?codec.encode(input,{useNamedReferences:true}):codec.decode(input)
    }
    case 'hex-converter':{
      if(mode==='Encode')return [...new TextEncoder().encode(input)].map(b=>b.toString(16).padStart(2,'0')).join(' ')
      const clean=input.replace(/\s/g,'')
      if(!/^(?:[\da-fA-F]{2})+$/.test(clean))throw Error('Enter complete hexadecimal byte pairs.')
      return new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(Uint8Array.from(clean.match(/../g),v=>parseInt(v,16)))
    }
    case 'unicode-converter':{
      if(mode==='Encode')return [...input].map(c=>'U+'+c.codePointAt(0).toString(16).toUpperCase().padStart(4,'0')).join(' ')
      return input.trim().split(/\s+/).map(s=>{
        const n=parseInt(s.slice(2),16)
        if(!/^U\+[\da-f]{1,6}$/i.test(s)||n>0x10ffff||n>=0xd800&&n<=0xdfff)throw Error('Use scalar values like U+0041 U+1F600.')
        return String.fromCodePoint(n)
      }).join('')
    }
    case 'url-parser':{
      const u=new URL(input)
      return pretty({protocol:u.protocol,hostname:u.hostname,port:u.port,path:u.pathname,parameters:[...u.searchParams],fragment:u.hash})
    }
    case 'query-builder':{
      if(mode==='Decode')return pretty([...new URLSearchParams(input.trim())])
      const pairs=json(input)
      if(!Array.isArray(pairs)||!pairs.every(row=>Array.isArray(row)&&row.length===2&&row.every(x=>typeof x==='string')))
        throw Error('Use an array of pairs like [["q","tea"]].')
      return new URLSearchParams(pairs).toString()
    }
    case 'cron-explainer':case 'sql-formatter':case 'html-formatter':case 'js-formatter':return code(slug,input,mode)
    default:throw Error('Unknown conversion.')
  }
}
