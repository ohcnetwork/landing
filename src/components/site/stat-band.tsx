import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

export interface Stat {
  /** The big number, pre-formatted ("2,100+", "48M", "99.9%") or a <LiveStat>. */
  value: ReactNode
  label: string
  /** Optional one-line source or context under the label. */
  detail?: string
}

/**
 * A row of big numbers separated by hairlines. Place inside a <Section>
 * (any tone); 2 columns on phones, up to 4 on desktop.
 *
 *   <StatBand stats={[{ value: '2,100+', label: 'Facilities on CARE' }]} />
 */
export function StatBand({
  stats,
  className,
}: {
  stats: Stat[]
  className?: string
}) {
  const columns =
    stats.length >= 4
      ? 'lg:grid-cols-4'
      : stats.length === 3
        ? 'lg:grid-cols-3'
        : 'lg:grid-cols-2'
  return (
    <dl
      className={cn(
        'grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-border ring-1 ring-border min-[420px]:grid-cols-2 min-[420px]:max-lg:[&>*:last-child:nth-child(odd)]:col-span-2',
        columns,
        className,
      )}
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          data-reveal=""
          className="flex flex-col-reverse justify-end gap-2 bg-background p-6 sm:p-8"
        >
          <dt className="text-sm/6 font-medium text-muted-foreground sm:text-base/7">
            {stat.label}
            {stat.detail && (
              <span className="mt-1 block text-xs/5 font-normal text-soft-foreground sm:text-sm/6">
                {stat.detail}
              </span>
            )}
          </dt>
          <dd className="text-gradient text-5xl font-bold tracking-[-0.045em] tabular-nums sm:text-6xl">
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
