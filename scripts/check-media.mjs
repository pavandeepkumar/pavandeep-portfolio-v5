import assert from 'node:assert/strict'
import {PDFDocument,degrees} from 'pdf-lib'
import {getDocument} from 'pdfjs-dist/legacy/build/pdf.mjs'
import {unzipSync} from 'fflate'
import {ranges,dimensions,inspectImage} from '../tools/media-core.mjs'
import {editPDF,pdfExamples} from '../tools/pdf-files.mjs'

assert.deepEqual(ranges('3-4,1',4),[2,3,0])
for(const value of ['1-3,3','0','2-1','4','2,','1.2'])assert.throws(()=>ranges(value,3))
assert.throws(()=>dimensions(5000,5000))
await assert.rejects(inspectImage(new Blob(['<svg/>'])))
const header=Buffer.from('89504e470d0a1a0a0000000d494844520000100000001000','hex')
await assert.rejects(inspectImage(new Blob([header])),/megapixels/)
const files=await pdfExamples()
const pages=files.flatMap((_,index)=>[0,1].map(page=>({index,page})))
async function inspect(blob){
  const task=getDocument({data:await blob.arrayBuffer(),verbosity:0})
  try{
    const doc=await task.promise,items=[]
    for(let i=1;i<=doc.numPages;i++){
      const p=await doc.getPage(i)
      items.push([p.view[2],p.view[3],p.rotate,(await p.getTextContent()).items.map(t=>t.str).join(' ')])
    }
    return items
  }finally{await task.destroy()}
}
const reversed=await editPDF('merge-pdf',files,[...pages].reverse(),{range:''})
assert.deepEqual((await inspect(reversed.blob)).map(p=>p.slice(0,2)),[[350,480],[350,460],[320,480],[320,460]])
const one=(slug,range='',o={})=>editPDF(slug,files.slice(0,1),pages.slice(0,2),{range,...o})
const results=async(...args)=>inspect((await one(...args)).blob)
assert.deepEqual((await results('rotate-pdf','2',{angle:90})).map(p=>p[2]),[0,90])
assert.equal((await results('delete-pdf-pages','1')).length,1)
assert.equal((await results('extract-pdf-pages','2,1'))[0][1],480)
assert.match((await results('number-pdf'))[1][3],/2 \/ 2/)
assert.match((await results('watermark-pdf','',{label:'DRAFT'}))[0][3],/DRAFT/)
assert.match((await results('annotate-pdf','',{label:'Note',left:20,top:10}))[0][3],/Note/)
await assert.rejects(one('delete-pdf-pages','1-2'))
await assert.rejects(one('split-pdf','1'))
const split=await one('split-pdf')
const parts=Object.values(unzipSync(new Uint8Array(await split.blob.arrayBuffer())))
assert.equal(parts.length,2)
for(const part of parts)assert.equal((await inspect(new Blob([part]))).length,1)
await assert.rejects(editPDF('merge-pdf',[new Blob(['bad'])],pages,{range:''}))
const doc=await PDFDocument.create()
doc.addPage([200,240]).setRotation(degrees(90))
doc.getForm().createTextField('field').addToPage(doc.addPage([310,340]))
const mixed=await editPDF('rotate-pdf',[new Blob([await doc.save()])],pages.slice(0,2),{range:'1',angle:270})
assert.deepEqual((await inspect(mixed.blob)).map(p=>p.slice(0,3)),[[200,240,0],[310,340,0]])
console.log('PDF round trips, page ranges and image limits passed')
