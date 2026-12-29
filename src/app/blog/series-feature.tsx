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
 * left, the latest covers fanned out on a coloured panel on the right.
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
          is shaped and reports from the field.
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

/** The panel behind each series' covers. Any other series gets light grey. */
const panels: Record<string, 'emerald' | 'indigo' | 'photo'> = {
  'clinical-meet': 'emerald',
  'community-call': 'indigo',
  'from-the-field': 'photo',
}

/** The indigo of the Community Call covers, built like `Backdrop`. */
function IndigoBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(155deg,var(--color-neutral-950)_0%,var(--color-indigo-950)_55%,var(--color-indigo-900)_100%)]" />
      <div className="absolute top-1/2 left-1/2 h-[44rem] w-[80rem] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-indigo-500)_35%,transparent),transparent)]" />
    </div>
  )
}

/** The newest cover, blurred, so the panel takes on the colours of its photo. */
function PhotoBackdrop({ src }: { src: string }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <img
        alt=""
        src={src}
        className="size-full scale-125 object-cover blur-[28px] brightness-85 saturate-130"
      />
    </div>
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
  const panel = panels[series.slug]
  // Photos keep their full brightness; drawn covers recede behind the first.
  const dimmed = panel === 'emerald' || panel === 'indigo'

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
            Browse all {series.entries.length} {seriesWords(series).noun.many}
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

      <div
        className={cn(
          'relative isolate flex items-center justify-center overflow-hidden px-12 py-14 sm:px-20 sm:py-20',
          panel
            ? 'dark tone-ink bg-background'
            : 'border-t border-border bg-muted lg:border-t-0 lg:border-l',
        )}
      >
        {panel === 'emerald' && <Backdrop glow="center" watermark={false} />}
        {panel === 'indigo' && <IndigoBackdrop />}
        {panel === 'photo' && latest.mainImage && (
          <PhotoBackdrop src={latest.mainImage.src} />
        )}
        <div className="relative aspect-16/10 w-full max-w-lg">
          {stack.map((entry, index) =>
            entry.mainImage ? (
              <img
                key={entry.slug}
                alt=""
                src={entry.mainImage.src}
                className={cn(
                  'absolute inset-0 size-full rounded-xl object-cover ring-1 transition-transform duration-300',
                  panel
                    ? 'shadow-xl shadow-black/50 ring-white/15'
                    : 'shadow-lg shadow-black/10 ring-black/10',
                  index === 0 && 'z-20 shadow-2xl group-hover:-translate-y-1',
                  index === 0 &&
                    (panel ? 'shadow-black/70' : 'shadow-black/25'),
                  dimmed && index === 1 && 'brightness-90',
                  dimmed && index === 2 && 'brightness-75',
                  index === 1 &&
                    'z-10 translate-x-[12%] -translate-y-[7%] scale-[0.9] rotate-[5deg] group-hover:translate-x-[14%] group-hover:rotate-[6deg]',
                  index === 2 &&
                    '-translate-x-[12%] -translate-y-[10%] scale-[0.84] -rotate-[5deg] group-hover:-translate-x-[14%] group-hover:-rotate-[6deg]',
                )}
              />
            ) : null,
          )}
        </div>
      </div>
    </Link>
  )
}
