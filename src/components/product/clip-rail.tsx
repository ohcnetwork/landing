import { DemoClip } from '@/components/site'
import { cn } from '@/lib/utils'

export interface RailClip {
  slug: string
  label: string
  title: string
  /** One short line. */
  text?: string
  base?: string
}

/**
 * Small product clips with a title and one line each: a swipeable rail on
 * phones, a grid from `md`. Replaces walls of feature cards.
 */
export function ClipRail({
  clips,
  columns = 3,
  className,
}: {
  clips: RailClip[]
  columns?: 2 | 3 | 4
  className?: string
}) {
  return (
    <ul
      className={cn(
        '-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:grid md:gap-x-6 md:gap-y-12 md:overflow-visible md:px-0 md:pb-0',
        columns === 2 && 'md:grid-cols-2',
        columns === 3 && 'md:grid-cols-2 lg:grid-cols-3',
        columns === 4 && 'md:grid-cols-2 lg:grid-cols-4',
        className,
      )}
    >
      {clips.map((c) => (
        <li
          key={c.slug + c.title}
          data-reveal=""
          className="w-[80%] shrink-0 snap-start md:w-auto"
        >
          <DemoClip
            slug={c.slug}
            label={c.label}
            base={c.base}
            className="ring-1 ring-border"
          />
          <h3 className="mt-4 text-base/7 font-semibold text-foreground">
            {c.title}
          </h3>
          {c.text ? (
            <p className="mt-1 text-sm/6 text-pretty text-muted-foreground">
              {c.text}
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  )
}
