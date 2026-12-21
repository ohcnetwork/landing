'use client'

import { useEffect, useState } from 'react'

import {
  STATS_URL,
  fmtStatsDate,
  formatStat,
  isStats,
  pick,
  stats as saved,
  type StatFormat,
  type StatPath,
  type Stats,
} from '@/lib/stats'

/**
 * One request per page view for the live numbers; every <LiveStat> shares it.
 * Resolves to null on any failure, so the build-time numbers simply stay.
 */
let live: Promise<Stats | null> | undefined

function loadLive() {
  live ??= fetch(STATS_URL, { cache: 'no-cache' })
    .then((r) => (r.ok ? r.json() : null))
    .then((json) =>
      // Never go backwards: only take numbers at least as new as the build's.
      isStats(json) && (json.as_of ?? '') >= (saved.as_of ?? '') ? json : null,
    )
    .catch(() => null)
  return live
}

/** Tonight's stats.json once it loads; the build-time copy until then. */
export function useLiveStats() {
  const [stats, setStats] = useState<Stats>(saved)
  useEffect(() => {
    let alive = true
    loadLive().then((s) => {
      if (alive && s) setStats(s)
    })
    return () => {
      alive = false
    }
  }, [])
  return stats
}

/**
 * A number from metrics.ohc.network. Renders the build-time value (so the
 * static HTML is complete), then swaps in tonight's number if it changed.
 *
 *   <LiveStat path="totals.users" />                      20,833
 *   <LiveStat path="totals.encounters" format="compact" /> 4.9M
 *   <LiveStat path="totals.encounters" format="compact" unitClassName="text-primary" />
 *     4.9<span class="text-primary">M</span>
 */
export function LiveStat({
  path,
  format = 'int',
  unitClassName,
}: {
  path: StatPath
  format?: StatFormat
  /** Wraps a trailing unit (M, K, +) in a span with this class. */
  unitClassName?: string
}) {
  const stats = useLiveStats()
  const value = pick(stats, path) ?? pick(saved, path)
  if (value == null) return null
  const text = formatStat(value, format)
  if (!unitClassName) return <>{text}</>
  const m = /^(.*?)([MK]\+?|\+)$/.exec(text)
  if (!m) return <>{text}</>
  return (
    <>
      {m[1]}
      <span className={unitClassName}>{m[2]}</span>
    </>
  )
}

/** The day the numbers describe, e.g. "20 December 2026". */
export function LiveStatsDate() {
  const stats = useLiveStats()
  return <>{fmtStatsDate(stats.as_of)}</>
}
