import { Link } from '@/components/link'
import { Backdrop, Container } from '@/components/site'
import {
  issueLabel,
  seriesWords,
  type BlogSeries,
  type SeriesEntry,
} from '@/lib/blog-series'
import { cn } from '@/lib/utils'
import dayjs from 'dayjs'
import { ArrowRight } from 'lucide-react'

/**
 * The blog index's "Series" band: one wide card per series, story on the
 * left, the latest covers fanned out on a keynote-dark panel on the right.
 */
export function SeriesFeature({
  series,
}: {
  series: Array<BlogSeries & { entries: SeriesEntry[] }>
}) {
  if (series.length === 0) return null

  return (
    <section aria-labelledby="series" className="bg-background py-12 sm:py-16">
      <Container>
        <h2
          id="series"
          className="text-2xl/8 font-semibold tracking-tight text-foreground"
        >
          Series
        </h2>
        <p className="mt-2 max-w-2xl text-sm/6 text-muted-foreground sm:text-base/7">
          Writing that recurs, numbered and kept in order: the calls where CARE
          is shaped, its monthly updates and reports from the field.
        </p>
        <ul role="list" className="mt-8 grid gap-6">
          {series.map((item) => (
            <li key={item.slug}>
              <SeriesCard series={item} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function SeriesCard({
  series,
}: {
  series: BlogSeries & { entries: SeriesEntry[] }
}) {
  const latest = series.entries.at(-1)!
  // Newest on top: the two before it fan out behind.
  const stack = series.entries.slice(-3).reverse()

  return (
    <Link
      href={`/blog/series/${series.slug}`}
      className="group grid overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-colors hover:border-primary-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
    >
      <div className="flex flex-col p-6 sm:p-10">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs/5 font-semibold tracking-wide uppercase">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-primary ring-1 ring-primary-200">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-primary-500"
            />
            {series.title}
          </span>
          <span className="text-muted-foreground">{series.kind}</span>
        </p>
        <h3 className="mt-5 text-2xl/8 font-semibold tracking-tight text-balance text-foreground sm:text-3xl/10">
          {series.tagline}
        </h3>
        <p className="mt-3 max-w-xl text-base/7 text-muted-foreground">
          {series.description}
        </p>

        <div className="mt-8 border-t border-border pt-6">
          <p className="font-mono text-xs/5 tracking-wide text-soft-foreground uppercase">
            Latest · {issueLabel(latest.number)} ·{' '}
            {dayjs(latest.publishedAt).format('D MMM YYYY')}
          </p>
          <p className="mt-2 line-clamp-3 text-lg/7 font-semibold text-foreground sm:line-clamp-2">
            {latest.title}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 lg:mt-auto lg:pt-8">
          <span className="inline-flex items-center gap-1.5 text-sm/6 font-semibold text-primary">
            Browse all {series.entries.length}{' '}
            {seriesWords(series).noun.many}
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
          {series.schedule && (
            <span className="font-mono text-xs/5 tracking-wide text-muted-foreground uppercase">
              {series.schedule}
            </span>
          )}
        </div>
      </div>

      <div className="dark tone-ink relative isolate flex items-center justify-center overflow-hidden bg-background px-12 py-14 sm:px-20 sm:py-20">
        <Backdrop glow="center" watermark={false} />
        <div className="relative aspect-16/10 w-full max-w-lg">
          {stack.map((entry, index) =>
            entry.mainImage ? (
              <img
                key={entry.slug}
                alt=""
                src={entry.mainImage.src}
                className={cn(
                  'absolute inset-0 w-full rounded-xl object-cover shadow-xl ring-1 shadow-black/50 ring-white/15 transition-transform duration-300',
                  index === 0 &&
                    'z-20 shadow-2xl shadow-black/70 group-hover:-translate-y-1',
                  index === 1 &&
                    'z-10 translate-x-[12%] -translate-y-[7%] scale-[0.9] rotate-[5deg] brightness-90 group-hover:translate-x-[14%] group-hover:rotate-[6deg]',
                  index === 2 &&
                    '-translate-x-[12%] -translate-y-[10%] scale-[0.84] -rotate-[5deg] brightness-75 group-hover:-translate-x-[14%] group-hover:-rotate-[6deg]',
                )}
              />
            ) : null,
          )}
        </div>
      </div>
    </Link>
  )
}
