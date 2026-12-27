const paths = {
  brief: 'M3 5h18v14H3z M7 9h4m-4 5h10M16 9h1',
  copy: 'M8 8h12v13H8zM4 16V3h12',
  close: 'M6 6l12 12M18 6 6 18',
  home: 'M3 10l9-7 9 7v11h-6v-7H9v7H3z',
  projects: 'M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z',
  learn: 'M2 5q5-2 10 1 5-3 10-1v14q-5-2-10 1-5-3-10-1zM12 6v14',
  mail: 'M2 5h20v14H2zM2 6l10 8L22 6',
  moon: 'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',
};
export const icon = id=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[id]}"/></svg>`;
export const copy = email=>`<button hidden class="copy" data-copy="${email}">${icon('copy')}<span aria-live="polite">Copy email</span></button>`;

export function review({name,years,badge,cv,contact,email}){
  return `<dialog id="overview" aria-labelledby="review-name">
    <form method="dialog"><button aria-label="Close quick review">${icon('close')}</button></form>
    ${badge}<h2 id="review-name">${name}</h2>
    <p>Full Stack Engineer · Ahmedabad, India</p>
    <dl>
      <dt>Experience</dt><dd>${years}+ years · 15+ projects shipped</dd>
      <dt>Current role</dt><dd>Software Engineer at Devstree IT Services</dd>
      <dt>Core stack</dt><dd>React, TypeScript, NestJS, PostgreSQL</dd>
      <dt>Work options</dt><dd>Remote, hybrid or on-site · Open to relocation</dd>
      <dt>Notice period</dt><dd>Negotiable</dd>
    </dl>
    <a class="more" href="/experience/">Full experience and skills →</a>
    <div class="cta">${contact}${cv}${copy(email)}</div>
  </dialog>`
}

export function dock(email, path){
  return `<nav class="dock" aria-label="Shortcuts">
    <a href="/" ${path==='/'?'aria-current="page"':''}>${icon('home')}Home</a>
    <a href="/projects/" ${path.startsWith('/projects/')?'aria-current="page"':''}>${icon('projects')}Projects</a>
    <button data-review aria-haspopup="dialog">${icon('brief')}Review</button>
    <a href="/learn/" ${path==='/learn/'?'aria-current="page"':''}>${icon('learn')}Learn</a>
    <a href="mailto:${email}">${icon('mail')}Email</a>
  </nav>`
}

export function preview(p,example,object,arrow){
  return `<article class="card preview" style="--tint:${p.tint}">
    <a class="cover" href="${p.path}"><div><span class="label">${p.field}</span><h3>${p.title}</h3></div>${object(p.index)}</a>
    <p>${p.summary}</p>
    <div class="mini" hidden>
      <span class="label">Interactive example</span>
      <div role="status">${[1,2].map(i=>`<span data-alt="${example.after[i]}">${example.before[i]}</span>`).join(arrow)}</div>
      <button data-action="${example.action}">${example.action}</button>
    </div>
    <a class="read" href="${p.path}">Case study ${arrow}</a>
  </article>`
}

