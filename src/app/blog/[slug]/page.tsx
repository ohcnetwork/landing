import { Link } from '@/components/link'
import { ButtonLink, Container, CtaBand, MediaFrame } from '@/components/site'
import { Eyebrow, Lead, PageTitle } from '@/components/ui/typography'
import { getAdjacentPosts, getAllPosts, getPostBySlug } from '@/lib/blog'
import { blogArchiveUrl } from '@/lib/blog-filters'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/16/solid'
import dayjs from 'dayjs'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  const posts = getAllPosts()

  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const post = getPostBySlug((await params).slug)
  if (!post) return {}

  const canonicalPath = `/blog/${post.slug}`
  const categories = post.categories?.map((category) => category.title) || []
  const authorName = post.author?.name || 'Open Healthcare Network Foundation'
  const image = {
    url: `/blog/og/${post.slug}.png`,
    width: 1200,
    height: 630,
    alt: post.mainImage?.alt || `${post.title} cover image`,
  }

  return {
    title: post.title,
    description: post.excerpt,
    authors: [{ name: authorName }],
    keywords: [
      post.title,
      'Open Healthcare Network',
      'CARE HMIS',
      'open healthcare infrastructure',
      ...categories,
    ],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: 'article',
      url: canonicalPath,
      title: post.title,
      description: post.excerpt,
      siteName: 'Open Healthcare Network',
      publishedTime: post.publishedAt,
      authors: [authorName],
      tags: categories,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@ohcnetwork',
      title: post.title,
      description: post.excerpt,
      images: [image.url],
    },
  }
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const post = getPostBySlug((await params).slug)
  if (!post) notFound()
  const { newerPost, olderPost } = getAdjacentPosts(post.slug)

  const metaLabel =
    'text-xs/5 font-semibold tracking-wide text-muted-foreground uppercase'

  return (
    <main>
      <header className="relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-96 bg-linear-to-b from-primary-50 to-background"
        />
        <Container className="pt-12 pb-10 sm:pt-20 sm:pb-14">
          <nav aria-label="Breadcrumb">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-sm/6 font-medium text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
            >
              <ChevronLeftIcon className="size-4" aria-hidden="true" />
              Blog
            </Link>
          </nav>
          <Eyebrow className="mt-8">
            <time dateTime={post.publishedAt}>
              {dayjs(post.publishedAt).format('dddd, MMMM D, YYYY')}
            </time>
          </Eyebrow>
          <PageTitle className="mt-3 max-w-4xl text-balance">
            {post.title}
          </PageTitle>
          {post.excerpt && (
            <Lead className="mt-6 max-w-3xl">{post.excerpt}</Lead>
          )}
        </Container>
      </header>

      <Container>
        {post.mainImage && (
          <MediaFrame>
            <img
              alt={post.mainImage.alt || ''}
              src={post.mainImage.src}
              className="aspect-16/10 w-full rounded-xl object-cover"
            />
          </MediaFrame>
        )}

        <div className="mt-12 grid grid-cols-1 gap-10 pb-8 sm:mt-14 lg:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[13rem_minmax(0,1fr)_15rem]">
          <aside className="flex flex-wrap items-start gap-8 max-lg:border-b max-lg:border-border max-lg:pb-8 lg:sticky lg:top-24 lg:flex-col lg:self-start">
            {post.author && (
              <div>
                <p className={metaLabel}>Author</p>
                <div className="mt-2 flex items-center gap-3 text-sm/5 font-medium text-foreground">
                  {post.author.image && (
                    <img
                      alt=""
                      src={post.author.image}
                      className="size-8 rounded-full object-cover ring-1 ring-border"
                    />
                  )}
                  {post.author.name}
                </div>
              </div>
            )}
            {post.readingTime && (
              <div>
                <p className={metaLabel}>Reading time</p>
                <div className="mt-2 text-sm/5 font-medium text-foreground">
                  {post.readingTime} min read
                </div>
              </div>
            )}
            {Array.isArray(post.categories) && post.categories.length > 0 && (
              <div>
                <p className={metaLabel}>Categories</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {post.categories.map((category) => (
                    <Link
                      key={category.slug}
                      href={blogArchiveUrl({ category: category.slug })}
                      className="rounded-full border border-border bg-card px-3 py-1 text-sm/6 font-medium text-muted-foreground transition-colors hover:border-primary-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                    >
                      {category.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>

          <article className="min-w-0 text-foreground">
            <div className="max-w-3xl xl:mx-auto">
              {post.content && (
                <div
                  className="space-y-7 text-lg/8 text-pretty text-foreground [&_a]:font-semibold [&_a]:text-primary [&_a]:underline [&_a]:decoration-primary-300 [&_a]:underline-offset-4 [&_a:hover]:decoration-primary [&_blockquote]:border-l-2 [&_blockquote]:border-primary-300 [&_blockquote]:pl-6 [&_blockquote]:text-muted-foreground [&_code]:rounded [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.875em] [&_h2]:scroll-mt-24 [&_h2]:pt-8 [&_h2]:text-2xl/8 [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground sm:[&_h2]:text-3xl/9 [&_h3]:scroll-mt-24 [&_h3]:pt-4 [&_h3]:text-xl/7 [&_h3]:font-semibold [&_h3]:text-foreground [&_hr]:border-border [&_img]:rounded-xl [&_img]:ring-1 [&_img]:ring-border [&_li]:ml-6 [&_li]:list-disc [&_li::marker]:text-primary [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-muted [&_pre]:p-4 [&_strong]:font-semibold [&_strong]:text-foreground [&_table]:block [&_table]:overflow-x-auto"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />
              )}
              {(newerPost || olderPost) && (
                <nav
                  aria-label="More posts"
                  className="mt-16 grid gap-4 border-t border-border pt-10 sm:grid-cols-2"
                >
                  {newerPost && (
                    <Link
                      href={`/blog/${newerPost.slug}`}
                      className="group rounded-xl border border-border bg-card p-5 shadow-xs transition-colors hover:border-primary-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                    >
                      <div className="flex items-center gap-1 text-sm/5 font-medium text-primary">
                        <ChevronLeftIcon
                          className="size-4"
                          aria-hidden="true"
                        />
                        Newer
                      </div>
                      <div className="mt-2 text-base/6 font-semibold text-foreground">
                        {newerPost.title}
                      </div>
                    </Link>
                  )}
                  {olderPost && (
                    <Link
                      href={`/blog/${olderPost.slug}`}
                      className="group rounded-xl border border-border bg-card p-5 text-right shadow-xs transition-colors hover:border-primary-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:col-start-2"
                    >
                      <div className="flex items-center justify-end gap-1 text-sm/5 font-medium text-primary">
                        Older
                        <ChevronRightIcon
                          className="size-4"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="mt-2 text-base/6 font-semibold text-foreground">
                        {olderPost.title}
                      </div>
                    </Link>
                  )}
                </nav>
              )}
              <div className="mt-8">
                <ButtonLink variant="outline" href="/blog">
                  <ChevronLeftIcon className="size-4" aria-hidden="true" />
                  Back to blog
                </ButtonLink>
              </div>
            </div>
          </article>

          {Array.isArray(post.headings) && post.headings.length > 0 && (
            <aside className="hidden xl:block">
              <nav
                aria-label="In this article"
                className="sticky top-24 rounded-xl border border-border bg-card p-5 shadow-xs"
              >
                <p className={metaLabel}>In this article</p>
                <ul role="list" className="mt-4 space-y-2">
                  {post.headings.map((heading) => (
                    <li key={heading.id}>
                      <Link
                        href={`#${heading.id}`}
                        className={`block text-sm/5 text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-indigo-500 ${
                          heading.level === 3 ? 'pl-4' : ''
                        }`}
                      >
                        {heading.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          )}
        </div>
      </Container>

      <CtaBand
        eyebrow="CARE 3.1"
        title="See what's new in CARE."
        lead="127 features and 115 fixes, from one-screen admission to the plugin App Store and CARE AI."
        primary={{ href: '/releases/care-matcha', label: 'Explore CARE 3.1' }}
        secondary={{ href: '/blog', label: 'More from the blog' }}
      />
    </main>
  )
}
