/**
 * The CARE App Store on experience.ohc.network: its public catalogue API,
 * read both at build time (static pages, for search engines) and in the
 * browser (so an app approved after the last deploy still shows up).
 *
 * The API needs no sign-in and sends `Access-Control-Allow-Origin: *`.
 * `GET /api/plugins/?limit&offset[&tag]` lists apps; `GET /api/plugins/<id>/`
 * adds the app's README.
 */

export const APP_STORE_API = 'https://experience.ohc.network/api/plugins/'

/** Where publishers sign up to list an app. */
export const APP_STORE_HUB = 'https://experience.ohc.network/'

const PAGE_SIZE = 100

export interface StoreTag {
  slug: string
  name: string
}

export interface StoreOrganisation {
  name: string
  description?: string
  verified?: boolean
  logo?: string | null
}

/** A published app, as the API returns it (list and detail). */
export interface StoreApp {
  id: string
  name: string
  description?: string
  publisher?: string
  license?: string
  icon?: string
  /** The publisher's own categories, from the app's care.json. */
  categories?: string[]
  backend?: { healthCheck?: string }
  organisation: StoreOrganisation
  /** Tags the store gives the app. */
  tags: StoreTag[]
  repository?: string
  branch?: string
  care_version?: string
  commit?: string
  approved_at?: string | null
  updated_at?: string | null
  /** Only on the detail endpoint. */
  readme?: string
}

/**
 * An app as the site lists it: the listing without its README, plus the first
 * screenshot of the README, found at build time so cards don't each fetch it.
 */
export type CatalogueApp = Omit<StoreApp, 'readme'> & {
  screenshot?: ReadmeImage
}

export class AppStoreError extends Error {
  status?: number

  constructor(status?: number) {
    super(`The CARE App Store didn't answer (${status ?? 'network error'})`)
    this.status = status
  }
}

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal })
  if (!response.ok) {
    throw new AppStoreError(response.status)
  }
  return (await response.json()) as T
}

/** Every published app, in the store's order. */
export async function fetchStoreApps(signal?: AbortSignal) {
  const apps: StoreApp[] = []
  for (;;) {
    const url = new URL(APP_STORE_API)
    url.searchParams.set('limit', String(PAGE_SIZE))
    url.searchParams.set('offset', String(apps.length))
    const page = await getJson<{ count: number; items: StoreApp[] }>(
      url.toString(),
      signal,
    )
    apps.push(...page.items)
    if (page.items.length === 0 || apps.length >= page.count) {
      return apps
    }
  }
}

/** One app with its README. */
export function fetchStoreApp(id: string, signal?: AbortSignal) {
  return getJson<StoreApp>(`${APP_STORE_API}${encodeURIComponent(id)}/`, signal)
}

/** An app's listing for the catalogue, with its first screenshot. */
export function toCatalogueApp({ readme, ...app }: StoreApp): CatalogueApp {
  const [screenshot] = extractReadmeImages(readme)
  return screenshot ? { ...app, screenshot } : app
}

/** Ids that are safe as a static page path (`view` is the live page). */
export function isPageableId(id: string) {
  return /^[a-z0-9][a-z0-9_-]*$/i.test(id) && id !== 'view'
}

// The store tag that puts an app in the Featured section.
const FEATURED_TAG = 'featured'

export function isFeaturedApp(app: Pick<StoreApp, 'tags'>) {
  return app.tags.some((tag) => tag.slug === FEATURED_TAG)
}

/** The store's tags of an app, without Featured (a section, not a filter). */
export function getAppTags(app: Pick<StoreApp, 'tags'>) {
  return app.tags.filter((tag) => tag.slug !== FEATURED_TAG)
}

/** Whether the app also needs a plugin on the CARE server. */
export function needsServerPlugin(app: Pick<StoreApp, 'backend'>) {
  return Boolean(app.backend?.healthCheck)
}

const ACRONYMS = new Set([
  'abdm',
  'ai',
  'api',
  'asr',
  'emr',
  'fhir',
  'icu',
  'id',
  'ocr',
  'pdf',
  'qr',
  'sms',
])

/** A label for a machine name: `clinical-support` → "Clinical support". */
export function humanize(value: string) {
  return value
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word, index) => {
      const lower = word.toLowerCase()
      if (ACRONYMS.has(lower)) return lower.toUpperCase()
      return index === 0 ? lower[0].toUpperCase() + lower.slice(1) : lower
    })
    .join(' ')
}

export interface ReadmeImage {
  src: string
  alt: string
}

// Badges and vector logos are not screenshots.
const NOT_A_SCREENSHOT = /shields\.io|\/badge|\.svg(\?|#|$)/i

/** The absolute screenshot URLs of a README, in order. */
export function extractReadmeImages(readme?: string): ReadmeImage[] {
  if (!readme) return []
  const images = new Map<string, ReadmeImage>()
  const pattern =
    /!\[([^\]]*)\]\((\S+?)(?:\s+"[^"]*")?\)|<img\s[^>]*?src=["']([^"']+)["'][^>]*?>/gi
  for (const match of readme.matchAll(pattern)) {
    const src = match[2] ?? match[3]
    const alt = match[1] ?? match[0].match(/alt=["']([^"']*)["']/i)?.[1] ?? ''
    if (/^https:\/\//i.test(src) && !NOT_A_SCREENSHOT.test(src)) {
      if (!images.has(src)) images.set(src, { src, alt })
    }
  }
  return Array.from(images.values())
}

// What GitHub names a pasted image ("image", "Screenshot 2026-10-03 at
// 3.15.00 PM"), which says nothing about it.
const PLACEHOLDER_ALT =
  /^(?:image|img|picture|screen ?shot|untitled)(?:[\s\d_.:-]|\b[ap]m\b|\bat\b)*(?:\.(?:png|jpe?g|gif|webp))?$/i

/** A screenshot's alt text, or a plain one if the README's says nothing. */
export function screenshotAlt(image: ReadmeImage, appName: string) {
  const alt = image.alt.trim()
  return alt && !PLACEHOLDER_ALT.test(alt) ? alt : `${appName} in CARE`
}

/** The repository's host and path, for a short "github.com/…" label. */
export function shortUrl(url?: string) {
  if (!url) return undefined
  try {
    const { hostname, pathname } = new URL(url)
    return `${hostname}${pathname}`.replace(/\/$/, '')
  } catch {
    return url
  }
}

/**
 * The page of an app: its static page if the last build saw it, or else the
 * page that loads it from the live store.
 */
export function appHref(id: string, staticIds: ReadonlySet<string>) {
  return staticIds.has(id)
    ? `/apps/${id}`
    : `/apps/view?id=${encodeURIComponent(id)}`
}
