import assert from 'node:assert/strict'
import {sample,evaluate} from '../tools/security.mjs'
import {createPublicKey} from 'node:crypto'
const run=async(slug,mode,extra={})=>evaluate({slug,mode,...await sample(slug,mode),...extra})
assert.equal((await run('hmac-generator','SHA-256')).output,'5bdcc146bf60754e6a042426089575c75a003f089d2739839dec58b964ec3843')
for(const mode of ['SHA-256','SHA-512']){
  assert.equal((await run('checksum-verifier',mode)).valid,true)
  assert.equal((await run('checksum-verifier',mode,{file:new File(['changed'],'file')})).valid,false)
}
assert.ok((await run('password-strength')).score<=2)
for(const mode of ['ES256','RS256']){
  const pair=await evaluate({slug:'keypair-generator',mode})
  assert.equal(createPublicKey(pair.output).asymmetricKeyType,mode==='ES256'?'ec':'rsa')
  assert.equal(pair.privateKey.type,'private')
  const token=await sample('jwt-verifier',mode)
  assert.equal((await evaluate({...token,slug:'jwt-verifier',mode})).valid,true)
  assert.equal((await evaluate({...token,slug:'jwt-verifier',mode,key:pair.output})).valid,false)
}
assert.match((await run('certificate-inspector')).output,/CN=example.org/)
await assert.rejects(evaluate({slug:'certificate-inspector',input:'bad certificate'}))
console.log('HMAC reference, file digests, password meter, disposable keys, signatures and certificate inspection passed')
