import type { LucideIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

export interface Row {
  title: React.ReactNode
  text?: React.ReactNode
  icon?: LucideIcon
}

/**
 * A card of hairline-separated rows: icon (or number), title and a line of
 * text. Title and text sit side by side on wider screens. For ordered
 * structures (governance layers, decision owners) where a grid of cards
 * would read as a feature list.
 */
export function RowList({
  rows,
  numbered = false,
  className,
}: {
  rows: Row[]
  numbered?: boolean
  className?: string
}) {
  const List = numbered ? 'ol' : 'ul'
  const hasMarker = numbered || rows.some((row) => row.icon)
  return (
    <List
      role="list"
      className={cn(
        'divide-y divide-border overflow-hidden rounded-xl border border-border bg-card shadow-xs',
        className,
      )}
    >
      {rows.map((row, index) => (
        <li
          key={index}
          className={cn(
            'grid gap-x-4 gap-y-1 p-5 sm:gap-x-6 sm:p-6',
            hasMarker
              ? 'grid-cols-[auto_minmax(0,1fr)] sm:grid-cols-[auto_minmax(0,2fr)_minmax(0,3fr)]'
              : 'grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]',
          )}
        >
          {hasMarker &&
            (row.icon ? (
              <div className="row-span-2 flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-800 ring-1 ring-primary-100 ring-inset in-data-[tone=primary-dark]:bg-primary-900 in-data-[tone=primary-dark]:text-primary-200 in-data-[tone=primary-dark]:ring-primary-800 sm:row-span-1">
                <row.icon
                  className="size-4.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </div>
            ) : (
              <span
                aria-hidden="true"
                className="row-span-2 w-6 font-mono text-sm/6 text-soft-foreground sm:row-span-1 sm:pt-1"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
            ))}
          <h3 className="self-center text-base/6 font-semibold text-foreground sm:self-start sm:pt-1.5">
            {row.title}
          </h3>
          {row.text && (
            <p className="text-sm/6 text-pretty text-muted-foreground sm:pt-1.5 sm:text-base/6">
              {row.text}
            </p>
          )}
        </li>
      ))}
    </List>
  )
}
