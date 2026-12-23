import { Link } from '@/components/link'
import { ButtonLink, Container, CtaBand, PageHero } from '@/components/site'
import { SectionTitle } from '@/components/ui/typography'
import {
  blogSeries,
  getSeries,
  getSeriesEntries,
  groupEntriesByMonth,
  issueLabel,
} from '@/lib/blog-series'
import { demoTally } from '@/lib/demos'
import dayjs from 'dayjs'
import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'

export function generateStaticParams() {
  return blogSeries.map((series) => ({ series: series.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ series: string }>
}): Promise<Metadata> {
  const series = getSeries((await params).series)
  if (!series) return {}
  const latest = getSeriesEntries(series.slug).at(-1)

  return {
    title: `${series.title}: ${series.kind}`,
    description: series.description,
    alternates: { canonical: `/blog/series/${series.slug}` },
    openGraph: {
      type: 'website',
      url: `/blog/series/${series.slug}`,
      title: `${series.title}: ${series.tagline}`,
      description: series.description,
      siteName: 'Open Healthcare Network',
      images: latest
        ? [{ url: `/blog/og/${latest.slug}.png`, width: 1200, height: 630 }]
        : undefined,
    },
  }
}

export default async function SeriesPage({
  params,
}: {
  params: Promise<{ series: string }>
}) {
  const series = getSeries((await params).series)
  if (!series) notFound()

  const entries = getSeriesEntries(series.slug)
  const latest = entries.at(-1)
  const months = groupEntriesByMonth(entries)
  const terms = [...entries]
    .reverse()
    .filter((entry) => entry.cover)
    .filter(
      (entry, index, list) =>
        list.findIndex((other) => other.cover!.term === entry.cover!.term) ===
        index,
    )

  return (
    <main>
      <PageHero
        size="page"
        align="left"
        eyebrow={`${series.title} · ${series.kind}`}
        title={series.tagline}
        lead={series.description}
        actions={
          <>
            <ButtonLink href={series.cta.primary.href} size="lg">
              {series.cta.primary.label}
            </ButtonLink>
            {latest && (
              <ButtonLink
                href={`/blog/${latest.slug}`}
                size="lg"
                variant="outline"
              >
                Read the latest notes
              </ButtonLink>
            )}
          </>
        }
      >
        <dl className="flex flex-wrap gap-x-10 gap-y-4 font-mono text-sm/6">
          {series.schedule && (
            <div>
              <dt className="text-soft-foreground uppercase">Meets</dt>
              <dd className="text-foreground">{series.schedule}</dd>
            </div>
          )}
          <div>
            <dt className="text-soft-foreground uppercase">Notes so far</dt>
            <dd className="text-foreground">{entries.length}</dd>
          </div>
          {series.quote && (
            <div className="max-w-sm">
              <dt className="sr-only">Why it matters</dt>
              <dd className="font-sans text-base/6 text-muted-foreground italic">
                “{series.quote}”
              </dd>
            </div>
          )}
        </dl>
      </PageHero>

      {latest && (
        <section
          aria-labelledby="latest"
          className="bg-background pt-16 sm:pt-20"
        >
          <Container>
            <article className="grid gap-8 rounded-3xl border border-border bg-card p-4 shadow-xs sm:p-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-12">
              {latest.mainImage && (
                <Link
                  href={`/blog/${latest.slug}`}
                  className={`rounded-2xl ${focusRing}`}
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <img
                    alt=""
                    src={latest.mainImage.src}
                    className="aspect-16/10 w-full rounded-2xl object-cover ring-1 ring-border"
                  />
                </Link>
              )}
              <div className="px-2 pb-4 lg:px-0 lg:pb-0">
                <p className="flex flex-wrap items-center gap-x-3 text-xs/5 font-semibold tracking-wide uppercase">
                  <span id="latest" className="text-primary">
                    Latest {series.kind.toLowerCase()}
                  </span>
                  <span className="font-mono text-foreground">
                    {issueLabel(latest.number)}
                  </span>
                </p>
                <h2 className="mt-3 text-3xl/9 font-semibold tracking-tight text-balance text-foreground sm:text-4xl/11">
                  <Link
                    href={`/blog/${latest.slug}`}
                    className={`hover:text-primary ${focusRing}`}
                  >
                    {latest.title}
                  </Link>
                </h2>
                <p className="mt-4 text-lg/8 text-muted-foreground">
                  {latest.excerpt}
                </p>
                {latest.highlights?.length ? (
                  <ul
                    role="list"
                    className="mt-5 space-y-2 border-l-2 border-primary-200 pl-4"
                  >
                    {latest.highlights.slice(0, 2).map((item) => (
                      <li key={item} className="text-base/7 text-foreground">
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <p className="mt-6 font-mono text-sm/6 text-muted-foreground">
                  {dayjs(latest.publishedAt).format('D MMMM YYYY')} ·{' '}
                  {latest.readingTime} min read
                </p>
                <Link
                  href={`/blog/${latest.slug}`}
                  className={`mt-6 inline-flex items-center gap-1.5 text-base/6 font-semibold text-primary hover:underline ${focusRing}`}
                >
                  Read the notes
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Container>
        </section>
      )}

      <section
        aria-labelledby="all-notes"
        className="bg-background pt-20 sm:pt-28"
      >
        <Container>
          <SectionTitle id="all-notes">Every meeting</SectionTitle>
          <div className="mt-10 space-y-14">
            {months.map(({ month, entries: items }) => (
              <div key={month}>
                <h3 className="border-b border-border pb-3 font-mono text-sm/6 tracking-wide text-soft-foreground uppercase">
                  {dayjs(`${month}-01`).format('MMMM YYYY')}
                </h3>
                <ol role="list" className="divide-y divide-border">
                  {items.map((entry) => (
                    <li key={entry.slug}>
                      <Link
                        href={`/blog/${entry.slug}`}
                        className={`group grid gap-5 py-7 sm:grid-cols-[minmax(0,1fr)_14rem] sm:gap-10 ${focusRing}`}
                      >
                        <div>
                          <p className="font-mono text-xs/5 tracking-wide text-primary uppercase">
                            {issueLabel(entry.number)} ·{' '}
                            {dayjs(entry.publishedAt).format('D MMM YYYY')}
                          </p>
                          <h4 className="mt-2 text-xl/7 font-semibold text-balance text-foreground group-hover:text-primary sm:text-2xl/8">
                            {entry.title}
                          </h4>
                          <p className="mt-3 line-clamp-3 text-base/7 text-muted-foreground">
                            {entry.excerpt}
                          </p>
                          {entry.cover && (
                            <p className="mt-4 inline-flex flex-wrap items-center gap-2 text-sm/6 text-muted-foreground">
                              <span className="font-medium text-foreground">
                                {entry.cover.term}
                              </span>
                              <ArrowRight
                                className="size-3.5 text-primary"
                                aria-hidden="true"
                              />
                              <code className="rounded-md bg-muted px-2 py-0.5 font-mono text-[0.8125rem] text-primary">
                                {entry.cover.resource}
                              </code>
                            </p>
                          )}
                          {entry.demos?.length ? (
                            <p className="mt-4 font-mono text-xs/5 text-muted-foreground">
                              {demoTally(entry.demos).join(' · ')}
                            </p>
                          ) : null}
                        </div>
                        {entry.mainImage && (
                          <img
                            alt=""
                            src={entry.mainImage.src}
                            className="aspect-16/10 w-full rounded-xl object-cover ring-1 ring-border max-sm:hidden"
                          />
                        )}
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {terms.length > 0 && (
        <section
          aria-labelledby="terms"
          className="bg-background pt-20 sm:pt-28"
        >
          <Container>
            <SectionTitle id="terms">Clinical terms, in FHIR</SectionTitle>
            <p className="mt-4 max-w-2xl text-lg/8 text-muted-foreground">
              Each week starts from a clinical idea and ends with how CARE
              records it. The FHIR R5 resource each one maps to:
            </p>
            <ul
              role="list"
              className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
            >
              {terms.map((entry) => (
                <li key={entry.slug}>
                  <Link
                    href={`/blog/${entry.slug}`}
                    className={`flex h-full flex-col rounded-xl border border-border bg-card p-5 shadow-xs transition-colors hover:border-primary-300 ${focusRing}`}
                  >
                    <span className="text-base/6 font-semibold text-foreground">
                      {entry.cover!.term}
                    </span>
                    <code className="mt-2 font-mono text-sm/6 text-primary">
                      {entry.cover!.resource}
                    </code>
                    <span className="mt-auto pt-4 font-mono text-xs/5 text-soft-foreground uppercase">
                      {issueLabel(entry.number)} ·{' '}
                      {dayjs(entry.publishedAt).format('D MMM YYYY')}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <CtaBand
        eyebrow={series.title}
        title={series.cta.title}
        lead={series.cta.lead}
        primary={series.cta.primary}
        secondary={{ href: '/blog', label: 'More from the blog' }}
      />
    </main>
  )
}
