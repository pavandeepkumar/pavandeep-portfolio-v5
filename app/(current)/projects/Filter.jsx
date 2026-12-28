'use client'

import { useEffect, useState } from 'react'

export default function Filter({ list, children }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  useEffect(() => setQuery(new URLSearchParams(location.search).get('q') || ''), [])
  function search(e) {
    const value = e.target.value
    setQuery(value)
    const url = new URL(location.href)
    if (value.trim()) url.searchParams.set('q', value)
    else url.searchParams.delete('q')
    history.replaceState(null, '', url)
  }
  const matches = children.filter(
    (_, i) =>
      (category === 'All' || list[i].tags.includes(category)) &&
      list[i].search.includes(query.trim().toLowerCase()),
  )
  return (
    <>
      <div id="filters">
        <div className="pills">
          {['All', 'Backend', 'Full Stack', 'AI', 'Mobile'].map((t) => (
            <button key={t} aria-pressed={category === t} onClick={() => setCategory(t)}>
              {t}
            </button>
          ))}
        </div>
        <input
          aria-label="Search by project or technology"
          type="search"
          placeholder="Search projects or technologies"
          value={query}
          onChange={search}
        />
      </div>
      <p id="count" role="status">
        {matches.length
          ? matches.length + ' of ' + list.length + ' projects'
          : 'No matching projects. Try All or clear your search.'}
      </p>
      <div className="gallery">{matches}</div>
    </>
  )
}
