import {integer} from './media-core.mjs'

const escape=text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
async function markdown(input){
  const {fromMarkdown}=await import('mdast-util-from-markdown')
  const tags={paragraph:'p',emphasis:'em',strong:'strong',blockquote:'blockquote',listItem:'li',inlineCode:'code'}
  function node(n,depth=0){
    if(depth>60)throw Error('Use fewer nested elements.')
    const content=n.children?n.children.map(child=>node(child,depth+1)).join(''):escape(n.value??'')
    if(n.type==='code')return '<pre><code>'+content+'</code></pre>\n'
    if(n.type==='thematicBreak')return '<hr>'
    if(n.type==='break')return '<br>'
    if(n.type==='image'||n.type==='imageReference')return '[Image: '+escape(n.alt||'')+']'
    if(n.type==='link')return content+' ('+escape(n.url)+')'
    const tag=n.type==='heading'?'h'+n.depth:n.type==='list'?n.ordered?'ol':'ul':tags[n.type]
    return tag?'<'+tag+'>'+content+'</'+tag+'>'+(['em','strong','code'].includes(tag)?'':'\n'):content
  }
  return node(fromMarkdown(input))
}
async function colors(slug,input,o){
  const c=await import('culori')
  const parse=s=>{
    const value=c.parse(s.trim())
    if(!value||!c.rgb(value)||['r','g','b'].some(k=>!Number.isFinite(c.rgb(value)[k])))throw Error('Enter a CSS color like #2456df or rgb(20, 80, 220).')
    return value
  }
  const value=parse(input)
  const hex=v=>v.alpha!=null&&v.alpha!==1?c.formatHex8(v):c.formatHex(v)
  if(slug==='color-converter')return [hex(value),c.formatRgb(value),c.formatHsl(value)].join('\n')
  if(slug==='gradient-generator'){
    const angle=integer(o.angle,0,360,'Angle')
    return 'background: linear-gradient('+angle+'deg, '+hex(value)+', '+hex(parse(o.end))+');'
  }
  const px=(val,min)=>{
    if(!/^-?\d+$/.test(val)||Number(val)<min||Number(val)>200)throw Error('Use pixel values up to 200. Blur must be nonnegative.')
    return Number(val)+'px'
  }
  return 'box-shadow: '+[px(o.x,-200),px(o.y,-200),px(o.blur,0),px(o.spread,-200),hex(value)].join(' ')+';'
}
function mock(input,qty){
  const count=integer(qty,1,500,'Rows')
  const columns=input.split(/\r?\n/).filter(s=>s.trim()).map(s=>{
    const pair=/^([\w-]{1,50})\s*:\s*(id|name|email|number|boolean|date|uuid)$/.exec(s.trim())
    if(!pair)throw Error('Use field:type rows. Types: id, name, email, number, boolean, date, uuid.')
    return pair.slice(1)
  })
  if(columns.length>25||new Set(columns.map(c=>c[0])).size!==columns.length)throw Error('Use up to 25 uniquely named fields.')
  const types={id:i=>i,name:i=>'Sample '+i,email:i=>'user'+i+'@example.org',number:i=>i*37%1000,boolean:i=>i%2===0,
    date:i=>new Date(Date.UTC(2025,0,i)).toISOString().slice(0,10),uuid:()=>crypto.randomUUID()}
  return JSON.stringify(Array.from({length:count},(_,i)=>Object.fromEntries(columns.map(([k,t])=>[k,types[t](i+1)]))),null,2)
}
async function api(input){
  const yaml=await import('yaml')
  const doc=yaml.parseDocument(input)
  if(doc.errors.length||doc.warnings.length)throw Error('Use one OpenAPI JSON or YAML document without custom tags.')
  const spec=doc.toJS({maxAliasCount:0})
  if(!/^3\.\d+\.\d+/.test(String(spec?.openapi))||!spec.paths||Array.isArray(spec.paths)||typeof spec.paths!=='object')
    throw Error('Supply an OpenAPI 3 document with a paths object.')
  const lines=[String(spec.info?.title||'API')+' · '+String(spec.info?.version||spec.openapi)]
  for(const [path,item] of Object.entries(spec.paths)){
    if(!path.startsWith('/'))continue
    for(const method of ['get','post','put','patch','delete','head','options','trace']){
      const op=item[method]
      if(!op)continue
      lines.push('',method.toUpperCase()+' '+path,String(op.summary||op.operationId||''))
      for(const p of [...(item.parameters||[]),...(op.parameters||[])])lines.push('  '+(p.$ref||p.in+' · '+p.name+(p.required?' (required)':'')))
      for(const [status,r] of Object.entries(op.responses||{}))lines.push('  '+status+' · '+(r.description||r.$ref||''))
    }
  }
  if(spec.components?.schemas)lines.push('','Schemas: '+Object.keys(spec.components.schemas).join(', '))
  return lines.join('\n')
}
const ignores={
  node:['node_modules/','.npm/','.next/','dist/','coverage/','*.log'],
  python:['__pycache__/','*.py[cod]','.venv/','.pytest_cache/','*.egg-info/','dist/'],
  java:['*.class','target/','.gradle/','build/'],
  rust:['target/','**/*.rs.bk'],
  macos:['.DS_Store','._*'],
  windows:['Thumbs.db','Desktop.ini'],
  vscode:['.vscode/*','!.vscode/extensions.json'],
  env:['.env','.env.*','!.env.example']
}
function sql(input){
  // Parse a single literal INSERT. No evaluator or database connection.
  const m=/^insert\s+into\s+[a-z_]\w*\s*\(([^()]+)\)\s*values\s*/i.exec(input)
  if(!m)throw Error('Use INSERT INTO table (column, column) VALUES (...).')
  const keys=m[1].split(',').map(k=>k.trim())
  if(keys.some(k=>!/^[a-z_]\w*$/i.test(k))||new Set(keys).size!==keys.length)throw Error('Use unique, unquoted column names.')
  const token=/\s*('(?:''|[^'])*'|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:e[-+]?\d+)?|null|true|false|[(),;])\s*/iy
  let i=m[0].length
  function read(){
    token.lastIndex=i
    const part=token.exec(input)
    if(!part)throw Error('Expected a literal or separator at character '+(i+1)+'.')
    i=token.lastIndex
    return part[1]
  }
  const result=[]
  do{
    if(read()!=='(')throw Error('Expected a parenthesized row.')
    const fields=keys.map((k,j)=>{
      const t=read()
      if(/^[(),;]$/.test(t)||read()!==(j===keys.length-1?')':','))throw Error('Row size must match the column count.')
      const literal=t.startsWith("'")?JSON.stringify(t.slice(1,-1).replaceAll("''","'")):t.toLowerCase()
      return '    '+JSON.stringify(k)+': '+literal
    })
    result.push('  {\n'+fields.join(',\n')+'\n  }')
    if(i===input.length)break
    const sep=read()
    if(sep===';'&&i===input.length)break
    if(sep!==',')throw Error('Use one INSERT statement at a time.')
  }while(true)
  return '[\n'+result.join(',\n')+'\n]'
}
export async function run(slug,input,mode,o){
  const text=input.trim()
  if(!text)throw Error('Enter text or use the example.')
  switch(slug){
    case 'sql-to-json':return sql(text)
    case 'markdown-preview':return markdown(input)
    case 'css-minifier':{
      const {parse,generate}=await import('css-tree')
      const ast=parse(input,{onParseError:e=>{throw e}})
      return generate(ast)
    }
    case 'color-converter':case 'gradient-generator':case 'shadow-generator':return colors(slug,text,o)
    case 'http-status':{
      const {codes,message}=await import('statuses')
      const kinds=['','Informational','Success','Redirection','Client error','Server error']
      const rows=codes.filter(n=>(n+' '+message[n]).toLowerCase().includes(text.toLowerCase())||text==='*')
      if(!rows.length)throw Error('Use an HTTP code, part of a status name or * for all entries.')
      return rows.map(n=>n+' '+message[n]+' · '+kinds[Math.floor(n/100)]).join('\n')
    }
    case 'gitignore-generator':{
      const names=[...new Set(text.toLowerCase().split(/[,\s]+/).filter(Boolean))]
      if(!names.length||names.some(n=>!Object.hasOwn(ignores,n)))throw Error('Choose from '+Object.keys(ignores).join(', ')+'.')
      return [...new Set(names.flatMap(n=>ignores[n]))].join('\n')+'\n'
    }
    case 'mock-json':return mock(text,o.rows)
    case 'openapi-viewer':return api(text)
    case 'lorem-ipsum':{
      const n=integer(text,1,50,'Paragraph count')
      const parts=['Lorem ipsum dolor sit amet, consectetur adipiscing elit.','Donec tristique ligula ut arcu viverra, nec tempor augue blandit.','Sed auctor lorem in leo gravida, eu porta est egestas.','Nulla vitae nisl eget turpis molestie auctor.','Nam consequat mauris sit amet ipsum varius volutpat.','Integer eget neque non mauris placerat aliquet.','Pellentesque luctus risus a sem rutrum finibus.']
      return Array.from({length:n},(_,i)=>Array.from({length:mode==='Short'?2:5},(_,j)=>parts[(i*3+j)%parts.length]).join(' ')).join('\n\n')
    }
    default:throw Error('Unknown code operation.')
  }
}
