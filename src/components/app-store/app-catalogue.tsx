'use client'

import { Search, SearchX, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

import { Section, SectionHeader } from '@/components/site'
import { Button } from '@/components/ui/button'
import {
  getAppTags,
  isFeaturedApp,
  type CatalogueApp,
  type StoreTag,
} from '@/lib/app-store'
import { cn } from '@/lib/utils'
import { AppCard } from './app-card'
import { useStoreApps } from './use-store-apps'

/**
 * The apps page below its hero: the store's Featured apps, then every app,
 * filterable by the store's tags (kept in the URL as `?tag=`) and searchable.
 */
export function AppCatalogue({ initialApps }: { initialApps: CatalogueApp[] }) {
  const { apps } = useStoreApps(initialApps)
  const staticIds = useMemo(
    () => new Set(initialApps.map((app) => app.id)),
    [initialApps],
  )
  const [tag, setTag] = useState<string>()
  const [query, setQuery] = useState('')

  // The page is built ahead of time, so the filter is read from the URL here.
  useEffect(() => {
    setTag(new URLSearchParams(window.location.search).get('tag') ?? undefined)
  }, [])

  const selectTag = (slug?: string) => {
    setTag(slug)
    const url = new URL(window.location.href)
    if (slug) url.searchParams.set('tag', slug)
    else url.searchParams.delete('tag')
    window.history.replaceState(null, '', url)
  }

  const tags = useMemo(() => {
    const bySlug = new Map<string, { tag: StoreTag; count: number }>()
    for (const app of apps) {
      for (const appTag of getAppTags(app)) {
        const entry = bySlug.get(appTag.slug)
        if (entry) entry.count += 1
        else bySlug.set(appTag.slug, { tag: appTag, count: 1 })
      }
    }
    return Array.from(bySlug.values()).sort(
      (a, b) => b.count - a.count || a.tag.name.localeCompare(b.tag.name),
    )
  }, [apps])

  const search = query.trim().toLowerCase()
  const results = apps
    .filter(
      (app) =>
        (!tag || app.tags.some((appTag) => appTag.slug === tag)) &&
        (!search ||
          [
            app.name,
            app.description,
            app.organisation.name,
            ...getAppTags(app).map((appTag) => appTag.name),
          ].some((value) => value?.toLowerCase().includes(search))),
    )
    .sort((a, b) => a.name.localeCompare(b.name))
  const featured = apps.filter(isFeaturedApp)
  const isFiltering = Boolean(tag || search)
  const tagName = tags.find((entry) => entry.tag.slug === tag)?.tag.name

  return (
    <>
      {featured.length > 0 && (
        <Section aria-labelledby="featured-title">
          <SectionHeader
            eyebrow="Featured"
            title="Picked by the App Store team."
            titleId="featured-title"
          />
          <div className="mt-10 grid gap-6 sm:mt-12">
            {featured.map((app) => (
              <AppCard key={app.id} app={app} staticIds={staticIds} featured />
            ))}
          </div>
        </Section>
      )}

      <Section tone="muted" id="apps" aria-labelledby="apps-title">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Every app"
            title={
              tagName
                ? `${tagName} apps for CARE.`
                : `${apps.length} ${apps.length === 1 ? 'app' : 'apps'}, and counting.`
            }
            lead="Each one installs from inside CARE, at runtime, with no rebuild."
            titleId="apps-title"
          />
          <label className="relative block w-full lg:w-80">
            <span className="sr-only">Search apps</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-soft-foreground"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search apps and publishers"
              className="h-11 w-full rounded-lg border border-border bg-card pr-3 pl-10 text-sm text-foreground shadow-xs placeholder:text-soft-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
            />
          </label>
        </div>

        {tags.length > 0 && (
          <div
            role="group"
            aria-label="Filter by tag"
            className="mt-8 flex flex-wrap gap-2"
          >
            <TagChip
              label="All"
              count={apps.length}
              active={!tag}
              onClick={() => selectTag(undefined)}
            />
            {tags.map((entry) => (
              <TagChip
                key={entry.tag.slug}
                label={entry.tag.name}
                count={entry.count}
                active={tag === entry.tag.slug}
                onClick={() =>
                  selectTag(tag === entry.tag.slug ? undefined : entry.tag.slug)
                }
              />
            ))}
          </div>
        )}

        {results.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((app) => (
              <AppCard key={app.id} app={app} staticIds={staticIds} />
            ))}
          </div>
        ) : (
          <div className="mt-8 flex flex-col items-center rounded-xl border border-dashed border-strong-border bg-card px-6 py-16 text-center">
            <SearchX
              aria-hidden="true"
              className="size-8 text-soft-foreground"
            />
            <p className="mt-4 text-lg/7 font-semibold text-foreground">
              {isFiltering ? 'No apps match.' : 'No apps yet.'}
            </p>
            <p className="mt-1 text-sm/6 text-muted-foreground">
              {isFiltering
                ? 'Try another word, or clear the filters.'
                : 'Check back soon: new apps appear here once the App Store approves them.'}
            </p>
            {isFiltering && (
              <Button
                variant="outline"
                className="mt-6"
                onClick={() => {
                  setQuery('')
                  selectTag(undefined)
                }}
              >
                <X />
                Clear filters
              </Button>
            )}
          </div>
        )}
      </Section>
    </>
  )
}

function TagChip({
  label,
  count,
  active,
  onClick,
}: {
  label: string
  count: number
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500',
        active
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-card text-foreground hover:border-primary-300',
      )}
    >
      {label}
      <span
        className={cn(
          'text-xs tabular-nums',
          active ? 'text-primary-200' : 'text-soft-foreground',
        )}
      >
        {count}
      </span>
    </button>
  )
}
