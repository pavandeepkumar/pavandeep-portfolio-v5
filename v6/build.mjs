import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { highlights } from './highlights.mjs';
import { riverfront } from './riverfront.mjs';
import { icon, copy, review, dock } from './overview.mjs';
import { showcase } from './showcase.mjs';
import { examples } from './examples.mjs';
import { stories } from './stories.mjs';

process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const icons = JSON.parse(readFileSync('step-icons.json', 'utf8'));
const data = JSON.parse(readFileSync('projects.json', 'utf8'));
const projects = Object.entries(stories).map(([id, story], index) => ({
  ...data.find(p => p.id === id), ...story, index, path: `/projects/${id}/`
}));
const origin = 'https://pavandeep.in';
const name = 'Pavandeep Kumar';
const email = 'pavandeepkumarmlk@gmail.com';
const resume = 'https://drive.google.com/file/d/1HFs8q56v4iO6ya9bCt45zmfgLf0ajRUH/view?usp=sharing';
const profiles = {
  LinkedIn: 'https://in.linkedin.com/in/pavandeepkumar',
  GitHub: 'https://github.com/pavandeepkumar',
  YouTube: 'https://www.youtube.com/@easy-explain-tech',
  Instagram: 'https://www.instagram.com/easy.explain.tech'
};
const craft = 'https://systemcraft.pavandeep.in/';
const date = new Date();
const years = Math.floor(((date.getFullYear()-2023)*12 + date.getMonth()-3)/12);
const bio = `Full stack engineer in Ahmedabad, India. I build web applications, distributed systems and AI tools with React, Node.js and PostgreSQL.`;
const person = { '@type':'Person', '@id':origin+'/#person', name, url:origin+'/', jobTitle:'Full Stack Engineer', description:bio,
  sameAs:Object.values(profiles), knowsAbout:['TypeScript','React','Node.js','PostgreSQL','System design','AI tool calling'] };
const pages = [];
const esc = text => text.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const arrow = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
const out = `<i class="out">${arrow}</i>`;
const badge = '<span class="status">Open to work</span>';
const cv = `<a href="${resume}" target="_blank" rel="noopener">Résumé ${out}</a>`;
const mark = `<a href="/" class="brand"><img src="/assets/pk.svg" width="41" height="41" alt="">${name}</a>`;
const nav = { '/':'Home','/projects/':'Projects','/experience/':'Experience','/learn/':'Learn' };
const social = Object.entries(profiles).filter(([label])=>label!=="LinkedIn").map(([label,url])=>`<a rel="me" href="${url}">${label} ${out}</a>`).join('');
const legacyArt = index => `<span class="object" aria-hidden="true" style="background-position:${index%3*50}% ${Math.floor(index/3)*50}%"></span>`;
const illustration = index => `<span class="art row-${Math.floor(index/5)} col-${index%5}" aria-hidden="true" style="background-position:${index%5*25}% ${Math.floor(index/5)*25}%"></span>`;
const replacements = {0:2, 6:18, 7:21, 8:24};
const object = index => index in replacements
  ? '<span class="object new-art">'+illustration(replacements[index])+'</span>'
  : legacyArt(index);
const contact = `<a class="btn" href="mailto:${email}">Let’s talk ${out}</a>`;
const tags = list => `<div class="tags">${list.map(t=>`<span>${t}</span>`).join('')}</div>`;
const card = p => `<a class="card" style="--tint:${p.tint}" href="${p.path}" data-search="${esc([p.title,p.field,...p.tags,...p.technologies,p.technologies.includes('NestJS')?'Node.js':'',p.summary].join(' ').toLowerCase())}" data-tags="${p.tags.join('|')}">
  <div class="cover"><div><span class="label">${p.field}</span><h3>${p.title}</h3></div>${object(p.index)}</div>
  <p>${p.summary}</p><div class="card-foot">${tags(p.stack)}${out}</div>
</a>`;
const gallery = list => `<div class="gallery">${list.map(card).join('')}</div>`;

