const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;')
function required(s,label){
  if(!s?.trim())throw Error('Enter '+label+'.')
  return s.trim()
}
function http(input,base){
  let url
  try{url=new URL(input,base)}catch{throw Error('Enter a full HTTP or HTTPS URL.')}
  if(!['http:','https:'].includes(url.protocol)||url.username||url.password||/[\x00-\x1f]/.test(input))
    throw Error('Use an HTTP or HTTPS URL without credentials or control characters.')
  return url
}
async function canonical(markup,page){
  const {parse}=await import('parse5')
  const html=parse(markup).childNodes.find(n=>n.tagName==='html')
  const head=html.childNodes.find(n=>n.tagName==='head')
  const attrs=node=>Object.fromEntries(node.attrs.map(a=>[a.name,a.value]))
  const base=head.childNodes.find(n=>n.tagName==='base'&&attrs(n).href)
  const origin=base?http(attrs(base).href,page):page
  const links=head.childNodes.filter(n=>n.tagName==='link'&&attrs(n).rel?.toLowerCase().split(/\s+/).includes('canonical'))
  if(!links.length)return 'Missing canonical link in the document head.'
  const lines=links.map((node,i)=>{
    const href=attrs(node).href?.trim()
    if(!href)return 'Empty href on link '+(i+1)
    let target
    try{target=http(href,origin)}catch{return 'Invalid canonical target on link '+(i+1)}
    const notes=[target.href===page.href?'Self-referencing':'Points to another URL']
    if(!/^https?:\/\//i.test(href))notes.push('Relative reference')
    if(target.hash)notes.push('Contains a fragment')
    if(target.origin!==page.origin)notes.push('Different origin')
    return target.href+'\n'+notes.join(' · ')
  })
  if(links.length>1)lines.unshift('Multiple canonical links found. Check for conflicting targets.')
  return lines.join('\n\n')
}
function redirect(source,destination,mode){
  const path=/^\/(?!\/)[a-zA-Z0-9._~/-]*$/
  if(!path.test(source)||!path.test(destination)||source===destination||
    [source,destination].some(v=>v.split('/').some(part=>part==='.'||part==='..')))
    throw Error('Use two different local paths such as /old and /new. Omit queries, fragments and pattern syntax.')
  if(mode==='Nginx')return 'location = '+source+' {\n  return 301 '+destination+'$is_args$args;\n}'
  if(mode==='Apache')return 'RedirectMatch 301 ^'+source.replaceAll('.','\\.')+'$ '+destination
  return JSON.stringify({redirects:[{source,destination,permanent:true}]},null,2)
}
export async function run(slug,text,mode,o){
  const value=required(text,'input')
  const lines=value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean)
  switch(slug){
    case 'meta-preview':{
      const url=http(o.url)
      return '<title>'+escape(value)+'</title>\n<meta name="description" content="'+escape(required(o.description,'a description'))+'">\n<link rel="canonical" href="'+escape(url.href)+'">'
    }
    case 'open-graph':{
      const props={title:value,type:mode==='Article'?'article':'website',url:http(o.url).href,image:http(o.image).href,description:required(o.description,'a description')}
      return Object.entries(props).map(([key,val])=>'<meta property="og:'+key+'" content="'+escape(val)+'">').join('\n')
    }
    case 'utm-builder':{
      const url=http(value)
      for(const key of ['source','medium','campaign','term','content']){
        const v=['source','medium','campaign'].includes(key)?required(o[key],key):o[key]?.trim()
        if(v)url.searchParams.set('utm_'+key,v)
      }
      return url.href
    }
    case 'robots-generator':{
      if(!/^(\*|[a-z_-]+)$/i.test(value))throw Error('Choose one crawler name or * for all crawlers.')
      const rules=['User-agent: '+value]
      for(const key of ['Allow','Disallow']){
        for(const path of o[key].split(/\r?\n/).map(s=>s.trim()).filter(Boolean)){
          if(!/^\/[^\s#]*$/.test(path))throw Error('Use one path per line starting with / and no spaces or #.')
          rules.push(key+': '+path)
        }
      }
      if(rules.length===1)rules.push('Allow: /')
      if(o.sitemap.trim())rules.push('','Sitemap: '+http(o.sitemap).href)
      return rules.join('\n')+'\n'
    }
    case 'sitemap-generator':{
      const urls=new Set()
      let origin
      for(const line of lines){
        const url=http(line)
        origin??=url.origin
        if(origin!==url.origin||url.href.includes('#')||url.href.length>=2048)throw Error('Use one origin, no fragments and fewer than 2,048 characters per URL.')
        urls.add(url.href)
      }
      return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
        [...urls].map(url=>'  <url><loc>'+escape(url)+'</loc></url>').join('\n')+'\n</urlset>'
    }
    case 'canonical-checker':return canonical(value,http(o.url))
    case 'json-ld-generator':{
      const entity={'@context':'https://schema.org','@type':mode,name:value,url:http(o.url).href,description:required(o.description,'a description')}
      return '<script type="application/ld+json">\n'+JSON.stringify(entity,null,2).replaceAll('<','\\u003c')+'\n</script>'
    }
    case 'redirect-generator':return redirect(value,required(o.destination,'a new path'),mode)
    default:throw Error('Unknown web operation.')
  }
}
