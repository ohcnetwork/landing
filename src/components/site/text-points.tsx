import { cn } from '@/lib/utils'

/**
 * Short titled points under a hairline, two columns from `sm`: the
 * low-text replacement for a grid of icon cards.
 */
export function TextPoints({
  items,
  columns = 2,
  className,
}: {
  items: { title: React.ReactNode; text?: React.ReactNode }[]
  columns?: 2 | 3 | 4
  className?: string
}) {
  return (
    <dl
      className={cn(
        'grid gap-x-8 gap-y-6 sm:grid-cols-2',
        columns === 3 && 'lg:grid-cols-3',
        columns === 4 && 'lg:grid-cols-4',
        className,
      )}
    >
      {items.map((p, i) => (
        <div key={i} className="border-t border-border pt-4">
          <dt className="text-base/7 font-semibold text-foreground">
            {p.title}
          </dt>
          {p.text ? (
            <dd className="mt-1 text-sm/6 text-pretty text-muted-foreground">
              {p.text}
            </dd>
          ) : null}
        </div>
      ))}
    </dl>
  )
}