mkdirSync('dist/assets',{recursive:true});
for (const asset of ['developer-blue.webp','objects.webp','workflow.webp','learning.webp','showcase.css','geist-latin-wght-normal.woff2','Geist-LICENSE.txt','Lucide-LICENSE.txt','pk.svg','pk-32.png','pk-180.png','pk-512.png','postage.svg','hills.svg','style.css','site.js']) {
  copyFileSync('assets/'+asset,'dist/assets/'+asset);
}
function page(path, title, description, body, entity = person, type = 'WebPage') {
  const url = origin+path;
  const links = Object.entries(nav).map(([href,label])=>`<a href="${href}" ${(href==='/'?path===href:path.startsWith(href))?'aria-current="page"':''}>${label}</a>`).join('');
  const schema = { '@context':'https://schema.org','@type':type, name:title, description, url, mainEntity:entity,
    isPartOf:{'@type':'WebSite',name,url:origin+'/'}, author:person };
  pages.push(url);
  mkdirSync('dist'+path,{recursive:true});
  writeFileSync('dist'+path+'index.html',`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}"><link rel="apple-touch-icon" sizes="180x180" href="/assets/pk-180.png">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/pk-32.png">
<link rel="icon" type="image/svg+xml" sizes="any" href="/assets/pk.svg">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:image" content="${origin}/assets/developer-blue.webp">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/assets/geist-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/style.css">${path==='/'?'<link rel="stylesheet" href="/assets/showcase.css">':''}<script src="/assets/site.js" defer></script>
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>
</head><body class="${path==='/'?'landing':''}"><a href="#main" class="skip">Skip to content</a>
<header><div class="wrap bar">${mark}<nav id="navigation">${links}</nav><div class="actions">${cv}<a class="btn" href="#contact">Contact ${arrow}</a></div>
<button id="menu" hidden aria-controls="navigation" aria-expanded="false">Menu</button></div></header>
${review({name,years,badge,cv,contact,email})}${dock(path)}
<main class="wrap" id="main">${body}</main>
<footer id="contact" aria-labelledby="contact-title">
  <div class="postcard">
    <section class="note">
      <h2 id="contact-title">Let&rsquo;s<br>talk<em>.</em></h2>
      <p><strong>Hiring a full stack engineer?</strong><br>Tell me about your team and what you&rsquo;re building.</p>
      <a href="/experience/">Explore my experience ${arrow}</a>
    </section>
    <div class="recipient">
      <img class="postage" src="/assets/postage.svg" alt="" width="200" height="140" loading="lazy">
      <address>
        <span>${name}</span>
        <a class="email" href="mailto:${email}">${email}</a>
      </address>
      <div class="post-actions">${copy(email)}<a rel="me" href="${profiles.LinkedIn}">LinkedIn ${out}</a>${cv}</div>
    </div>
  </div>
  <div class="bottom"><span>&copy; ${date.getFullYear()} ${name}</span>${social}</div></footer>
</body></html>`);
}
page('/', name+' | Full Stack Software Engineer', bio, `
<section class="hero">${riverfront}<div class="intro">
  <div class="availability">${badge}<span>Ahmedabad, India</span><button class="sky-switch" hidden aria-label="Switch to evening" title="Switch to evening">${icon("moon")}${icon("sun")}</button></div>
  <h1>Pavandeep Kumar<br><em>Full Stack Engineer.</em></h1>
  <p>I build web apps and the systems behind them, from ride matching to AI trip planning.</p>
  <div class="cta"><a class="btn" href="/projects/">View projects ${arrow}</a><a class="btn light" data-review href="/experience/">${icon("brief")} Quick review</a>${copy(email)}</div>
</div><img width="1376" height="1108" src="/assets/developer-blue.webp" alt="" fetchpriority="high"></section>
${highlights(years,illustration,out)}
${showcase({projects,examples,object,arrow,out,profiles,craft})}`,person,'ProfilePage');

page('/projects/', 'Software projects | '+name, 'Explore eight software projects by Pavandeep Kumar, with visual walkthroughs, architecture and implementation details.', `
<h1>Projects<em>.</em></h1>
<div id="filters" hidden><div class="pills">${['All','Backend','Full Stack','AI','Mobile'].map((t,i)=>`<button aria-pressed="${i===0}">${t}</button>`).join('')}</div>
<input aria-label="Search by project or technology" type="search" placeholder="Search projects or technologies"></div>
<p id="count" role="status"></p>${gallery(projects)}`,
{'@type':'ItemList', itemListElement:projects.map((p,i)=>({'@type':'ListItem',position:i+1,url:origin+p.path,name:p.title}))},'CollectionPage');

