import { ArrowRight, ArrowUpRight } from 'lucide-react'

import { Link } from '@/components/link'
import { cn } from '@/lib/utils'

/**
 * An inline text link in the brand colour. External links (http) open in a
 * new tab and get an up-right arrow; internal links get a right arrow.
 *
 *   <TextLink href="https://github.com/ohcnetwork/care">Backend README</TextLink>
 */
export function TextLink({
  href,
  children,
  className,
  arrow = true,
}: {
  href: string
  children: React.ReactNode
  className?: string
  arrow?: boolean
}) {
  const external = /^https?:\/\//.test(href)
  const Icon = external ? ArrowUpRight : ArrowRight
  return (
    <Link
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'group/text-link inline-flex items-center gap-1 rounded-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500',
        className,
      )}
    >
      {children}
      {arrow && (
        <Icon
          className="size-4 shrink-0 transition-transform group-hover/text-link:translate-x-0.5"
          aria-hidden="true"
        />
      )}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </Link>
  )
}
