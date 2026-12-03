import { ArrowRight, ArrowUpRight, type LucideIcon } from 'lucide-react'

import { Link } from '@/components/link'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

/**
 * A whole-card link to a repository, guide or tool: a small kind label, a
 * title, one or two lines of text and an action. External links open in a
 * new tab.
 *
 *   <ResourceCard kind="Start here" title="Care plugin scaffold"
 *     href="https://github.com/…" action="Open the scaffold">…</ResourceCard>
 */
export function ResourceCard({
  kind,
  title,
  href,
  action,
  icon: Icon,
  meta,
  children,
  className,
  titleAs: TitleTag = 'h3',
}: {
  kind?: string
  title: string
  href: string
  action: string
  icon?: LucideIcon
  /** A monospace line under the text, e.g. a repository name. */
  meta?: string
  children?: React.ReactNode
  className?: string
  titleAs?: 'h3' | 'h4'
}) {
  const external = /^https?:\/\//.test(href)
  const Arrow = external ? ArrowUpRight : ArrowRight
  return (
    <div
      className={cn(
        'group/resource relative flex flex-col rounded-xl border border-border bg-card p-6 text-card-foreground shadow-xs transition-colors hover:border-primary-300 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-indigo-500',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-4">
        {kind ? (
          <Badge variant="primary" size="sm">
            {kind}
          </Badge>
        ) : (
          <span />
        )}
        {Icon && (
          <Icon
            className="size-5 text-muted-foreground"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        )}
      </div>
      <TitleTag className="mt-5 text-lg/7 font-semibold tracking-tight text-foreground">
        <Link
          href={href}
          {...(external
            ? { target: '_blank', rel: 'noopener noreferrer' }
            : {})}
          className="outline-none after:absolute after:inset-0 after:rounded-xl"
        >
          {title}
          {external && <span className="sr-only"> (opens in a new tab)</span>}
        </Link>
      </TitleTag>
      {children && (
        <div className="mt-2 text-sm/6 text-pretty text-muted-foreground sm:text-base/7">
          {children}
        </div>
      )}
      {meta && (
        <p className="mt-4 font-mono text-xs/5 break-all text-muted-foreground">
          {meta}
        </p>
      )}
      <div
        aria-hidden="true"
        className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-primary"
      >
        {action}
        <Arrow className="size-4 transition-transform group-hover/resource:translate-x-0.5" />
      </div>
    </div>
  )
}
