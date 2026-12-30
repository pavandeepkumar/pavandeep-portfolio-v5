'use client'

import { Children, useState } from 'react'
import { ArrowDownWideNarrow, ArrowUpWideNarrow } from 'lucide-react'
import styles from './experience.module.css'

export default function Journey({ company, children }) {
  const [oldestFirst, setOldestFirst] = useState(false)
  const SortIcon = oldestFirst ? ArrowUpWideNarrow : ArrowDownWideNarrow
  return (
    <section className={styles.journey} aria-labelledby="journey">
      <div className={styles.heading}>
        <h2 id="journey">Career journey<em>.</em></h2>
        <span>{company}</span>
        <button type="button" aria-controls="roles" onClick={() => setOldestFirst(!oldestFirst)}>
          <SortIcon aria-hidden="true"/>
          <span aria-live="polite">{oldestFirst ? 'Oldest first' : 'Newest first'}</span>
        </button>
      </div>
      <ol id="roles" className={styles.timeline}>
        {oldestFirst ? Children.toArray(children).reverse() : children}
      </ol>
    </section>
  )
}
