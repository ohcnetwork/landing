'use client'

import { useInView } from 'framer-motion'
import { BadgeCheck } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { Link } from '@/components/link'
import {
  appHref,
  extractReadmeImages,
  fetchStoreApp,
  getAppTags,
  needsServerPlugin,
  type CatalogueApp,
  type ReadmeImage,
} from '@/lib/app-store'
import { cn } from '@/lib/utils'
import { AppIcon } from './app-icon'
import { clipPoster } from './clips'
import { NewBadge } from './new-badge'

/**
 * An app in a grid: artwork (a README screenshot, the site's demo poster, or
 * the icon), then its icon, tag, name, description and publisher. The whole
 * card links to the app's page.
 */
export function AppCard({
  app,
  staticIds,
  featured = false,
  className,
}: {
  app: CatalogueApp
  /** Apps with a page built ahead of time. */
  staticIds: ReadonlySet<string>
  /** The wide layout of the Featured section. */
  featured?: boolean
  className?: string
}) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '200px' })
  const screenshot = useScreenshot(app, inView && !staticIds.has(app.id))
  const [tag] = getAppTags(app)

  return (
    <article
      ref={ref}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-xs transition hover:border-primary-300 hover:shadow-md has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-indigo-500 motion-reduce:transition-none',
        featured && 'lg:flex-row-reverse',
        className,
      )}
    >
      <Artwork
        app={app}
        screenshot={screenshot}
        className={cn(
          'aspect-[16/10] border-b border-border',
          featured && 'lg:aspect-auto lg:w-3/5 lg:border-b-0 lg:border-l',
        )}
      />
      <div
        className={cn(
          'flex flex-1 flex-col p-5 sm:p-6',
          featured && 'lg:justify-center lg:p-10',
        )}
      >
        <div className="flex items-start gap-3">
          <AppIcon
            src={app.icon}
            name={app.name}
            size={featured ? 'lg' : 'md'}
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              {tag && (
                <span className="text-xs font-semibold tracking-wide text-primary uppercase">
                  {tag.name}
                </span>
              )}
              <NewBadge app={app} />
            </div>
            <h3
              className={cn(
                'mt-1 font-semibold tracking-tight text-foreground',
                featured ? 'text-2xl/8 sm:text-3xl/9' : 'text-lg/7',
              )}
            >
              <Link
                href={appHref(app.id, staticIds)}
                className="outline-none after:absolute after:inset-0"
              >
                {app.name}
              </Link>
            </h3>
          </div>
        </div>
        {app.description && (
          <p
            className={cn(
              'mt-3 text-pretty text-muted-foreground',
              featured ? 'text-base/7 sm:text-lg/8' : 'line-clamp-3 text-sm/6',
            )}
          >
            {app.description}
          </p>
        )}
        <div className="mt-auto flex items-center gap-3 pt-5 text-xs/5 text-soft-foreground">
          <span className="inline-flex min-w-0 flex-1 items-center gap-1">
            <span className="truncate">{app.organisation.name}</span>
            {app.organisation.verified && (
              <BadgeCheck
                aria-label="Verified publisher"
                className="size-4 shrink-0 text-primary"
              />
            )}
          </span>
          <span className="shrink-0 whitespace-nowrap">
            {needsServerPlugin(app) ? 'Needs a server plugin' : 'Frontend only'}
          </span>
        </div>
      </div>
    </article>
  )
}

function Artwork({
  app,
  screenshot,
  className,
}: {
  app: CatalogueApp
  screenshot?: ReadmeImage
  className?: string
}) {
  const poster = clipPoster(app.id)
  const [failed, setFailed] = useState(false)
  const image = !failed && (screenshot?.src ?? poster)

  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative overflow-hidden bg-linear-to-br from-primary-50 via-soft-background to-primary-100/60',
        className,
      )}
    >
      {image ? (
        <div className="absolute top-6 -right-6 left-8 overflow-hidden rounded-lg bg-white shadow-lg ring-1 ring-primary-950/10 transition duration-500 group-hover:-translate-y-1 motion-reduce:transition-none sm:top-8 sm:left-10">
          <img
            src={image}
            alt=""
            loading="lazy"
            decoding="async"
            className="block w-full object-cover object-left-top"
            onError={() => setFailed(true)}
          />
        </div>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <AppIcon
            src={app.icon}
            name={app.name}
            size="xl"
            className="rotate-6 shadow-lg transition-transform duration-500 group-hover:rotate-3 motion-reduce:transition-none"
          />
        </div>
      )}
    </div>
  )
}

/**
 * The card's screenshot. Apps the last build saw carry it already; for an app
 * approved since, its README is fetched once the card scrolls into view.
 */
function useScreenshot(app: CatalogueApp, shouldFetch: boolean) {
  const [fetched, setFetched] = useState<ReadmeImage>()
  const needed = shouldFetch && !app.screenshot && !clipPoster(app.id)

  useEffect(() => {
    if (!needed) return
    const controller = new AbortController()
    fetchStoreApp(app.id, controller.signal).then(
      (detail) => setFetched(extractReadmeImages(detail.readme)[0]),
      () => {},
    )
    return () => controller.abort()
  }, [app.id, needed])

  return app.screenshot ?? fetched
}
