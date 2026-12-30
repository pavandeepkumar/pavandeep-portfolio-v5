// Run with a local Playwright installation. PW can point to its package directory.
const {chromium}=require(process.env.PW||'playwright')
const assert=require('node:assert/strict')
const base=process.argv[2]||'http://localhost:3000/'
;(async()=>{let b;try{
b=await chromium.launch()
const p=await b.newPage({viewport:{width:375,height:800},reducedMotion:'reduce'})
const errors=[]
p.on('pageerror',e=>errors.push(e.message))
p.setDefaultTimeout(18000)
p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,300))})
p.on('pageerror',e=>console.log(e.message))
await p.goto(base+'tools/',{waitUntil:'networkidle'})
const visible=()=>p.locator('.utility-grid a').evaluateAll(list=>list.map(a=>a.href))
const search=p.getByRole('searchbox')
const first=await visible()
assert.equal(first.length,12)
const next=p.getByRole('link',{name:'Next page'})
await next.press('Enter')
await p.waitForURL(base+'tools/page/2/')
await p.locator('.tool-pages a[aria-current=page]').filter({hasText:'2'}).waitFor()
const second=await visible()
assert.equal(second.length,12)
await search.fill('merge pdf')
await p.waitForFunction(()=>document.querySelectorAll('.utility-grid a').length===1)
assert.ok((await visible())[0].endsWith('/merge-pdf/'))
await search.fill('nonsense-no-results')
await p.getByText(/No matching tools/).waitFor()
await search.fill('tools')
const filtered=p.getByRole('button',{name:'Next page'})
await filtered.press('Enter')
await p.locator('.tool-pages button[aria-current=page]').filter({hasText:'2'}).waitFor()
await p.getByRole('button',{name:'Clear search'}).press('Enter')
assert.deepEqual(await visible(),second)
await p.goBack()
await p.waitForURL(base+'tools/')
await p.waitForFunction(href=>document.querySelector('.utility-grid a')?.href===href,first[0])
assert.deepEqual(await visible(),first)
const groups=await p.locator('.utility-filters a').evaluateAll(links=>links.map(a=>a.href))
async function collect(url){
  const list=[],seen=new Set()
  while(url){
    assert.ok(!seen.has(url),'Pagination cycle')
    seen.add(url)
    await p.goto(url,{waitUntil:'load'})
    const batch=await visible()
    assert.ok(batch.length>0&&batch.length<=12)
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0)
    list.push(...batch)
    url=await p.evaluate(()=>document.querySelector('.tool-pages [rel=next]')?.href)
    if(url)assert.equal(batch.length,12)
  }
  assert.equal(new Set(list).size,list.length)
  return list
}
const urls=await collect(groups[0])
const categoryURLs=[]
for(const group of groups.slice(1))categoryURLs.push(...await collect(group))
assert.deepEqual([...urls].sort(),categoryURLs.sort())
assert.ok(urls.length>=119)
console.log('Pagination verified for',urls.length,'tools')
urls.reverse()
for(const url of urls){
  console.log(url)
  await p.goto(url,{waitUntil:'networkidle'})
  await p.getByText('Try example',{exact:true}).press('Enter')
  if(await p.locator('.security').count())await p.waitForFunction(()=>!document.querySelector('.security button.primary-action').disabled)
  const media=await p.locator('.media').count()
  if(media){await p.waitForFunction(()=>!document.querySelector('.media button.primary-action').disabled);assert.equal(await p.locator('.media [role=status]').textContent(),'Preview loaded.')}
  if(!url.includes('qr-scanner'))await p.locator('.primary-action').press('Enter')
  if(media){
    await p.waitForFunction(()=>!document.querySelector('.media button.primary-action').disabled)
    assert.equal(await p.locator('.media [role=status]').textContent(),'Result ready.')
    const [file]=await Promise.all([p.waitForEvent('download'),p.getByRole('button',{name:/Download /}).click()])
    assert.ok(require('fs').statSync(await file.path()).size>0)
  }
  if(url.includes('text-to-speech'))await p.waitForFunction(()=>/ready|Reading complete|No installed local voice|Reading unavailable/.test(document.querySelector('.bench [role=status]').textContent))
  else {
    await p.waitForFunction(()=>{const s=document.querySelector('.bench [role=status]').textContent;return s&&!s.startsWith('Processing')&&!s.startsWith('Scanned')})
    assert.match(await p.locator('.bench [role=status]').textContent(),/ready|Code read/)
  }
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0)
  await p.getByRole('button',{name:'Reset'}).click()
  assert.equal(await p.locator('.bench [role=status]').textContent(),'')
}
assert.deepEqual(errors,[])
console.log('Examples passed:',urls.length)
}finally{await b?.close()}})()
