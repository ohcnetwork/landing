import type { Metadata } from 'next'
import { Suspense } from 'react'

import { ButtonLink, PageHero } from '@/components/site'
import { getAllCategories, getAllPosts } from '@/lib/blog'
import { blogSeries, getSeriesEntries } from '@/lib/blog-series'
import { BlogArchive, BlogArchiveView } from './blog-archive'
import { SeriesFeature } from './series-feature'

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
      <SeriesFeature series={series} />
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
