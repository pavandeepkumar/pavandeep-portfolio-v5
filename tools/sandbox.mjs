export async function markupPreview(source){
  const {parse,serialize}=await import('parse5')
  const doc=parse(source)
  const allowed=new Set('html head body style article section nav aside header footer main h1 h2 h3 h4 h5 h6 p pre code kbd div span ul ol li small mark strong i b em u s br hr table thead tbody tfoot tr th td figure figcaption button label input textarea select option blockquote details summary time a'.split(' '))
  const attrs=new Set('style id class title type placeholder value checked disabled colspan rowspan aria-label'.split(' '))
  function clean(node,depth=0){
    if(depth>64)throw Error('Use a shallower preview.')
    if(!node.childNodes)return
    node.childNodes=node.childNodes.filter(child=>child.nodeName==='#text'||allowed.has(child.tagName)&&child.namespaceURI==='http://www.w3.org/1999/xhtml')
    for(const child of node.childNodes){
      if(child.attrs)child.attrs=child.attrs.filter(a=>attrs.has(a.name))
      clean(child,depth+1)
    }
  }
  clean(doc)
  return serialize(doc).replace('<head>', '<head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; base-uri \'none\'; form-action \'none\'">')
}

// The frame has an opaque origin and receives the program as data. Only the disposable worker executes it.
export function consoleFrame(){
  const nonce=crypto.randomUUID().replaceAll('-','')
  return '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'nonce-'+nonce+'\'; worker-src blob:; connect-src \'none\'; base-uri \'none\'">'+
    '<script nonce="'+nonce+'">'+
    '('+bridge.toString()+')()</script>'
}
function bridge(){
  addEventListener('message',e=>{
    if(e.source!==parent||typeof e.data!=='string')return
    const prefix='const send=self.postMessage.bind(self);let size=0;console.log=(...args)=>{const line=args.map(v=>typeof v==="object"?JSON.stringify(v):String(v)).join(" ");size+=line.length+1;if(size<16000)send({line})};console.warn=console.error=console.log;\n'
    const url=URL.createObjectURL(new Blob([prefix,e.data,'\n;send({done:true})'],{type:'text/javascript'}))
    const worker=new Worker(url)
    URL.revokeObjectURL(url)
    let output=''
    function finish(text){
      worker.terminate()
      clearTimeout(timer)
      parent.postMessage({text},'*')
    }
    const timer=setTimeout(()=>finish('Execution stopped after two seconds.'),2000)
    worker.onmessage=({data})=>{
      if(data?.done)finish(output||'Finished. Use console.log to display values.')
      else if(typeof data?.line==='string'&&output.length<16000)output+=data.line.slice(0,16000)+'\n'
    }
    worker.onerror=event=>{event.preventDefault();finish(event.message||'Check the JavaScript syntax.')}
  },{once:true})
}
