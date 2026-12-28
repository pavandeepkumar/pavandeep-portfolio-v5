import assert from 'node:assert/strict'
import { versions } from '../versions.js'

const base = new URL(process.argv[2] ?? 'http://127.0.0.1:3002/')
const pending = new Set(['/versions/', ...versions.map(v => v.href)])
const assets = new Set(versions.map(v => '/previews/'+v.id+'.webp'))

async function get(path) {
  const response = await fetch(new URL(path, base))
  assert.equal(response.status, 200, path+' returned '+response.status)
  return response
}

const sitemap = await (await get('/sitemap.xml')).text()
const robots = await (await get('/robots.txt')).text()
assert.match(robots, /Sitemap: https:\/\/pavandeep\.in\/sitemap.xml/)
assert.equal(new URL((await get('/v6/')).url).pathname, '/')
for (const match of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
  const url = new URL(match[1])
  assert.equal(url.origin, 'https://pavandeep.in')
  assert.doesNotMatch(url.pathname, /^\/v\d+\//)
  pending.add(url.pathname)
}

for (const path of pending) {
  const response = await get(path)
  const html = await response.text()
  assert.match(html, /<title>[^<]+<\/title>/, path)
  if (/^\/v\d+\//.test(path)) {
    assert.match(html, /name="robots" content="noindex/, path)
  } else {
    assert.ok(html.includes('rel="canonical" href="https://pavandeep.in'+path+'"'), path)
    const excluded = /name="robots" content="noindex/.test(html)
    assert.equal(sitemap.includes('<loc>https://pavandeep.in'+path+'</loc>'), !excluded, path)
    if(path.startsWith('/blog/') && html.includes('class="experiment-blog')){
      assert.ok(html.includes('BlogPosting') && html.includes('BreadcrumbList'), path)
      assert.ok(html.includes('Copy code'),path)
    }
  }
  for (const link of html.matchAll(/(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
    const url = new URL(link[1], base)
    if (url.origin !== base.origin || url.pathname.startsWith('/_next/')) continue
    if (/\.[a-z0-9]+$/i.test(url.pathname)) assets.add(url.pathname)
    else pending.add(url.pathname.replace(/\/?$/, '/'))
  }
}
for (const path of assets) {
  const result = await get(path)
  assert.ok((await result.arrayBuffer()).byteLength > 0, path)
}
console.log('Verified '+pending.size+' pages and '+assets.size+' assets.')
