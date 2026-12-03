import { cn } from '@/lib/utils'

export interface Step {
  title: string
  children: React.ReactNode
}

/**
 * A numbered, ordered list of steps. One column on phones, `columns` on
 * desktop, each step a card with its number in a ring.
 */
export function Steps({
  steps,
  columns = 4,
  className,
}: {
  steps: Step[]
  columns?: 2 | 3 | 4
  className?: string
}) {
  return (
    <ol
      className={cn(
        'grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6',
        columns === 3 && 'lg:grid-cols-3',
        columns === 4 && 'lg:grid-cols-4',
        className,
      )}
    >
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-xs"
        >
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-full bg-primary-50 text-sm font-semibold text-primary-800 tabular-nums ring-1 ring-primary-200 ring-inset in-data-[tone=primary-dark]:bg-primary-900 in-data-[tone=primary-dark]:text-primary-200 in-data-[tone=primary-dark]:ring-primary-700"
          >
            {index + 1}
          </span>
          <h3 className="mt-5 text-base/7 font-semibold tracking-tight text-foreground sm:text-lg/7">
            <span className="sr-only">Step {index + 1}: </span>
            {step.title}
          </h3>
          <div className="mt-2 space-y-3 text-sm/6 text-pretty text-muted-foreground sm:text-base/7">
            {step.children}
          </div>
        </li>
      ))}
    </ol>
  )
}
