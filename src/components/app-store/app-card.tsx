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

/**
 * An app in a grid, as CARE's own App Store shows it: a tile washed in the
 * colours of its icon, with artwork (a README screenshot, the site's demo
 * poster, or the icon) fading in from the top, and its icon, name,
 * description and publisher below. The whole card links to the app's page.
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
        'group relative isolate flex min-h-88 flex-col overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-lg has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-indigo-500 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6',
        featured && 'lg:min-h-112 lg:p-10',
        className,
      )}
    >
      <Backdrop src={app.icon} />
      <Artwork app={app} screenshot={screenshot} featured={featured} />
      {tag && (
        <span className="w-fit rounded-full bg-card/80 px-2.5 py-1 text-[11px]/4 font-semibold tracking-wider text-primary-700 uppercase shadow-xs backdrop-blur-sm">
          {tag.name}
        </span>
      )}
      <div className={cn('mt-auto pt-6', featured && 'lg:max-w-sm')}>
        <AppIcon
          src={app.icon}
          name={app.name}
          size={featured ? 'xl' : 'lg'}
          className="transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
        />
        <h3
          className={cn(
            'mt-4 font-semibold tracking-tight text-foreground',
            featured ? 'text-2xl/8 sm:text-3xl/9' : 'text-xl/7',
          )}
        >
          <Link
            href={appHref(app.id, staticIds)}
            className="outline-none after:absolute after:inset-0"
          >
            {app.name}
          </Link>
        </h3>
        {app.description && (
          <p
            className={cn(
              'mt-2 text-pretty text-muted-foreground',
              featured ? 'text-base/7 sm:text-lg/8' : 'line-clamp-2 text-sm/6',
            )}
          >
            {app.description}
          </p>
        )}
        <div className="mt-4 flex items-center gap-3 text-xs/5 text-soft-foreground">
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

/**
 * The app's icon, enlarged and blurred into a wash of its colours, fading to
 * the card's colour behind the text. Plain emerald if the icon doesn't load.
 */
function Backdrop({ src }: { src?: string }) {
  const ref = useRef<HTMLImageElement>(null)
  const [failed, setFailed] = useState(!src)

  // An image that failed before hydration never fires React's onError.
  useEffect(() => {
    const image = ref.current
    if (image?.complete && image.naturalWidth === 0) setFailed(true)
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-primary-50/60"
    >
      {!failed && (
        <img
          ref={ref}
          src={src}
          alt=""
          className="absolute -top-1/2 left-1/2 size-[140%] max-w-none -translate-x-1/2 object-cover opacity-50 blur-3xl saturate-200"
          onError={() => setFailed(true)}
        />
      )}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-card/40 to-card" />
    </div>
  )
}

/** Fades the artwork out towards the card's text. */
const FADE = '[mask-image:linear-gradient(to_bottom,black_30%,transparent_88%)]'

/**
 * A screenshot (or demo poster) in a tilted window at the card's top right,
 * or else the app's icon, large and tilted, in the corner.
 */
function Artwork({
  app,
  screenshot,
  featured,
}: {
  app: CatalogueApp
  screenshot?: ReadmeImage
  featured: boolean
}) {
  const poster = clipPoster(app.id)
  const [failed, setFailed] = useState(false)
  const image = !failed && (screenshot?.src ?? poster)

  if (!image) {
    return (
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -top-8 -right-8 -z-5 rotate-12 transition-transform duration-500 group-hover:rotate-6 motion-reduce:transition-none',
          featured && 'lg:top-8 lg:right-16',
          FADE,
        )}
      >
        <AppIcon
          src={app.icon}
          name={app.name}
          className={cn(
            'size-48 rounded-[2.75rem] p-7 text-7xl shadow-2xl',
            featured && 'lg:size-72 lg:rounded-[4rem] lg:p-10 lg:text-9xl',
          )}
        />
      </div>
    )
  }
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-x-0 top-0 -z-5 h-3/4 overflow-hidden',
        FADE,
        featured &&
          'lg:h-full lg:[mask-image:linear-gradient(to_bottom,black_55%,transparent)]',
      )}
    >
      <div
        className={cn(
          'absolute top-10 -right-6 w-[82%] origin-top-left -rotate-3 overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-primary-950/10 transition duration-500 group-hover:-translate-y-1 group-hover:-rotate-2 motion-reduce:transition-none',
          featured && 'lg:top-12 lg:w-[55%]',
        )}
      >
        <img
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
          className="block w-full"
          onError={() => setFailed(true)}
        />
      </div>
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
