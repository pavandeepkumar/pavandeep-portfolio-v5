const marks = {
  React: '<g stroke="#077da3" stroke-width="1.8"><ellipse cx="16" cy="16" rx="15" ry="5.7"/><ellipse cx="16" cy="16" rx="15" ry="5.7" transform="rotate(60 16 16)"/><ellipse cx="16" cy="16" rx="15" ry="5.7" transform="rotate(120 16 16)"/><circle cx="16" cy="16" r="2" fill="#077da3"/></g>',
  TypeScript: '<rect x="2" y="2" width="28" height="28" rx="5" fill="#286ac3"/><text x="6" y="26" font-size="16" font-weight="750" fill="white">TS</text>',
  'Node.js': '<path d="M16 1 29 8.5v15L16 31 3 23.5v-15Z" fill="#20854d"/><text x="7" y="21" font-size="13" font-weight="750" fill="white">JS</text>',
  PostgreSQL: '<g stroke="#345586" stroke-width="2" fill="#aacdf5"><path d="M4 7v17a12 5 0 0 0 24 0V7"/><ellipse cx="16" cy="7" rx="12" ry="5"/><path d="M4 12a12 5 0 0 0 24 0M4 18a12 5 0 0 0 24 0" fill="none"/></g>'
};

export function highlights(years, illustration, arrow) {
  const stations = Object.entries(marks).map(([name, mark]) => `
    <a href="/projects/?q=${encodeURIComponent(name)}" aria-label="View ${name} projects">
      <svg viewBox="0 0 32 32" aria-hidden="true">${mark}</svg>${name}
    </a>`).join('');
  return `<section class="highlights" aria-label="Career highlights">
    <a class="milestone" href="/experience/">
      ${illustration(9)}
      <span><strong>${years}+ years</strong>of experience</span>${arrow}
    </a>
    <a class="milestone" href="/projects/">
      ${illustration(24)}
      <span><strong>15+ projects</strong>shipped</span>${arrow}
    </a>
    <div class="stations" role="group" aria-label="Browse projects by technology">${stations}</div>
  </section>`;
}
