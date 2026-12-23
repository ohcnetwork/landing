import type { Metadata } from 'next'
import { Suspense } from 'react'

import { ButtonLink, MediaHero } from '@/components/site'
import { getAllCategories, getAllPosts } from '@/lib/blog'
import { blogSeries, getSeriesEntries } from '@/lib/blog-series'
import { pageMetadata } from '@/lib/share-metadata'
import { BlogArchive, BlogArchiveView } from './blog-archive'
import { SeriesFeature } from './series-feature'

export const metadata: Metadata = pageMetadata({
  title: 'Blog',
  description:
    'Writing from Open Healthcare Network Foundation on CARE, open healthcare infrastructure, standards, deployments, and ecosystem work.',
  path: '/blog',
})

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
  const seriesFeature = <SeriesFeature series={series} />

  return (
    <main>
      <MediaHero
        poster="/field/ramgarh-paediatric-opd.webp"
        label="The OHC team outside the children’s OPD at Sadar Hospital, Ramgarh"
        className="min-h-[calc(65svh-4rem)]"
        eyebrow="Blog"
        title="Stories from"
        accent="the field."
        lead="Field stories, release notes and essays from Open Healthcare Network."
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
      />
      <Suspense
        fallback={
          <BlogArchiveView
            allPosts={allPosts}
            categories={categories}
            series={seriesFeature}
          />
        }
      >
        <BlogArchive
          allPosts={allPosts}
          categories={categories}
          series={seriesFeature}
        />
      </Suspense>
    </main>
  )
}
