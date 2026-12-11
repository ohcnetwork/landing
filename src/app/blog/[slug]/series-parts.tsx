import { Link } from '@/components/link'
import type { BlogPost } from '@/lib/blog'
import {
  groupEntriesByMonth,
  issueLabel,
  type BlogSeries,
  type SeriesEntry,
} from '@/lib/blog-series'
import { cn } from '@/lib/utils'
import dayjs from 'dayjs'
import { ArrowLeft, ArrowRight, Check, CircleDot } from 'lucide-react'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'

const label =
  'text-xs/5 font-semibold tracking-wide text-muted-foreground uppercase'

/** The series' table of contents, grouped by month, current entry marked. */
export function SeriesContents({
  series,
  entries,
  currentSlug,
}: {
  series: BlogSeries
  entries: SeriesEntry[]
  currentSlug: string
}) {
  return (
    <nav aria-label={`${series.title} contents`}>
      <p className={label}>{series.title} contents</p>
      <div className="mt-4 space-y-6">
        {groupEntriesByMonth(entries).map(({ month, entries: items }) => (
          <div key={month}>
            <p className="font-mono text-xs/5 tracking-wide text-soft-foreground uppercase">
              {dayjs(`${month}-01`).format('MMMM YYYY')}
            </p>
            <ol role="list" className="mt-2 space-y-1">
              {items.map((entry) => {
                const current = entry.slug === currentSlug
                return (
                  <li key={entry.slug}>
                    <Link
                      href={`/blog/${entry.slug}`}
                      aria-current={current ? 'page' : undefined}
                      className={cn(
                        'grid grid-cols-[2rem_minmax(0,1fr)] gap-x-2 rounded-lg px-2 py-1.5 text-sm/5 transition-colors',
                        focusRing,
                        current
                          ? 'bg-primary-50 text-foreground'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                      )}
                    >
                      <span
                        className={cn(
                          'font-mono text-xs/5',
                          current ? 'text-primary' : 'text-soft-foreground',
                        )}
                      >
                        {String(entry.number).padStart(2, '0')}
                      </span>
                      <span>
                        <span className={cn(current && 'font-semibold')}>
                          {entry.title}
                        </span>
                        <time
                          dateTime={entry.publishedAt}
                          className="mt-0.5 block font-mono text-xs/5 text-soft-foreground"
                        >
                          {dayjs(entry.publishedAt).format('ddd D MMM')}
                        </time>
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ol>
          </div>
        ))}
      </div>
    </nav>
  )
}

/** "At a glance": the highlights, and the week's clinical term in FHIR. */
export function AtAGlance({
  highlights,
  cover,
}: Pick<BlogPost, 'highlights' | 'cover'>) {
  if (!highlights?.length && !cover) return null
  return (
    <section
      aria-labelledby="at-a-glance"
      className="rounded-2xl border border-primary-200 bg-primary-50/60 p-6 sm:p-8"
    >
      <h2
        id="at-a-glance"
        className="text-xs/5 font-semibold tracking-wide text-primary uppercase"
      >
        At a glance
      </h2>
      {highlights?.length ? (
        <ul role="list" className="mt-4 space-y-3">
          {highlights.map((item) => (
            <li
              key={item}
              className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-3 text-base/7 text-foreground"
            >
              <CircleDot
                className="mt-1.5 size-4 text-primary"
                aria-hidden="true"
              />
              {item}
            </li>
          ))}
        </ul>
      ) : null}
      {cover && (
        <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-primary-200 pt-5 text-sm/6 text-muted-foreground">
          <span className="font-semibold text-foreground">{cover.term}</span>
          <ArrowRight className="size-4 text-primary" aria-hidden="true" />
          <span>
            FHIR R5{' '}
            <code className="rounded-md bg-background px-2 py-0.5 font-mono text-[0.8125rem] text-primary ring-1 ring-primary-200">
              {cover.resource}
            </code>
          </span>
        </p>
      )}
    </section>
  )
}

/** What the meeting agreed, and what it left open. */
export function Outcomes({
  decisions,
  openQuestions,
}: Pick<BlogPost, 'decisions' | 'openQuestions'>) {
  if (!decisions?.length && !openQuestions?.length) return null
  return (
    <div className="mt-14 grid gap-4">
      {decisions?.length ? (
        <section
          aria-labelledby="what-we-agreed"
          className="rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8"
        >
          <h2
            id="what-we-agreed"
            className="text-xl/7 font-semibold text-foreground"
          >
            What we agreed
          </h2>
          <ul role="list" className="mt-5 space-y-3">
            {decisions.map((item) => (
              <li
                key={item}
                className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-3 text-base/7 text-foreground"
              >
                <span className="mt-0.5 flex size-6 items-center justify-center rounded-full bg-primary-100 text-primary">
                  <Check className="size-3.5" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {openQuestions?.length ? (
        <section
          aria-labelledby="still-open"
          className="rounded-2xl border border-dashed border-strong-border p-6 sm:p-8"
        >
          <h2
            id="still-open"
            className="text-xl/7 font-semibold text-foreground"
          >
            Still open
          </h2>
          <ul role="list" className="mt-5 space-y-3">
            {openQuestions.map((item) => (
              <li
                key={item}
                className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-3 text-base/7 text-muted-foreground"
              >
                <span
                  className="mt-2.5 ml-2 size-2 rounded-full ring-2 ring-strong-border"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  )
}

/** Previous and next entries in the series. */
export function SeriesPager({
  previous,
  next,
}: {
  previous?: SeriesEntry
  next?: SeriesEntry
}) {
  if (!previous && !next) return null
  const card = cn(
    'group rounded-xl border border-border bg-card p-5 shadow-xs transition-colors hover:border-primary-300',
    focusRing,
  )
  return (
    <nav
      aria-label="Previous and next meetings"
      className="mt-16 grid gap-4 border-t border-border pt-10 sm:grid-cols-2"
    >
      {previous && (
        <Link href={`/blog/${previous.slug}`} className={card}>
          <div className="flex items-center gap-1.5 text-sm/5 font-medium text-primary">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Previous · {issueLabel(previous.number)}
          </div>
          <div className="mt-2 text-base/6 font-semibold text-foreground">
            {previous.title}
          </div>
        </Link>
      )}
      {next && (
        <Link
          href={`/blog/${next.slug}`}
          className={cn(card, 'text-right sm:col-start-2')}
        >
          <div className="flex items-center justify-end gap-1.5 text-sm/5 font-medium text-primary">
            Next · {issueLabel(next.number)}
            <ArrowRight className="size-4" aria-hidden="true" />
          </div>
          <div className="mt-2 text-base/6 font-semibold text-foreground">
            {next.title}
          </div>
        </Link>
      )}
    </nav>
  )
}
