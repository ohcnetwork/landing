import { ArrowRight, type LucideIcon } from 'lucide-react'

import { Link } from '@/components/link'
import { cn } from '@/lib/utils'

const columnClass = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
} as const

/**
 * A responsive grid of FeatureCards: one column on phones, two on tablets,
 * `columns` on desktop.
 *
 *   <FeatureGrid columns={3}>
 *     <FeatureCard icon={Hospital} title="…">…</FeatureCard>
 *   </FeatureGrid>
 */
export function FeatureGrid({
  columns = 3,
  className,
  children,
}: {
  columns?: 2 | 3 | 4
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      data-reveal-children=""
      className={cn(
        'grid grid-cols-1 gap-4 sm:gap-6',
        columnClass[columns],
        className,
      )}
    >
      {children}
    </div>
  )
}

/**
 * Icon, title, short text and an optional link. With `href` the whole card is
 * clickable (the title is the link, stretched over the card), and keeps one
 * focus ring.
 *
 *   <FeatureCard icon={Siren} title="Emergency" href="/solutions/…" linkLabel="Explore">
 *     Triage to handover on one screen.
 *   </FeatureCard>
 */
export function FeatureCard({
  icon: Icon,
  title,
  children,
  href,
  linkLabel = 'Learn more',
  className,
  titleAs: TitleTag = 'h3',
}: {
  icon?: LucideIcon
  title: React.ReactNode
  children?: React.ReactNode
  href?: string
  linkLabel?: string
  className?: string
  titleAs?: 'h2' | 'h3' | 'h4'
}) {
  return (
    <div
      className={cn(
        'group/feature relative flex flex-col overflow-hidden rounded-xl border border-border bg-card p-6 text-card-foreground shadow-xs transition duration-300 dark:shadow-none',
        'before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-linear-to-r before:from-transparent before:via-primary-400/50 before:to-transparent before:opacity-0 before:transition-opacity hover:before:opacity-100',
        href &&
          'hover:-translate-y-1 hover:border-primary-300 hover:shadow-xl hover:shadow-primary-950/8 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-indigo-500 dark:hover:border-primary-400/40 dark:hover:shadow-primary-500/10',
        className,
      )}
    >
      {Icon && (
        <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-linear-to-br from-primary-50 to-primary-100 text-primary-800 ring-1 ring-primary-200/60 ring-inset in-data-[tone=primary-dark]:from-primary-900 in-data-[tone=primary-dark]:to-primary-800 in-data-[tone=primary-dark]:text-primary-200 in-data-[tone=primary-dark]:ring-primary-700 dark:from-primary-400/20 dark:to-primary-500/5 dark:text-primary-300 dark:ring-primary-400/25">
          <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
        </div>
      )}
      <TitleTag className="text-base/7 font-semibold tracking-tight text-foreground sm:text-lg/7">
        {href ? (
          <Link
            href={href}
            className="outline-none after:absolute after:inset-0 after:rounded-xl"
          >
            {title}
          </Link>
        ) : (
          title
        )}
      </TitleTag>
      {children && (
        <div className="mt-2 text-sm/6 text-pretty text-muted-foreground sm:text-base/7">
          {children}
        </div>
      )}
      {href && (
        <div
          aria-hidden="true"
          className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-primary"
        >
          {linkLabel}
          <ArrowRight className="size-4 transition-transform group-hover/feature:translate-x-0.5" />
        </div>
      )}
    </div>
  )
}
