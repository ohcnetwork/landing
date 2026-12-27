'use client'

import { useId, useState } from 'react'

import { DemoClip } from '@/components/site'
import { cn } from '@/lib/utils'

export interface ClipTab {
  slug: string
  /** The tab's name, e.g. "Ward round". */
  name: string
  label: string
  /** One line under the clip. */
  text: string
  base?: string
}

/**
 * One app window, several product clips: pick a tab to switch what plays.
 * Used for "the same record, a different screen per department".
 */
export function ClipTabs({
  tabs,
  className,
}: {
  tabs: ClipTab[]
  className?: string
}) {
  const [active, setActive] = useState(0)
  const id = useId()
  const tab = tabs[active]

  function onKey(e: React.KeyboardEvent<HTMLButtonElement>, i: number) {
    let next = i
    if (e.key === 'ArrowRight') next = (i + 1) % tabs.length
    else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length
    else return
    e.preventDefault()
    setActive(next)
    document.getElementById(`${id}-tab-${next}`)?.focus()
  }

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label="Workspaces"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
      >
        {tabs.map((t, i) => (
          <button
            key={t.slug}
            id={`${id}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={cn(
              'shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-sm/6 font-medium ring-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500',
              i === active
                ? 'bg-primary text-primary-foreground ring-primary'
                : 'text-muted-foreground ring-border hover:text-foreground hover:ring-strong-border',
            )}
          >
            {t.name}
          </button>
        ))}
      </div>
      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        className="mx-auto mt-8 max-w-5xl"
      >
        <div className="overflow-hidden rounded-xl bg-card shadow-2xl ring-1 ring-border">
          <div
            aria-hidden="true"
            className="flex h-9 items-center gap-3 border-b border-border bg-muted/60 px-3"
          >
            <span className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-strong-border" />
              <span className="size-2.5 rounded-full bg-strong-border" />
              <span className="size-2.5 rounded-full bg-strong-border" />
            </span>
            <span className="truncate text-xs font-medium text-muted-foreground">
              CARE · {tab.name}
            </span>
          </div>
          <DemoClip
            key={tab.slug}
            slug={tab.slug}
            label={tab.label}
            base={tab.base}
            className="rounded-none"
          />
        </div>
        <p
          aria-live="polite"
          className="mx-auto mt-5 max-w-2xl text-center text-base/7 text-pretty text-muted-foreground"
        >
          {tab.text}
        </p>
      </div>
    </div>
  )
}
