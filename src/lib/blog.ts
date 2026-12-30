import fs from 'fs'
import matter from 'gray-matter'
import { Renderer, marked, type Tokens } from 'marked'
import path from 'path'
import { demoMetaHtml, parseDemos, type Demo } from './demos'

export interface BlogHeading {
  id: string
  text: string
  level: number
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  publishedAt: string
  headings?: BlogHeading[]
  readingTime?: number
  author?: {
    name: string
    image?: string
  }
  categories?: Array<{
    title: string
    slug: string
  }>
  mainImage?: {
    src: string
    alt: string
  }
  featured?: boolean
  /** "At a glance" bullets, shown above the body of series posts. */
  highlights?: string[]
  /** What the meeting agreed. */
  decisions?: string[]
  /** Follow-ups and questions left open. */
  openQuestions?: string[]
  /** The clinical term and FHIR resource a series cover is built around. */
  cover?: {
    term: string
    resource: string
    fields?: string[]
  }
  /** What was demoed on the call, with each demo's status and PRs. */
  demos?: Demo[]
}

const postsDirectory = path.join(process.cwd(), 'content/blog')

function createHeadingIdGenerator() {
  const counts = new Map<string, number>()

  return (value: string) => {
    const base =
      value
        .toLowerCase()
        .replace(/&#(?:x([0-9a-f]+)|(\d+));/gi, (_, hex, decimal) => {
          const codePoint = Number.parseInt(hex || decimal, hex ? 16 : 10)
          return codePoint <= 0x10ffff ? String.fromCodePoint(codePoint) : ''
        })
        .replace(/&[a-z]+;/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'section'
    const count = counts.get(base) || 0
    counts.set(base, count + 1)

    return count === 0 ? base : `${base}-${count + 1}`
  }
}

function normalizePublishedAt(value: unknown): string {
  if (value instanceof Date) {
    return value.toISOString()
  }

  return typeof value === 'string' ? value : ''
}

