import assert from 'node:assert/strict'
import {run} from '../tools/conversions.mjs'
const source='[{"id":9007199254740993,"text":"a,b"},{"id":1,"text":"=test"}]'
const csv=await run('json-to-csv',source)
assert.match(csv,/9007199254740993/)
assert.match(csv,/'=test/)
assert.equal(JSON.parse(await run('csv-to-json',csv,'Create JSON'))[0].text,'a,b')
await assert.rejects(run('csv-to-json','a,a\n1,2','Create JSON'))
assert.deepEqual(JSON.parse(await run('csv-viewer','a,b\n1,2','Preview CSV')),[['a','b'],['1','2']])
assert.equal(await run('tsv-converter','a\tb','TSV to CSV'),'"a","b"')
assert.match(await run('json-diff','{"a/b":23}','',{after:'{"a/b":24}'}),/a~1b/)
assert.equal(await run('json-diff','{"b":1,"a":2}','',{after:'{"a":2,"b":1}'}),'No differences.')
assert.equal(JSON.parse(await run('json-schema',source)).items.properties.id.type,'number')
assert.match(await run('yaml-to-json','id: 9007199254740993'),/9007199254740993/)
await assert.rejects(run('json-to-yaml',source))
assert.match(await run('json-to-yaml','{"a":1}'),/a: 1/)
await assert.rejects(run('yaml-to-json','x: &x [1]\ny: *x'))
await assert.rejects(run('xml-formatter','<!DOCTYPE test><test/>'))
assert.match(await run('xml-formatter','<tree><a>1</a></tree>'),/\n  <a>1/)
assert.match(await run('xml-to-json','<id>001</id>'),/001/)
for(const slug of ['html-entities','hex-converter','unicode-converter']){
  const text='🍎 & <É> ગુજરાતી'
  assert.equal(await run(slug,await run(slug,text,'Encode'),'Decode'),text)
}
assert.equal(JSON.parse(await run('url-parser','https://example.org/?a=1&a=2')).parameters.length,2)
assert.equal(await run('query-builder','[["q","A & B"]]','Encode'),'q=A+%26+B')
assert.equal(JSON.parse(await run('jwt-decoder','eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJkZW1vIn0.example')).authenticated,false)
assert.match(await run('cron-explainer','0 9 * * 1-5'),/09:00/)
assert.match(await run('sql-formatter','select id from orders','SQL'),/SELECT/)
assert.match(await run('html-formatter','<main><div>ok</div></main>'),/<div>ok/)
assert.match(await run('js-formatter','let x=1'),/let x = 1/)
console.log('Conversion and formatting checks passed')
