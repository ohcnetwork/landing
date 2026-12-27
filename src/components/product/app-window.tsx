import { DemoClip } from '@/components/site'
import { cn } from '@/lib/utils'

/** A CARE demo clip in a browser-style window, with a title in the bar. */
export function AppWindow({
  slug,
  label,
  title,
  base,
  priority = false,
  className,
}: {
  slug: string
  label: string
  /** Shown in the title bar, e.g. "Filly, the AI scribe". */
  title: string
  base?: string
  priority?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl bg-card shadow-2xl ring-1 ring-border',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="flex h-9 items-center gap-3 border-b border-border bg-muted/60 px-3 sm:h-10"
      >
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="mx-auto min-w-0 truncate rounded-md bg-background px-3 py-0.5 text-xs/5 text-muted-foreground ring-1 ring-border">
          care.ohc.network ·{' '}
          <span className="font-medium text-foreground">{title}</span>
        </span>
        <span className="w-12" />
      </div>
      <DemoClip
        slug={slug}
        label={label}
        base={base}
        priority={priority}
        className="rounded-none"
      />
    </div>
  )
}
