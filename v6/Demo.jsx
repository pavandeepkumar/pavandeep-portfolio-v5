'use client'

import Link from 'next/link'
import { useState } from 'react'
import { arrow } from './ui'

export default function Demo({ id, tint, field, path, title, summary, example, children }) {
  const [active, setActive] = useState(false)
  const values = active ? example.after : example.before
  return (
    <article className={'demo demo-' + id + (active ? ' tested' : '')} style={{ '--tint': tint }}>
      <label className="scene" htmlFor={'try-' + id}>
        {children}
        <span className="demo-badge">Demo</span>
      </label>
      <div className="demo-body">
        <span className="label">{field}</span>
        <h3>
          <Link href={path}>
            {title}
            {arrow}
          </Link>
        </h3>
        <p>{summary}</p>
        <div className="demo-status" role="status">
          <span>{values[1]}</span>
          {arrow}
          <strong>{values[2]}</strong>
        </div>
        <div className="demo-actions">
          <button id={'try-' + id} onClick={() => setActive(!active)}>
            {active ? 'Reset example ↺' : example.action}
          </button>
          <Link href={path} aria-label={title + ' case study'}>
            Case study {arrow}
          </Link>
        </div>
      </div>
    </article>
  )
}
