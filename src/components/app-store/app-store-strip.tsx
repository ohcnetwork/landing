'use client'

import { ArrowRight, BadgeCheck } from 'lucide-react'
import { useMemo } from 'react'

import { Link } from '@/components/link'
import { Eyebrow, SubsectionTitle } from '@/components/ui/typography'
import {
  appHref,
  getAppTags,
  isFeaturedApp,
  type CatalogueApp,
} from '@/lib/app-store'
import { cn } from '@/lib/utils'
import { AppIcon } from './app-icon'
import { NewBadge } from './new-badge'
import { useStoreApps } from './use-store-apps'

/**
 * A few App Store apps, for pages about plugins: featured apps first, then by
 * name, with a link to the whole store. `tag` keeps only that tag's apps.
 */
export function AppStoreStrip({
  apps: initialApps,
  tag,
  exclude,
  eyebrow = 'In the App Store',
  title,
  limit = 6,
  className,
}: {
  apps: CatalogueApp[]
  tag?: string
  /** An app to leave out, such as the one whose page this is. */
  exclude?: string
  eyebrow?: string
  /** Defaults to the number of apps, e.g. "8 apps you can install today". */
  title?: string
  limit?: number
  className?: string
}) {
  const { apps } = useStoreApps(initialApps)
  const staticIds = useMemo(
    () => new Set(initialApps.map((app) => app.id)),
    [initialApps],
  )
  const listed = apps
    .filter(
      (app) =>
        app.id !== exclude &&
        (!tag || app.tags.some((appTag) => appTag.slug === tag)),
    )
    .sort(
      (a, b) =>
        Number(isFeaturedApp(b)) - Number(isFeaturedApp(a)) ||
        a.name.localeCompare(b.name),
    )
  if (listed.length === 0) return null

  const seeAll = tag ? `/apps?tag=${encodeURIComponent(tag)}` : '/apps'

  return (
    <div
      className={cn(
        'rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-8',
        className,
      )}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <SubsectionTitle className="mt-2">
            {title ??
              `${listed.length} ${listed.length === 1 ? 'app' : 'apps'} you can install today`}
          </SubsectionTitle>
        </div>
        <Link
          href={seeAll}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
        >
          See all apps
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {listed.slice(0, limit).map((app) => {
          const [appTag] = getAppTags(app)
          return (
            <li
              key={app.id}
              className="group relative flex min-w-0 items-center gap-3 rounded-xl border border-border bg-background p-3 transition-colors hover:border-primary-300 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-indigo-500"
            >
              <AppIcon src={app.icon} name={app.name} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 truncate text-sm/6 font-semibold text-foreground">
                  <Link
                    href={appHref(app.id, staticIds)}
                    className="truncate outline-none after:absolute after:inset-0"
                  >
                    {app.name}
                  </Link>
                  {app.organisation.verified && (
                    <BadgeCheck
                      aria-label="Verified publisher"
                      className="size-3.5 shrink-0 text-primary"
                    />
                  )}
                </p>
                <p className="truncate text-xs/5 text-soft-foreground">
                  {appTag?.name ?? app.organisation.name}
                </p>
              </div>
              <NewBadge app={app} />
            </li>
          )
        })}
      </ul>
      {listed.length > limit && (
        <p className="mt-4 text-sm/6 text-muted-foreground">
          And {listed.length - limit} more in the{' '}
          <Link
            href={seeAll}
            className="font-semibold text-primary hover:underline"
          >
            App Store
          </Link>
          .
        </p>
      )}
    </div>
  )
}

/** "8 apps · 1 publisher", from the live store once the browser has it. */
export function AppStoreCount({ apps: initialApps }: { apps: CatalogueApp[] }) {
  const { apps, status } = useStoreApps(initialApps)
  const publishers = new Set(apps.map((app) => app.organisation.name)).size

  return (
    <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2 text-sm/6 text-muted-foreground">
      <span
        aria-hidden="true"
        className={cn(
          'size-2 rounded-full',
          status === 'live' ? 'animate-pulse bg-primary' : 'bg-soft-foreground',
        )}
      />
      <span>
        <span className="font-semibold text-foreground">{apps.length}</span>{' '}
        {apps.length === 1 ? 'app' : 'apps'} from{' '}
        <span className="font-semibold text-foreground">{publishers}</span>{' '}
        {publishers === 1 ? 'publisher' : 'publishers'}
        {status === 'live' && ', live from the App Store'}
      </span>
    </p>
  )
}
