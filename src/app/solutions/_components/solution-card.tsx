import { ArrowRight } from 'lucide-react'

import { Link } from '@/components/link'
import { cn } from '@/lib/utils'
import type { Solution } from './catalog'

/**
 * A rich solution card: clip poster, icon, name, one-line value, capability
 * tags and a link. The whole card is clickable through the title link.
 */
export function SolutionCard({
  solution,
  titleAs: TitleTag = 'h3',
  className,
}: {
  solution: Solution
  titleAs?: 'h2' | 'h3'
  className?: string
}) {
  const Icon = solution.icon
  return (
    <article
      className={cn(
        'group/solution relative flex flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xs transition-colors hover:border-primary-300 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-indigo-500',
        className,
      )}
    >
      <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-muted">
        <img
          src={
            solution.poster.startsWith('/')
              ? solution.poster
              : `/releases/care-matcha/${solution.poster}.jpg`
          }
          alt={solution.posterAlt}
          width={1280}
          height={720}
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-top transition-transform duration-300 group-hover/solution:scale-[1.02]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary-50 text-primary-800 ring-1 ring-primary-100 ring-inset">
            <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
          </div>
          {solution.status && (
            <span className="rounded-full bg-muted px-3 py-1 text-xs/5 font-medium text-muted-foreground">
              {solution.status}
            </span>
          )}
        </div>
        <TitleTag className="mt-5 text-lg/7 font-semibold tracking-tight text-foreground">
          <Link
            href={`/solutions/${solution.slug}`}
            className="outline-none after:absolute after:inset-0 after:rounded-xl"
          >
            {solution.name}
          </Link>
        </TitleTag>
        <p className="mt-2 text-sm/6 text-pretty text-muted-foreground sm:text-base/7">
          {solution.value}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Highlights">
          {solution.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-border bg-background px-2 py-1 text-xs/5 font-medium text-foreground"
            >
              {tag}
            </li>
          ))}
        </ul>
        <div
          aria-hidden="true"
          className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-primary"
        >
          Explore {solution.name}
          <ArrowRight className="size-4 transition-transform group-hover/solution:translate-x-0.5" />
        </div>
      </div>
    </article>
  )
}
