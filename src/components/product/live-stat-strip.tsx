import { Link } from '@/components/link'
import { LiveStat, LiveStatsDate } from '@/components/site'
import type { StatFormat, StatPath } from '@/lib/stats'

export interface StripStat {
  path: StatPath
  format?: StatFormat
  label: string
}

/**
 * The home page's "CARE today" numbers as a compact strip, live from
 * metrics.ohc.network. Put it straight under a hero.
 */
export function LiveStatStrip({ stats }: { stats: StripStat[] }) {
  return (
    <div>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col bg-background p-5 sm:p-7">
            <dt className="text-sm/6 font-medium text-muted-foreground">
              {s.label}
            </dt>
            <dd className="order-first mb-2 text-3xl/none font-bold tracking-[-0.04em] text-foreground tabular-nums sm:text-5xl/none">
              <LiveStat
                path={s.path}
                format={s.format ?? 'compact'}
                unitClassName="text-primary"
              />
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-xs/5 text-muted-foreground sm:text-sm/6">
        Live from{' '}
        <a
          href="https://metrics.ohc.network"
          className="font-medium text-foreground underline decoration-border underline-offset-4 hover:text-primary"
        >
          metrics.ohc.network
        </a>
        , <LiveStatsDate />.{' '}
        <Link
          href="/impact"
          className="font-medium text-foreground underline decoration-border underline-offset-4 hover:text-primary"
        >
          Where CARE runs
        </Link>
      </p>
    </div>
  )
}
