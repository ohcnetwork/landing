'use client'

import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import features from './features.json'
import styles from './page.module.css'

type Feature = { title: string; category: string; summary: string }

const all = features as Feature[]
const categories = ['All', ...Array.from(new Set(all.map((f) => f.category)))]

export function ReleaseNotes() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState(false)

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return all.filter(
      (f) =>
        (category === 'All' || f.category === category) &&
        (!q ||
          f.title.toLowerCase().includes(q) ||
          f.summary.toLowerCase().includes(q)),
    )
  }, [category, query])
  const filtered = category !== 'All' || query.trim() !== ''
  const visible = expanded || filtered ? shown : shown.slice(0, 18)

  return (
    <div className={styles.notes}>
      <div className={styles.notesTools}>
        <label className={styles.search}>
          <Search size={16} aria-hidden="true" />
          <span className={styles.srOnly}>Search release notes</span>
          <input
            type="search"
            placeholder="Search 127 features"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className={styles.chips} role="group" aria-label="Filter by area">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <p className={styles.notesCount} aria-live="polite">
        {shown.length} {shown.length === 1 ? 'feature' : 'features'}
      </p>
      <ul className={styles.notesList}>
        {visible.map((f) => (
          <li key={f.title}>
            <span>{f.category}</span>
            <h3>{f.title}</h3>
            <p>{f.summary}</p>
          </li>
        ))}
      </ul>
      {visible.length < shown.length && (
        <button
          type="button"
          className={styles.showAll}
          onClick={() => setExpanded(true)}
        >
          Show all {shown.length} features
        </button>
      )}
    </div>
  )
}
