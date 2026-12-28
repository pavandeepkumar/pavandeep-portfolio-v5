import Link from 'next/link'
import { paths } from './icons'
import { resume } from './content'

export function Icon({ id }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d={paths[id]} />
    </svg>
  )
}

export const arrow = <Icon id="arrow" />
export const out = <i className="out">{arrow}</i>
export const badge = <span className="status">Open to work</span>
export const cv = (
  <Link href={resume} target="_blank" rel="noopener">
    Résumé {out}
  </Link>
)

export function Illustration({ index }) {
  const row = Math.floor(index / 5)
  return (
    <span
      className={'art row-' + row + ' col-' + (index % 5)}
      aria-hidden="true"
      style={{ backgroundPosition: (index % 5) * 25 + '% ' + row * 25 + '%' }}
    />
  )
}

const replacements = { 0: 2, 6: 18, 7: 21, 8: 24 }
export function Artwork({ index }) {
  if (index in replacements)
    return (
      <span className="object new-art">
        <Illustration index={replacements[index]} />
      </span>
    )
  return (
    <span
      className="object"
      aria-hidden="true"
      style={{ backgroundPosition: (index % 3) * 50 + '% ' + Math.floor(index / 3) * 50 + '%' }}
    />
  )
}

export function Tags({ items }) {
  return (
    <div className="tags">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  )
}
