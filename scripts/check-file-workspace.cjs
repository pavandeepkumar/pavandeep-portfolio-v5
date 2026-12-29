const {chromium}=require(process.env.PW||'playwright')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const base=process.argv[2]||'http://localhost:3000/'
;(async()=>{
  const browser=await chromium.launch()
  try{
    const p=await browser.newPage({viewport:{width:1280,height:900}})
    const attempts=[]
    await p.route('**/*',route=>{
      const req=route.request()
      if(req.method()!=='GET'||req.url().includes('private-sample')||req.postData()||!req.url().startsWith(base)){
        attempts.push(req.url())
        return route.abort()
      }
      return route.continue()
    })
    const open=slug=>p.goto(base+'tools/'+slug+'/',{waitUntil:'networkidle'})
    const input=p.locator('input[type=file]')
    const run=p.locator('.media .primary-action')
    const loaded=()=>p.getByText('Preview loaded.').waitFor()
    const save=async()=>{
      await run.click()
      await p.getByText('Result ready.').waitFor()
      const [download]=await Promise.all([p.waitForEvent('download'),p.getByRole('button',{name:/Download /}).click()])
      return fs.readFileSync(await download.path())
    }
    await open('resize-image')
    const image={name:'private-sample.png',mimeType:'image/png',buffer:Buffer.from('invalid')}
    await input.setInputFiles(image)
    await p.getByText(/Choose a valid PNG/).waitFor()
    image.buffer=Buffer.from(await p.evaluate(()=>{
      const c=document.createElement('canvas')
      c.width=320;c.height=160
      const ctx=c.getContext('2d')
      ctx.fillStyle='#112233';ctx.fillRect(0,0,100,100)
      return c.toDataURL().split(',')[1]
    }),'base64')
    await input.setInputFiles(image)
    await loaded()
    await p.getByLabel('Width (px)').fill('160')
    const png=await save()
    assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[160,80])
    assert.equal(await p.evaluate(async()=>{
      const img=document.querySelector('.file-result img')
      await img.decode()
      const ctx=document.createElement('canvas').getContext('2d')
      ctx.drawImage(img,0,0)
      return ctx.getImageData(150,50,1,1).data[3]
    }),0)
    await open('merge-pdf')
    await input.setInputFiles({name:'private-sample.pdf',mimeType:'application/pdf',buffer:Buffer.from('%PDF-invalid')})
    await p.locator('.media [role=status]').filter({hasText:/damaged|invalid|error|incomplete/i}).waitFor()
    const {pdfExamples}=await import('../tools/pdf-files.mjs')
    const files=await pdfExamples()
    const pdfs=await Promise.all(files.map(async f=>({name:f.name,mimeType:f.type,buffer:Buffer.from(await f.arrayBuffer())})))
    await input.setInputFiles(pdfs)
    await loaded()
    await p.getByRole('button',{name:'Move item 1 later'}).press('Enter')
    const output=await save()
    const {getDocument}=await import('pdfjs-dist/legacy/build/pdf.mjs')
    const task=getDocument({data:new Uint8Array(output),verbosity:0})
    const doc=await task.promise
    assert.equal(doc.numPages,4)
    assert.equal((await doc.getPage(1)).view[3],480)
    await task.destroy()
    await input.setInputFiles(pdfs)
    await p.locator('.bench-top button').click()
    await p.waitForTimeout(500)
    assert.equal(await p.locator('figure').count(),0)
    assert.deepEqual(attempts,[])
    console.log('File uploads, error recovery, transparency, keyboard reordering, cancellation and request checks passed')
  }finally{await browser.close()}
})()
