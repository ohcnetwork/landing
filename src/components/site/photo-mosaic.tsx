import { Link } from '@/components/link'
import { cn } from '@/lib/utils'

export interface MosaicTile {
  src: string
  alt: string
  /** The caption over the bottom of the photo. */
  caption: string
  /** A smaller line under the caption, such as a place and date. */
  meta?: string
  href?: string
  /** Tailwind object-position, such as `object-[50%_20%]`. */
  position?: string
  /** Spans two columns. */
  wide?: boolean
}

/**
 * A bento grid of photos with captions over them, as in the home page's
 * "Built with the people who use it". The first tile is large; mark others
 * `wide` to fill a row. Two columns on phones, four from `sm`.
 */
export function PhotoMosaic({
  tiles,
  className,
}: {
  tiles: MosaicTile[]
  className?: string
}) {
  return (
    <ul
      data-reveal-children=""
      className={cn(
        'grid auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:grid-cols-4 sm:gap-4 lg:auto-rows-[13rem]',
        className,
      )}
    >
      {tiles.map((t, i) => {
        const body = (
          <>
            <img
              src={t.src}
              alt={t.alt}
              loading="lazy"
              decoding="async"
              className={cn(
                'block h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]',
                t.position,
              )}
            />
            <span className="dark tone-ink absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/85 to-transparent px-3 pt-12 pb-3 text-foreground sm:px-4 sm:pb-4">
              <span className="block text-sm/5 font-semibold sm:text-base/6">
                {t.caption}
              </span>
              {t.meta ? (
                <span className="mt-0.5 block text-xs/5 text-muted-foreground">
                  {t.meta}
                </span>
              ) : null}
            </span>
          </>
        )
        return (
          <li
            key={t.src + t.caption}
            className={cn(
              'group relative overflow-hidden rounded-2xl bg-muted',
              i === 0 && 'col-span-2 row-span-2',
              t.wide && 'col-span-2',
            )}
          >
            {t.href ? (
              <Link
                href={t.href}
                className="absolute inset-0 block focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-indigo-500"
              >
                {body}
              </Link>
            ) : (
              body
            )}
          </li>
        )
      })}
    </ul>
  )
}
