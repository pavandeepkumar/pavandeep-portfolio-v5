self.onmessage=async({data})=>{
  try{
    const {action,slug,pages,options,files,image,multiple}=data
    if(action==='example'){
      const samples=image?await (await import('./pictures.mjs')).exampleImages():await (await import('./pdf-files.mjs')).pdfExamples()
      self.postMessage({samples:multiple?samples:samples.slice(0,1)})
    }else if(action==='preview'){
      self.postMessage({pages:await (await import('./pictures.mjs')).thumbnails(files)})
    }else{
      const output=image?await (await import('./pictures.mjs')).pictures(slug,files,pages,options)
        :await (await import('./pdf-files.mjs')).editPDF(slug,files,pages,options)
      self.postMessage({output})
    }
  }catch(e){self.postMessage({error:e.message})}
}