for(const p of projects){
  const example=examples[p.id];
  const next=projects[(p.index+1)%projects.length];
  page(p.path, p.title+' • '+p.field+' case study | '+name, p.summary+' See how Pavandeep Kumar built it.', `
<a class="back" href="/projects/">← All projects</a>

<section class="case-hero" style="--tint:${p.tint}">
  <div><span class="label">${p.field} &middot; ${p.year}</span><h1>${p.title}</h1><p>${p.summary}</p>${tags(p.stack)}</div>
  <div class="orbit" aria-hidden="true">${object(p.index)}${icons[p.id][0]}${icons[p.id][2]}</div>
</section>
<section class="walkthrough">
  <div class="walk-head"><h2>How it works<em>.</em></h2>
    <button class="play" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8Z" fill="currentColor"/></svg><span>Play workflow</span></button>
  </div>
  <ol class="journey">
    ${p.steps.map((step,i)=>`<li>
      <b class="step-no">0${i+1}</b>${illustration(p.index*3+i)}
      <div><h3>${step}</h3><span class="reading" data-after="${esc(example.after[i])}">${example.before[i]}</span></div>
      ${i<2?'<span class="bridge">'+arrow+'</span>':''}
    </li>`).join('')}
  </ol>
  <div class="experiment">
    <div><span class="label">Example scenario</span><p role="status" data-result="${esc(example.result)}">${p.challenge}</p></div>
    <button hidden>${example.action} ${arrow}</button>
  </div>
</section>
<section class="engineering">
  <div><h2>Under the hood<em>.</em></h2>${tags(p.technologies)}</div>
  <div>
    <details><summary>How I solved it</summary><p>${p.answer}</p><p>${esc(p.solution)}</p></details>
    <details><summary>My contribution</summary><ul>${p.whatIBuilt.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></details>
    <details><summary>Follow a request through the system</summary><ol>${p.architecture.flow.map(t=>`<li>${esc(t)}</li>`).join('')}</ol></details>
    <details><summary>Components and responsibilities</summary>${p.architecture.components.map(c=>`<p><b>${esc(c.name)}</b> &middot; ${esc(c.tech)}<br>${esc(c.role)}</p>`).join('')}</details>
  </div>
</section>
<a class="teaser" href="${next.path}">Next project <b>${next.title}</b> ${arrow}</a>`,
{'@type':'CreativeWork',name:p.title,description:p.summary,url:origin+p.path,author:person,keywords:p.technologies});
}

const roles=[
 ['2026 – Present','Software Engineer','I build distributed services with NestJS and gRPC and connect AI assistants to booking and inventory systems.','travel-buddy','Travel Buddy'],
 ['2025','Full Stack Developer','I took on database design and API development alongside React interfaces, including payment integrations and real-time messaging.','aunest','Aunest'],
 ['2023 – 2025','React Developer','I built operational dashboards and storefronts with React and TypeScript, including state management and API integration.','netparts','Netparts'],
 ['2023','React Intern','I translated Figma designs into responsive interfaces and learned the team’s code review and release process.']
];
page('/experience/', 'Experience and résumé | '+name, name+' has '+years+'+ years in full stack development. Review work history, technical skills, location and availability.', `
<h1>Experience<em>.</em></h1>
<div class="profile"><div>${badge}<h2>Full Stack Engineer</h2><p>${years}+ years in software development · 15+ projects shipped</p>
<p>Based in Ahmedabad, India. Open to relocation and remote, hybrid or on-site roles. My notice period is negotiable.</p>
<div class="cta">${cv}${contact}</div></div>
<div><h3>Core technologies</h3>${tags(['TypeScript','React','Next.js','Node.js','NestJS','PostgreSQL','Redis','Docker','AWS','gRPC','AI tool calling'])}
<a href="${profiles.LinkedIn}">LinkedIn ${out}</a></div></div>
<h2 class="company">Devstree IT Services Pvt. Ltd.</h2>
${roles.map(([period,role,desc,id,title])=>`<div class="role"><b>${period}</b><div><h3>${role}</h3><p>${desc}</p>${id?`<a href="/projects/${id}/">See ${title} ${arrow}</a>`:''}</div></div>`).join('')}`);

page('/learn/', 'Learn system design with '+name, 'Explore SystemCraft simulations and Easy Explain Tech videos by Pavandeep Kumar. Try a load balancing exercise in your browser.', `
<h1>Learn with me<em>.</em></h1>
<section class="lab"><div><span class="label">SystemCraft · Load balancing</span><h2>Can you keep up?</h2>
<p>Each server can handle 100 requests per second. What happens when traffic spikes and a server goes offline?</p>
<div class="pills" id="controls" hidden><button aria-pressed="false">Spike traffic</button><button aria-pressed="false">Stop server</button></div>
<a href="${craft}">Explore SystemCraft ${out}</a></div>
<div><div class="servers">${[1,2,3].map(n=>`<div><span>Server ${n}</span><meter min="0" max="100" value="40" aria-label="Server ${n} utilization"></meter><b>40%</b></div>`).join('')}</div>
<p role="status" id="served">120 of 120 requests served per second.</p></div></section>
<div class="story"><h2>Easy Explain Tech</h2><div><p>I explain how technology works in short videos. Follow along on YouTube or Instagram.</p>
<div class="cta"><a href="${profiles.YouTube}">YouTube ${out}</a><a href="${profiles.Instagram}">Instagram ${out}</a></div></div></div>`,
{'@type':'WebApplication',name:'SystemCraft',url:craft,creator:person,applicationCategory:'EducationalApplication'});

writeFileSync('dist/robots.txt',`User-agent: *
Allow: /
Sitemap: ${origin}/sitemap.xml
`);
writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(url=>`  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>`);
console.log('Built '+pages.length+' pages.');


