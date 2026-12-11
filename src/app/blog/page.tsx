import type { Metadata } from 'next'
import { Suspense } from 'react'

import { Link } from '@/components/link'
import { ButtonLink, Container, PageHero } from '@/components/site'
import { getAllCategories, getAllPosts } from '@/lib/blog'
import { blogSeries, getSeriesEntries, issueLabel } from '@/lib/blog-series'
import { ArrowRight } from 'lucide-react'
import { BlogArchive, BlogArchiveView } from './blog-archive'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Writing from Open Healthcare Network Foundation on CARE, open healthcare infrastructure, standards, deployments, and ecosystem work.',
}

export default function Blog() {
  const allPosts = getAllPosts().map((post) => ({
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    publishedAt: post.publishedAt,
    readingTime: post.readingTime,
    author: post.author,
    categories: post.categories,
    mainImage: post.mainImage,
    featured: post.featured,
  }))
  const categories = getAllCategories()
  const series = blogSeries
    .map((item) => ({ ...item, entries: getSeriesEntries(item.slug) }))
    .filter((item) => item.entries.length > 0)

  return (
    <main>
      <PageHero
        size="page"
        align="left"
        eyebrow="Blog"
        title="Writing for the open healthcare commons."
        lead="Foundation essays, release notes, field stories and implementation guidance from Open Healthcare Network."
        actions={
          <>
            <ButtonLink href="/releases/care-matcha" size="lg">
              CARE 3.1 release notes
            </ButtonLink>
            <ButtonLink href="/blog/feed.xml" size="lg" variant="outline">
              RSS feed
            </ButtonLink>
          </>
        }
        className="[&>div:last-child]:pb-8 sm:[&>div:last-child]:pb-12"
      />
      {series.length > 0 && (
        <section aria-labelledby="series" className="bg-background pb-4">
          <Container>
            <h2
              id="series"
              className="text-xs/5 font-semibold tracking-wide text-muted-foreground uppercase"
            >
              Series
            </h2>
            <ul role="list" className="mt-4 grid gap-4 md:grid-cols-2">
              {series.map((item) => {
                const latest = item.entries.at(-1)!
                return (
                  <li key={item.slug}>
                    <Link
                      href={`/blog/series/${item.slug}`}
                      className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-xs transition-colors hover:border-primary-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                    >
                      <p className="flex flex-wrap items-center gap-x-3 text-xs/5 font-semibold tracking-wide uppercase">
                        <span className="text-primary">{item.title}</span>
                        <span className="text-muted-foreground">
                          {item.kind}
                        </span>
                        {item.schedule && (
                          <span className="font-mono font-normal text-soft-foreground normal-case">
                            {item.schedule}
                          </span>
                        )}
                      </p>
                      <p className="mt-3 text-xl/7 font-semibold text-foreground">
                        {item.tagline}
                      </p>
                      <p className="mt-2 text-base/7 text-muted-foreground">
                        Latest: {issueLabel(latest.number)}, {latest.title}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm/6 font-semibold text-primary">
                        {item.entries.length} notes in the series
                        <ArrowRight
                          className="size-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </Container>
        </section>
      )}
      <Suspense
        fallback={
          <BlogArchiveView allPosts={allPosts} categories={categories} />
        }
      >
        <BlogArchive allPosts={allPosts} categories={categories} />
      </Suspense>
    </main>
  )
}
