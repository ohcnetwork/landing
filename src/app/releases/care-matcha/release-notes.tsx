'use client'

import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import features from './features.json'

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
    <div className="mt-12">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <label className="relative block w-full lg:max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <span className="sr-only">Search release notes</span>
          <input
            type="search"
            placeholder={`Search ${all.length} features`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-10 w-full rounded-lg border border-input bg-background pr-3 pl-9 text-base/6 text-foreground shadow-xs placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:text-sm/6"
          />
        </label>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter by area"
        >
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={cn(
                'cursor-pointer rounded-full border px-3 py-1 text-sm/6 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500',
                category === c
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-muted-foreground hover:text-foreground',
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-6 text-sm/6 text-muted-foreground" aria-live="polite">
        {shown.length} {shown.length === 1 ? 'feature' : 'features'}
      </p>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((f) => (
          <li
            key={f.title}
            className="rounded-xl border border-border bg-card p-5 shadow-xs"
          >
            <p className="text-xs/5 font-medium text-primary">{f.category}</p>
            <h3 className="mt-1 text-base/7 font-semibold text-foreground">
              {f.title}
            </h3>
            <p className="mt-1 text-sm/6 text-pretty text-muted-foreground">
              {f.summary}
            </p>
          </li>
        ))}
      </ul>
      {visible.length < shown.length && (
        <div className="mt-8 flex justify-center">
          <Button variant="outline" size="lg" onClick={() => setExpanded(true)}>
            Show all {shown.length} features
          </Button>
        </div>
      )}
    </div>
  )
}
