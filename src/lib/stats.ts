import snapshot from '@/data/stats.json'

/**
 * CARE's headline numbers, from https://metrics.ohc.network/data/stats.json
 * (built nightly by ohcnetwork/care_metrics). Every build refreshes the saved
 * copy in src/data/stats.json first (scripts/stats-snapshot.mjs, run by
 * `prebuild`) and keeps the old copy if the metrics site can't be reached, so
 * pages render real numbers with no request. <LiveStat> then updates the
 * biggest numbers in the browser, so they stay current between deploys.
 */
export const STATS_URL = 'https://metrics.ohc.network/data/stats.json'
export const METRICS_SITE = 'https://metrics.ohc.network'

export type Counts = {
  deployments: number
  live: number
  patients: number
  encounters: number
  users: number
  facilities: number
  /** By FHIR encounter class (hh, amb, imp, emer, vr, obsenc); live deployments only. */
  encounters_by_type: Record<string, number>
}

export type SettingKey =
  | 'palliative'
  | 'hmis'
  | 'teleicu'
  | 'pandemic'
  | 'other'

export type Deployment = {
  id: string
  name: string
  setting: SettingKey
  tags: string[]
  went_live: string | null
  retired: boolean
  status: string | null
  last_date: string | null
  patients: number | null
  encounters: number | null
  users: number | null
  facilities: number | null
  encounters_by_type: Record<string, number> | null
}

export type Stats = {
  schema: number
  source: string
  generated_at: string
  as_of: string | null
  coverage: {
    population: number
    population_year: number | null
    states: string[]
  }
  totals: Counts
  by_setting: Partial<Record<SettingKey, Counts & { label: string }>>
  deployments: Deployment[]
}

export const stats = snapshot as unknown as Stats

const empty: Counts = {
  deployments: 0,
  live: 0,
  patients: 0,
  encounters: 0,
  users: 0,
  facilities: 0,
  encounters_by_type: {},
}

/** Counts for one care setting (zeros if the setting is missing). */
export function setting(key: SettingKey, from: Stats = stats): Counts {
  return from.by_setting[key] ?? empty
}

/** One deployment's latest numbers by id (e.g. "kerala"), or undefined. */
export function deployment(id: string, from: Stats = stats) {
  return from.deployments?.find((d) => d.id === id)
}

/** Kerala's palliative care grid, the reference home-care deployment. */
const kerala = deployment('kerala')
export const keralaGrid = {
  patients: fmtPlus(kerala?.patients ?? 0),
  homeVisits: fmtPlus(
    kerala?.encounters_by_type?.hh ?? kerala?.encounters ?? 0,
  ),
  users: fmtPlus(kerala?.users ?? 0),
}

/** True when a fetched payload looks like a stats.json we understand. */
export function isStats(value: unknown): value is Stats {
  const v = value as Stats | null
  return (
    !!v &&
    v.schema === 1 &&
    typeof v.totals?.users === 'number' &&
    v.totals.users > 0 &&
    typeof v.coverage?.population === 'number'
  )
}

/* ------------------------------------------------------------- formatting */

export type StatFormat = 'int' | 'compact' | 'millions' | 'plus'

/** 20833 -> "20,833" */
export function fmtInt(n: number) {
  return Math.round(n).toLocaleString('en-US')
}

/**
 * 4893254 -> "4.9M", 552926 -> "553K", 100391 -> "100.4K", 3457 -> "3,457".
 * One decimal below 10M, and below 1M only when it adds information.
 */
export function fmtCompact(n: number) {
  if (n >= 1e6) return `${trim(n / 1e6, n >= 1e7 ? 0 : 1)}M`
  if (n >= 1e5) return `${trim(n / 1e3, n >= 2e5 ? 0 : 1)}K`
  if (n >= 1e4) return `${trim(n / 1e3, 1)}K`
  return fmtInt(n)
}

/** 2814923 -> "2.8 million", 193009000 -> "193 million" */
export function fmtMillionWords(n: number) {
  return `${trim(n / 1e6, n >= 1e7 ? 0 : 1)} million`
}

/** Rounds down to a friendly floor: 42412 -> "42K+", 195258 -> "195K+". */
export function fmtPlus(n: number) {
  if (n >= 1e6) return `${Math.floor(n / 1e5) / 10}M+`
  if (n >= 1e3) return `${Math.floor(n / 1e3).toLocaleString('en-US')}K+`
  return `${n}+`
}

export function formatStat(n: number, format: StatFormat) {
  switch (format) {
    case 'int':
      return fmtInt(n)
    case 'compact':
      return fmtCompact(n)
    case 'millions':
      return fmtMillionWords(n)
    case 'plus':
      return fmtPlus(n)
  }
}

function trim(n: number, digits: number) {
  return n.toFixed(digits).replace(/\.0$/, '')
}

/** "2026-12-20" -> "20 December 2026" */
export function fmtStatsDate(isoDay: string | null | undefined) {
  if (!isoDay) return ''
  const [y, m, d] = isoDay.split('-').map(Number)
  const month = new Date(Date.UTC(y, m - 1, d)).toLocaleString('en-GB', {
    month: 'long',
    timeZone: 'UTC',
  })
  return `${d} ${month} ${y}`
}

/* ------------------------------------------------- ready-made strings */

/** Pre-formatted headline numbers for copy and metadata. */
export const headline = {
  users: fmtInt(stats.totals.users),
  facilities: fmtInt(stats.totals.facilities),
  patients: fmtCompact(stats.totals.patients),
  encounters: fmtCompact(stats.totals.encounters),
  deployments: String(stats.totals.live),
  people: fmtMillionWords(stats.coverage.population),
  peopleShort: `${Math.round(stats.coverage.population / 1e6)}M`,
  states: stats.coverage.states.length,
  date: fmtStatsDate(stats.as_of),
}

/** Path into Stats for <LiveStat>, e.g. "totals.users" or "by_setting.teleicu.patients". */
export type StatPath = string

export function pick(from: Stats, path: StatPath): number | undefined {
  let cur: unknown = from
  for (const part of path.split('.')) {
    if (cur == null || typeof cur !== 'object') return undefined
    cur = (cur as Record<string, unknown>)[part]
  }
  return typeof cur === 'number' ? cur : undefined
}
