import type { Metadata } from 'next'
import { Suspense } from 'react'

import { ButtonLink, MediaHero } from '@/components/site'
import { getAllCategories, getAllPosts } from '@/lib/blog'
import { pageMetadata } from '@/lib/share-metadata'
import { BlogArchive, BlogArchiveView } from './blog-archive'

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

  return (
    <main>
      <MediaHero
        poster="/home/today/ramgarh-visit.webp"
        label="The OHC team and hospital staff gathered around a laptop in Ramgarh"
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
          <BlogArchiveView allPosts={allPosts} categories={categories} />
        }
      >
        <BlogArchive allPosts={allPosts} categories={categories} />
      </Suspense>
    </main>
  )
}
