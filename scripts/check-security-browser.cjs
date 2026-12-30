const {chromium}=require(process.env.PW||'playwright')
const assert=require('node:assert/strict')
const base=process.argv[2]||'http://localhost:3000/'
;(async()=>{
  const b=await chromium.launch()
  try{
    const p=await b.newPage({viewport:{width:375,height:812}})
    const leaks=[],errors=[]
    p.setDefaultTimeout(30000)
    p.on('pageerror',e=>errors.push(e.message))
    await p.route('**/*',r=>{
      const req=r.request()
      if(!req.url().startsWith(base)||req.url().includes('fixture-sensitive')||req.postData()||req.method()!=='GET'){
        leaks.push(req.url());return r.abort()
      }
      return r.continue()
    })
    const visit=slug=>p.goto(base+'tools/'+slug+'/',{waitUntil:'networkidle',timeout:90000})
    const button=name=>p.getByRole('button',{name,exact:true})
    async function run(){
      await p.locator('.primary-action').press('Enter')
      await p.waitForFunction(()=>document.querySelector('.bench [role=status]').textContent!=='Processing…')
      const msg=await p.locator('.bench [role=status]').textContent()
      assert.equal(msg,'Result ready.')
    }
    for(const slug of ['certificate-inspector','jwt-verifier','checksum-verifier','hmac-generator','password-strength','keypair-generator']){
      await visit(slug)
      await button('Try example').click()
      await p.waitForFunction(()=>!document.querySelector('.primary-action').disabled)
      if(slug==='password-strength')await p.locator('#secure-source').fill('fixture-sensitive')
      if(slug==='hmac-generator')await p.locator('input[type=password]').fill('fixture-sensitive')
      await run()
      const result=await p.locator('textarea[readonly]').inputValue()
      if(slug==='jwt-verifier')assert.match(result,/Signature verified/)
      if(slug==='checksum-verifier')assert.match(result,/Checksum matches/)
      if(slug==='keypair-generator'){
        const exp=button('Export unencrypted private key')
        assert.equal(await exp.isDisabled(),true)
        assert.match(result,/BEGIN PUBLIC KEY/)
        await p.getByRole('checkbox').check()
        const [file]=await Promise.all([p.waitForEvent('download'),exp.click()])
        const {createPublicKey}=require('node:crypto')
        const pub=createPublicKey(require('node:fs').readFileSync(await file.path())).export({format:'pem',type:'spki'})
        assert.equal(pub.trim(),result.trim())
        assert.equal(await exp.isDisabled(),true)
        await file.delete()
      }
      assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0)
      await button('Reset').click()
      assert.equal(await p.locator('textarea[readonly]').inputValue(),'')
      assert.equal(await p.evaluate(()=>JSON.stringify([localStorage,sessionStorage]).includes('fixture-sensitive')),false)
      console.log(slug,'passed')
    }
    assert.deepEqual(leaks,[])
    assert.deepEqual(errors,[])
  }finally{await b.close()}
})()
