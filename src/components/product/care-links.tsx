import { Link } from '@/components/link'
import { cn } from '@/lib/utils'

const pages = [
  { href: '/product/care-core', label: 'CARE Core' },
  { href: '/product/care-ai', label: 'CARE AI' },
  { href: '/product/apps-integrations', label: 'Apps & Integrations' },
  { href: '/apps', label: 'App Store' },
  { href: '/product/standards-architecture', label: 'Standards' },
  { href: '/releases', label: 'Releases' },
]

/** Pills that tie the CARE product pages together, shown in each hero. */
export function CareLinks({
  current,
  className,
}: {
  current: string
  className?: string
}) {
  return (
    <nav aria-label="CARE" className={cn('mt-10', className)}>
      <ul className="flex flex-wrap gap-2">
        {pages.map((p) => {
          const active = p.href === current
          return (
            <li key={p.href}>
              <Link
                href={p.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'inline-flex rounded-full px-3.5 py-1 text-sm/6 font-medium ring-1 backdrop-blur transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500',
                  active
                    ? 'bg-primary text-primary-foreground ring-primary'
                    : 'bg-background/40 text-foreground ring-strong-border hover:bg-background/70',
                )}
              >
                {p.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
