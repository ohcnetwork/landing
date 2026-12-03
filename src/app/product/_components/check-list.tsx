import { Check } from 'lucide-react'

import { cn } from '@/lib/utils'

/** A list of short statements, each with a check mark. */
export function CheckList({
  items,
  columns = 1,
  className,
}: {
  items: string[]
  columns?: 1 | 2
  className?: string
}) {
  return (
    <ul
      className={cn(
        'grid gap-x-8 gap-y-3',
        columns === 2 && 'sm:grid-cols-2',
        className,
      )}
    >
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 text-sm/6 text-foreground sm:text-base/7"
        >
          <Check
            className="mt-1 size-4 shrink-0 text-primary sm:mt-1.5"
            strokeWidth={2.5}
            aria-hidden="true"
          />
          {item}
        </li>
      ))}
    </ul>
  )
}

/** A row of quiet labels (proof points, standards, deployment modes). */
export function ChipList({
  items,
  className,
  align = 'left',
}: {
  items: string[]
  className?: string
  align?: 'left' | 'center'
}) {
  return (
    <ul
      className={cn(
        'flex flex-wrap gap-2',
        align === 'center' && 'justify-center',
        className,
      )}
    >
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-border bg-card px-3 py-1 text-sm/6 font-medium text-foreground shadow-xs"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
