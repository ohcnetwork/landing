import { cn } from '@/lib/utils'

/**
 * A full-bleed photo with a short message over its left side, for one
 * strong moment between sections.
 */
export function PhotoBand({
  src,
  eyebrow,
  title,
  lead,
  children,
  titleId,
  id,
  position,
  className,
}: {
  src: string
  eyebrow?: React.ReactNode
  title: React.ReactNode
  lead?: React.ReactNode
  children?: React.ReactNode
  titleId: string
  id?: string
  /** Tailwind object-position, such as `object-[70%_30%]`. */
  position?: string
  className?: string
}) {
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cn(
        'dark tone-ink relative isolate overflow-hidden bg-background text-foreground',
        className,
      )}
    >
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        className={cn(
          'absolute inset-0 -z-10 h-full w-full object-cover',
          position,
        )}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-background/90 via-background/70 to-background/10"
      />
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="max-w-xl">
          {eyebrow ? (
            <p className="text-sm/6 font-semibold text-primary">{eyebrow}</p>
          ) : null}
          <h2
            id={titleId}
            className="mt-3 text-3xl/9 font-semibold tracking-tight text-balance sm:text-4xl/11"
          >
            {title}
          </h2>
          {lead ? (
            <p className="mt-4 text-lg/8 text-muted-foreground">{lead}</p>
          ) : null}
          {children}
        </div>
      </div>
    </section>
  )
}