function stripMarkdown(value: string): string {
  return value
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[`*_~]/g, '')
    .trim()
}

function stripHtml(value: string): string {
  return value.replace(/<[^>]*>/g, '').trim()
}

function extractHeadings(markdown: string): BlogHeading[] {
  const createId = createHeadingIdGenerator()
  const headings: BlogHeading[] = []
  const headingPattern = /^(#{2,3})\s+(.+)$/gm
  let match: RegExpExecArray | null

  while ((match = headingPattern.exec(markdown)) !== null) {
    const text = stripMarkdown(match[2])
    headings.push({
      id: createId(text),
      text,
      level: match[1].length,
    })
  }

  return headings
}

function escapeAttribute(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

/**
 * A paragraph holding only an image becomes a figure, captioned by the
 * image's title. An image of an `.mp4` becomes a demo clip: a placeholder
 * with the clip's `.jpg` poster that the post page turns into a DemoClip.
 */
function renderFigure(image: Tokens.Image): string {
  const alt = escapeAttribute(image.text)
  const caption = image.title
    ? `<figcaption>${escapeAttribute(image.title)}</figcaption>`
    : ''

  if (/\.mp4$/i.test(image.href)) {
    // The post page swaps this for a DemoClip; feeds keep the poster.
    const poster = escapeAttribute(image.href.replace(/\.mp4$/i, '.jpg'))
    const captionData = image.title
      ? ` data-caption="${escapeAttribute(image.title)}"`
      : ''
    return `<figure data-demo-clip="${escapeAttribute(image.href)}" data-label="${alt}"${captionData}><img src="${poster}" alt="${alt}" loading="lazy">${caption}</figure>\n`
  }

  return `<figure><img src="${escapeAttribute(image.href)}" alt="${alt}" loading="lazy">${caption}</figure>\n`
}

function renderMarkdown(markdown: string, demos: Demo[] = []): string {
  const createId = createHeadingIdGenerator()
  const renderer = new Renderer()

  renderer.paragraph = function ({ tokens }: Tokens.Paragraph) {
    const [only] = tokens
    if (tokens.length === 1 && only.type === 'image') {
      return renderFigure(only as Tokens.Image)
    }
    return `<p>${this.parser.parseInline(tokens)}</p>\n`
  }

  renderer.heading = function ({ tokens, depth }: Tokens.Heading) {
    const html = this.parser.parseInline(tokens)
    const text = stripHtml(html)
    const id = createId(text)
    const heading = `<h${depth} id="${id}">${html}</h${depth}>\n`
    // A demo's heading carries its status and PR tags underneath.
    const demo = depth === 3 && demos.find((item) => item.title === text)

    return demo ? heading + demoMetaHtml(demo) : heading
  }

  return marked(markdown, { renderer }) as string
}

function getReadingTime(markdown: string): number {
  const words = stripMarkdown(markdown).split(/\s+/).filter(Boolean).length

  return Math.max(1, Math.ceil(words / 190))
}

function getCoverImage(
  slug: string,
  title: string,
  data: matter.GrayMatterFile<string>['data'],
) {
  return (
    data.mainImage || {
      src: `/blog/covers/${slug}.svg`,
      alt: `${title} cover illustration`,
    }
  )
}

function stringList(value: unknown): string[] | undefined {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string')
    : undefined
}

function buildPost(
  slug: string,
  data: matter.GrayMatterFile<string>['data'],
  content: string,
): BlogPost {
  const title = data.title || ''
  const headings = extractHeadings(content)
  // Demos follow the order of their headings in the post; any without a
  // heading go last.
  const headingIndex = (demo: Demo) => {
    const index = headings.findIndex(
      (heading) => heading.level === 3 && heading.text === demo.title,
    )
    return index < 0 ? headings.length : index
  }
  const demos = parseDemos(data.demos)
    ?.map((demo) => ({
      ...demo,
      id: headings.find(
        (heading) => heading.level === 3 && heading.text === demo.title,
      )?.id,
    }))
    .sort((a, b) => headingIndex(a) - headingIndex(b))

  return {
    slug,
    title,
    excerpt: data.excerpt || '',
    content: renderMarkdown(content, demos),
    publishedAt: normalizePublishedAt(data.publishedAt || data.date),
    headings,
    readingTime: getReadingTime(content),
    author: data.author,
    categories: data.categories || [],
    mainImage: getCoverImage(slug, title, data),
    featured: data.featured || false,
    highlights: stringList(data.highlights),
    decisions: stringList(data.decisions),
    openQuestions: stringList(data.openQuestions),
    cover:
      data.cover?.term && data.cover?.resource
        ? {
            term: String(data.cover.term),
            resource: String(data.cover.resource),
            fields: stringList(data.cover.fields),
          }
        : undefined,
    demos,
  }
}

export function getAllPosts(): BlogPost[] {
  const fileNames = fs.readdirSync(postsDirectory)
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '')
      const fullPath = path.join(postsDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data, content } = matter(fileContents)

      return buildPost(slug, data, content)
    })
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    )

  return allPostsData
}

export function getPostBySlug(slug: string): BlogPost | null {
  try {
    const fullPath = path.join(postsDirectory, `${slug}.md`)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)

    return buildPost(slug, data, content)
  } catch {
    return null
  }
}

export function getAdjacentPosts(slug: string) {
  const posts = getAllPosts()
  const index = posts.findIndex((post) => post.slug === slug)

  return {
    newerPost: index > 0 ? posts[index - 1] : null,
    olderPost: index >= 0 && index < posts.length - 1 ? posts[index + 1] : null,
  }
}

export function getFeaturedPosts(limit: number = 3): BlogPost[] {
  return getAllPosts()
    .filter((post) => post.featured)
    .slice(0, limit)
}

export function getPostsByCategory(category: string): BlogPost[] {
  return getAllPosts().filter((post) =>
    post.categories?.some((cat) => cat.slug === category),
  )
}

export function getAllCategories() {
  const posts = getAllPosts()
  const categoryMap = new Map<
    string,
    { title: string; slug: string; count: number }
  >()

  posts.forEach((post) => {
    post.categories?.forEach((category) => {
      const existing = categoryMap.get(category.slug)
      if (existing) {
        existing.count++
      } else {
        categoryMap.set(category.slug, {
          title: category.title,
          slug: category.slug,
          count: 1,
        })
      }
    })
  })

  return Array.from(categoryMap.values()).sort((a, b) => b.count - a.count)
}

export function getPostsCount(category?: string): number {
  if (category) {
    return getPostsByCategory(category).length
  }
  return getAllPosts().length
}

export function getPostsPaginated(
  page: number,
  limit: number,
  category?: string,
) {
  const posts = category ? getPostsByCategory(category) : getAllPosts()
  const startIndex = (page - 1) * limit
  const endIndex = startIndex + limit

  return posts.slice(startIndex, endIndex)
}
