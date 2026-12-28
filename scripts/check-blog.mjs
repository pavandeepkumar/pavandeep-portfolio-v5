import fs from 'node:fs'
import assert from 'node:assert/strict'
const catalog=JSON.parse(fs.readFileSync('blog/catalog.json','utf8'))
const slugs=new Set(catalog.map(p=>p.slug))
const categories=new Set(catalog.map(p=>p.category))
const keys=new Set()
for (const p of catalog){
  assert.match(p.slug,/^[a-z0-9-]+$/)
  assert.ok(['draft','published'].includes(p.status))
  if(p.status==='published')assert.match(p.date,/^\d{4}-\d{2}-\d{2}$/)
  for(const field of ['title','description','keyword']){
    assert.ok(p[field] && !keys.has(p[field]),p.slug+' '+field)
    keys.add(p[field])
  }
  assert.ok(p.related.every(slug=>slugs.has(slug)&&slug!==p.slug))
  assert.equal(new URL(p.source).protocol,'https:')
  assert.ok(p.tags.length)
  for(const list of [p.demo.before,p.demo.after,p.nodes])assert.equal(list.length,3,p.slug)
  const body=fs.readFileSync('blog/articles/'+p.slug+'.mdx','utf8')
  assert.ok(body.includes('<Experiment />')&&body.includes('## Frequently asked questions'),p.slug)
  const fences=body.match(/^~~~/gm)?.length
  assert.ok(fences>=2 && fences%2===0,p.slug)
  const headings=body.match(/^## .+/gm)
  assert.equal(new Set(headings).size,headings.length)
  assert.doesNotMatch(body,/undefined|TODO|notion\.com/)
}
assert.equal(catalog.length,slugs.size)
assert.equal(fs.readdirSync('blog/articles').filter(f=>f.endsWith('.mdx')).length,slugs.size)
console.log('Checked metadata, references, headings, code and diagram data for '+slugs.size+' articles across '+categories.size+' categories.')
