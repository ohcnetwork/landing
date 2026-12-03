import { cn } from '@/lib/utils'

/**
 * A quiet "device" frame for product media: a card-coloured bezel with a
 * hairline ring. Put a <DemoClip>, screenshot or <img> inside.
 *
 *   <MediaFrame><DemoClip slug="bed-board" label="…" /></MediaFrame>
 */
export function MediaFrame({
  className,
  elevated = false,
  children,
}: {
  className?: string
  /** A deeper shadow, for the one hero image on a page. */
  elevated?: boolean
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        'rounded-2xl bg-card p-1.5 ring-1 ring-border sm:p-2',
        elevated
          ? 'shadow-2xl shadow-primary-950/10 dark:shadow-[0_40px_140px_-24px_color-mix(in_oklab,var(--color-primary-500)_40%,transparent)] dark:ring-white/10'
          : 'shadow-xs',
        className,
      )}
    >
      {children}
    </div>
  )
}
