import { cn } from '@/lib/utils'

export interface Detail {
  label: string
  value: React.ReactNode
}

/**
 * Label / value rows in a card, for identifiers and account details.
 * Values are monospaced and selectable so they copy cleanly.
 */
export function DetailList({
  items,
  mono = true,
  className,
}: {
  items: Detail[]
  mono?: boolean
  className?: string
}) {
  return (
    <dl
      className={cn(
        'divide-y divide-border overflow-hidden rounded-xl border border-border bg-card shadow-xs',
        className,
      )}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6 sm:px-6"
        >
          <dt className="text-sm/6 text-muted-foreground">{item.label}</dt>
          <dd
            className={cn(
              'text-sm/6 font-semibold break-words text-foreground',
              mono && 'font-mono',
            )}
          >
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
