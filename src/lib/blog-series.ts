import { getAllPosts, type BlogPost } from './blog'

/**
 * Recurring sections of the blog. A post joins a series by carrying the
 * series' slug as a category; it is numbered by date within the series and
 * gets the series layout (contents, "at a glance", outcomes). Add a new
 * series by adding an entry here and its slug to each post's categories.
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
  /** What one post is called ("notes", "update", "report"), and many. */
  noun?: { one: string; many: string }
  /** Heading of the series page's list of posts. */
  indexTitle?: string
  /** Label of the link back to the series index from a post. */
  allLabel?: string
  /** Heading of the series' contents beside a post. */
  contentsLabel?: string
}

export const blogSeries: BlogSeries[] = [
  {
    slug: 'clinical-meet',
    title: 'Clinical Call',
    kind: 'Meeting notes',
    schedule: 'Every Monday · 8 PM IST',
    tagline: 'Where clinicians decide how CARE records care.',
    description:
      'Notes from the weekly call where doctors, nurses and the CARE team review what the field is seeing, define clinical terms, and agree how CARE should model them in FHIR.',
    quote: 'Every structured field starts as a clinical conversation.',
    cta: {
      title: 'Bring your clinical experience to the Monday call.',
      lead: 'Clinicians review forms, workflows and terminology every week before they reach the bedside. Join them.',
      primary: { href: '/ecosystem/clinicians', label: 'Join clinical review' },
    },
    contentsLabel: 'Clinical calls',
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
    indexTitle: 'Earlier calls',
    contentsLabel: 'Community calls',
  },
  {
    slug: 'care-monthly',
    title: 'CARE Monthly',
    kind: 'Monthly update',
    schedule: 'Last day of every month',
    tagline: 'What changed in CARE this month, and where it went live.',
    description:
      'A monthly round-up of the CARE platform since December 2024: the features that shipped, the hospitals and programmes that went live, and what the team is building next.',
    quote: 'Open infrastructure grows a month at a time.',
    cta: {
      title: "See what's new in CARE 3.1.",
      lead: 'The latest release brings together a year of these monthly updates, from one-screen admission to the plugin App Store.',
      primary: { href: '/releases/care-matcha', label: 'Explore CARE 3.1' },
    },
    noun: { one: 'update', many: 'updates' },
    indexTitle: 'Earlier months',
    allLabel: 'All monthly updates',
  },
  {
    slug: 'from-the-field',
    title: 'From the Field',
    kind: 'Field reports',
    tagline: 'Where CARE meets hospitals, governments and communities.',
    description:
      'Reports from deployments, launches and events: where the CARE team went, who it worked with, and what came of it.',
    quote: 'Software for public health is proven on the ground.',
    cta: {
      title: 'Bring CARE to your hospital or programme.',
      lead: 'From a single clinic to a national programme, the CARE team works alongside the people who run care on the ground.',
      primary: { href: '/contact', label: 'Talk to us' },
    },
    noun: { one: 'report', many: 'reports' },
    indexTitle: 'Earlier reports',
    allLabel: 'All field reports',
  },
]

const defaultNoun = { one: 'notes', many: 'notes' }

/** The words a series uses for its posts, with defaults for meeting notes. */
export function seriesWords(series: BlogSeries) {
  const noun = series.noun || defaultNoun
  return {
    noun,
    indexTitle: series.indexTitle || 'Earlier meetings',
    allLabel: series.allLabel || `All ${series.title} ${noun.many}`,
    contentsLabel: series.contentsLabel || `${series.title} contents`,
  }
}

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
