export function diagram(text){
  const tables=new Map(),refs=[]
  let height=30
  for(const raw of text.split(/\r?\n/)){
    const line=raw.trim()
    if(!line)continue
    const edge=/^(\w+)\.(\w+)\s*->\s*(\w+)\.(\w+)$/.exec(line)
    if(edge){refs.push(edge.slice(1));continue}
    const match=/^([a-z_]\w{0,23}):(.+)$/i.exec(line)
    if(!match||tables.has(match[1]))throw Error('Use unique table names followed by a colon and column list.')
    const fields=match[2].split(',').map(f=>f.trim())
    if(fields.length>25||new Set(fields).size!==fields.length||fields.some(f=>!/^[a-z_]\w{0,23}$/i.test(f)))
      throw Error('Use up to 25 unique columns per table, each up to 24 characters.')
    tables.set(match[1],{fields,y:height})
    height+=80+fields.length*30
  }
  if(!tables.size||tables.size>15||refs.length>30)throw Error('Use 1 to 15 tables and at most 30 references.')
  function locate(table,key){
    const row=tables.get(table)
    if(!row||!row.fields.includes(key))throw Error('Unknown reference '+table+'.'+key)
    return row.y+60+row.fields.indexOf(key)*30
  }
  const width=360+refs.length*14
  const output=['<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'" font-family="monospace" font-size="16">',
    '<rect width="100%" height="100%" fill="#f2f6ff"/>',
    '<defs><marker id="end" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#2655ca"/></marker></defs>']
  for(const [name,{fields,y}] of tables){
    output.push('<rect x="24" y="'+y+'" width="276" height="'+(48+30*fields.length)+'" rx="8" fill="white" stroke="#b3c8ed"/>',
      '<rect x="24" y="'+y+'" width="276" height="38" fill="#173b86"/>',
      '<text x="38" y="'+(y+25)+'" fill="white">'+name+'</text>')
    fields.forEach((field,i)=>output.push('<text x="38" y="'+(y+66+i*30)+'" fill="#142c5b">'+field+'</text>'))
  }
  refs.forEach(([a,k,b,l],i)=>{
    const from=locate(a,k),to=locate(b,l)
    if(from===to)throw Error('Choose a different referenced column.')
    output.push('<path d="M300 '+from+' H'+(330+14*i)+' V'+to+' H301" fill="none" stroke="#2655ca" stroke-width="2" marker-end="url(#end)"/>')
  })
  return output.join('\n')+'\n</svg>'
}
