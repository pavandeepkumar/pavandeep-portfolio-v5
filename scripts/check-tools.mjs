import assert from 'node:assert/strict'
import { transform } from '../tools/engine.mjs'

const run = (id,input,mode) => transform(id,input,mode,100000)
const raw = '{"id":900719925474099312345,"same":0,"same":2,"list":[{},[],1e-6,"a b,[]"]}'
const formatted = run('json-formatter',raw,'Format')
assert.equal(run('json-formatter',formatted,'Minify'),raw)
assert.equal(run('json-formatter',raw,'Validate'),'Valid JSON')
assert.throws(()=>run('json-formatter','{\n"x":}','Format'),/line 2/)
assert.throws(()=>run('json-formatter','['.repeat(101)+']'.repeat(101),'Format'),/nesting/)
for(const slug of ['url-encoder','base64']){
  for(const text of ['café ☕','a + b/%40','હેલો','\ufeffhello','🚀'.repeat(500)]){
    assert.equal(run(slug,run(slug,text,'Encode'),'Decode'),text)
  }
  assert.throws(()=>run(slug,'%%%','Decode'))
  assert.throws(()=>run(slug,'a'.repeat(100001),'Encode'))
}
assert.equal(run('url-encoder','a + b','Encode'),'a%20%2B%20b')
assert.equal(run('base64','cat','Encode'),'Y2F0')
assert.throws(()=>run('base64','/w==','Decode'))
const ids=transform('uuid-generator','100','Lowercase',100).split('\n')
assert.equal(new Set(ids).size,100)
for(const id of ids)assert.match(id,/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/)
for(const bad of ['0','101','1.1','-1','1e1'])assert.throws(()=>transform('uuid-generator',bad,'Uppercase',100))
assert.equal(run('word-counter','one\ntwo 👩‍💻','Count'),'Words: 2\nCharacters: 9\nLines: 2\nReading time: 1 min')
assert.throws(()=>run('word-counter','','Count'))
console.log('Five utility engines passed')
