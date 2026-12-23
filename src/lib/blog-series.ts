import { getAllPosts, type BlogPost } from './blog'

/**
 * Recurring sections of the blog. A post joins a series by carrying the
 * series' slug as a category; it is numbered by date within the series and
 * gets the series layout (contents, "at a glance", outcomes). Add a new
 * series (a community call, a field journal…) by adding an entry here.
 */
export interface BlogSeries {
  slug: string
  title: string
  /** Short label for the kind of writing, shown beside the issue number. */
  kind: string
  /** When the series happens, if it follows a schedule. */
  schedule?: string
  tagline: string
  description: string
  quote?: string
  cta: {
    title: string
    lead: string
    primary: { href: string; label: string }
  }
}

export const blogSeries: BlogSeries[] = [
  {
    slug: 'clinical-meet',
    title: 'Clinical Meet',
    kind: 'Field notes',
    schedule: 'Mondays · 8 PM IST',
    tagline: 'Where clinicians decide how CARE records care.',
    description:
      'Notes from the weekly call where doctors, nurses and the CARE team review what the field is seeing, define clinical terms, and agree how CARE should model them in FHIR.',
    quote: 'Every structured field starts as a clinical conversation.',
    cta: {
      title: 'Bring your clinical experience to the Monday call.',
      lead: 'Clinicians review forms, workflows and terminology every week before they reach the bedside. Join them.',
      primary: { href: '/ecosystem/clinicians', label: 'Join clinical review' },
    },
  },
  {
    slug: 'community-call',
    title: 'Community Call',
    kind: 'Demo notes',
    schedule: 'Alternate Tuesdays · 5 PM IST',
    tagline: 'What the CARE team built this sprint, shown live.',
    description:
      'Notes from the fortnightly call where CARE engineers and designers demo what they built in the last sprint, so implementers and contributors can plan around what is coming. Demos link to the pull requests behind them.',
    quote: 'If it was built this sprint, it gets demoed.',
    cta: {
      title: 'Build CARE in the open with us.',
      lead: 'Every demo in these notes starts as a pull request that anyone can read, test and improve.',
      primary: { href: '/developers', label: 'Start contributing' },
    },
  },
]

export interface SeriesEntry extends BlogPost {
  /** Position in the series, oldest first, starting at 1. */
  number: number
}

export function getSeries(slug: string): BlogSeries | undefined {
  return blogSeries.find((series) => series.slug === slug)
}

export function getSeriesForPost(
  post: Pick<BlogPost, 'categories'>,
): BlogSeries | undefined {
  return blogSeries.find((series) =>
    post.categories?.some((category) => category.slug === series.slug),
  )
}

/** Every post in a series, oldest first, numbered. */
export function getSeriesEntries(slug: string): SeriesEntry[] {
  return getAllPosts()
    .filter((post) =>
      post.categories?.some((category) => category.slug === slug),
    )
    .sort(
      (a, b) =>
        new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime(),
    )
    .map((post, index) => ({ ...post, number: index + 1 }))
}

export function issueLabel(number: number): string {
  return `No. ${String(number).padStart(2, '0')}`
}

/** Entries grouped by month, newest month first, for a contents list. */
export function groupEntriesByMonth(entries: SeriesEntry[]) {
  const groups = new Map<string, SeriesEntry[]>()
  for (const entry of entries) {
    const key = entry.publishedAt.slice(0, 7)
    groups.set(key, [...(groups.get(key) || []), entry])
  }
  return Array.from(groups.entries())
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([month, items]) => ({
      month,
      entries: [...items].sort((a, b) => b.number - a.number),
    }))
}
