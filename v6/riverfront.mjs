// A riverfront at the bottom of the hero. Keep the skyline deterministic for static builds.
const repeat = (n, draw) => Array.from({length:n}, (_,i)=>draw(i)).join('');
function blocks(layer) {
  return repeat(63, i=>{
    const height = 22 + (i * 43 + layer * 17) % 55 + (Math.abs(31-i)/31)**6 * 88;
    return `<g transform="translate(${i*26} ${176-height})">
      <rect width="${20+i%7}" height="${height}" rx="1"/>
      ${i%4===0?'<path d="M4 1v-6h12v6M14 -4v-10" stroke="currentColor"/>':''}
      <rect x="4" y="4" width="13" height="${height-6}" fill="url(#office)" />
    </g>`
  })
}

export const riverfront = `<div class="river" aria-hidden="true">
<svg class="city" viewBox="0 0 1600 228" preserveAspectRatio="none">
  <defs><pattern id="office" width="15" height="20" patternUnits="userSpaceOnUse"><path d="M4 6h13M4 16h13" stroke="var(--lit)" stroke-width="3" stroke-dasharray="3 2" opacity=".5"/></pattern></defs>
  <g fill="var(--far)" color="var(--far)">${blocks(0)}</g>
  <g transform="translate(-9 25)" fill="var(--near)" color="var(--near)">${blocks(1)}</g>
  <path d="M0 167H1600V228H0Z" fill="var(--water)"/>
  <g stroke="var(--lit)" opacity=".65">${repeat(106,i=>`<path d="M${i*97%1600} ${174+i*31%53}h${6+i%37}"/>`)}</g>
  <g stroke="var(--steel)" stroke-width="4" fill="none">
    ${repeat(11,i=>`<path d="M${i*162} 165v24m-12-23 12 13 12-13"/>`)}
    <path d="M0 161H1600" stroke-width="7"/>
  </g>
  <g class="metro" transform="translate(460 142)">
    ${repeat(4,i=>`<g transform="translate(${i*61} 0)">
      <rect x="1" width="60" height="15" rx="4" fill="#fff" stroke="#739cce"/>
      <path d="M4 6h54" stroke="#2b507e" stroke-width="6" stroke-dasharray="7 2"/>
      <path d="M1 12h60" stroke="#135cf8" stroke-width="2"/>
    </g>`)}
  </g>
  <g transform="translate(875 0)" stroke="var(--bridge)" fill="none" stroke-linejoin="round">
    <path d="M-140 162 48 75 194 162 334 75 520 162M-140 162 194 98 520 162" stroke-width="5"/>
    <path d="M-140 162 194 98 520 162M-140 162 48 75 194 162 334 75 520 162" transform="translate(0 9)" stroke-width="3"/>
    ${repeat(20,i=>`<path d="M${i*32-110} 160v-${(1-Math.abs(i-9.5)/10)*58}"/>`)}
  </g>
</svg>
</div>`

