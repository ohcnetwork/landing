import { ArrowRight } from 'lucide-react'

import { Link } from '@/components/link'
import { cn } from '@/lib/utils'

export interface PhotoCard {
  src: string
  alt: string
  title: string
  text?: string
  href?: string
  /** Tailwind object-position, such as `object-[50%_20%]`. */
  position?: string
}

/**
 * A row of photo cards with a title and one line under each, the photo-first
 * replacement for an icon FeatureGrid. Cards with `href` link whole.
 */
export function PhotoCards({
  cards,
  columns = 4,
  className,
}: {
  cards: PhotoCard[]
  columns?: 2 | 3 | 4 | 5
  className?: string
}) {
  return (
    <ul
      data-reveal-children=""
      className={cn(
        'grid gap-x-4 gap-y-10 sm:grid-cols-2 sm:gap-x-6',
        columns === 3 && 'lg:grid-cols-3',
        columns === 4 && 'lg:grid-cols-4',
        columns === 5 && 'lg:grid-cols-5',
        className,
      )}
    >
      {cards.map((c) => {
        const body = (
          <>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted ring-1 ring-border">
              <img
                src={c.src}
                alt={c.alt}
                loading="lazy"
                decoding="async"
                className={cn(
                  'block h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]',
                  c.position,
                )}
              />
            </div>
            <p
              className={cn(
                'mt-4 flex items-center gap-1 text-base/6 font-semibold text-foreground',
                c.href && 'group-hover:text-primary',
              )}
            >
              {c.title}
              {c.href ? (
                <ArrowRight
                  className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              ) : null}
            </p>
            {c.text ? (
              <p className="mt-1 text-sm/6 text-pretty text-muted-foreground">
                {c.text}
              </p>
            ) : null}
          </>
        )
        return (
          <li key={c.title}>
            {c.href ? (
              <Link
                href={c.href}
                className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500"
              >
                {body}
              </Link>
            ) : (
              <div className="group">{body}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
