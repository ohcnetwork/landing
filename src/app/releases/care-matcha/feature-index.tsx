'use client'

import { ChevronDown, Search } from 'lucide-react'
import { useRef, useState } from 'react'
import styles from './feature-index.module.css'
import features from './features.json'

const pageSize = 8
const categories = [
  ...new Set(features.map((feature) => feature.category)),
].sort()

export function FeatureIndex() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [limit, setLimit] = useState(pageSize)
  const searchInput = useRef<HTMLInputElement>(null)

  const words = search.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const filtered = features.filter((feature) => {
    if (category && feature.category !== category) return false
    const text = [feature.title, feature.summary, feature.category]
      .join(' ')
      .toLowerCase()
    return words.every((word) => text.includes(word))
  })
  const visible = filtered.slice(0, limit)

  function resetFilters() {
    setSearch('')
    setCategory('')
    setLimit(pageSize)
    searchInput.current?.focus()
  }

  return (
    <details className={styles.index}>
      <summary className={styles.toggle}>
        Browse all {features.length} features
        <ChevronDown aria-hidden="true" size={20} />
      </summary>
      <div className={styles.panel}>
        <div className={styles.controls}>
          <label>
            Search features
            <span className={styles.search}>
              <Search aria-hidden="true" size={17} />
              <input
                type="search"
                ref={searchInput}
                value={search}
                placeholder="Try “referrals”"
                onChange={(event) => {
                  setSearch(event.target.value)
                  setLimit(pageSize)
                }}
              />
            </span>
          </label>
          <label>
            Category
            <select
              value={category}
              onChange={(event) => {
                setCategory(event.target.value)
                setLimit(pageSize)
              }}
            >
              <option value="">All categories</option>
              {categories.map((name) => (
                <option value={name} key={name}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className={styles.status}>
          <p role="status" aria-atomic="true">
            {filtered.length > 0
              ? `Showing ${visible.length} of ${filtered.length} ${filtered.length === 1 ? 'feature' : 'features'}`
              : 'No features match your filters.'}
          </p>
          {(search || category) && (
            <button type="button" onClick={resetFilters}>
              Clear filters
            </button>
          )}
        </div>
        {visible.length > 0 && (
          <ul className={styles.results}>
            {visible.map((feature) => (
              <li key={feature.title}>
                <span>{feature.category}</span>
                <strong>{feature.title}</strong>
                <p>{feature.summary}</p>
              </li>
            ))}
          </ul>
        )}
        {visible.length < filtered.length && (
          <button
            className={styles.more}
            type="button"
            onClick={() => setLimit((previous) => previous + pageSize)}
          >
            Show more features
            <ChevronDown aria-hidden="true" size={16} />
          </button>
        )}
      </div>
    </details>
  )
}
