import {
  Marked,
  Renderer,
  type TokenizerAndRendererExtension,
  type Tokens,
} from 'marked'

import type { StoreApp } from './app-store'

/**
 * An app's README as HTML for its page. Publishers write READMEs, so raw HTML
 * is dropped, links may only be http(s) or mailto, and images only https.
 * Videos are the one exception to the HTML rule: each <video> is rebuilt from
 * its https source and poster alone (see renderVideo). Relative links, images
 * and videos resolve against the app's repository. The leading title goes,
 * and the other headings move down a level, under the page's h1.
 */
export function renderReadme(
  readme: string,
  app: Pick<StoreApp, 'repository' | 'branch'>,
) {
  const { linkBase, imageBase } = repositoryBases(app)
  const renderer = new Renderer()

  // An HTML block may hold videos, say inside a centred <p> or <div>.
  renderer.html = ({ text }: Tokens.HTML | Tokens.Tag) =>
    Array.from(text.matchAll(VIDEO), (match) =>
      renderVideo(match[1], match[2], imageBase),
    ).join('')

  renderer.heading = function ({ tokens, depth }: Tokens.Heading) {
    const level = Math.min(depth + 1, 6)
    return `<h${level}>${this.parser.parseInline(tokens)}</h${level}>\n`
  }

  renderer.link = function ({ href, tokens }: Tokens.Link) {
    const text = this.parser.parseInline(tokens)
    const url = safeUrl(href, linkBase, /^(https?|mailto):$/)
    return url
      ? `<a href="${escapeAttribute(url)}" target="_blank" rel="noopener nofollow">${text}</a>`
      : text
  }

  renderer.image = function ({ href, text }: Tokens.Image) {
    const url = safeUrl(href, imageBase, /^https:$/)
    return url
      ? `<img src="${escapeAttribute(url)}" alt="${escapeAttribute(text)}" loading="lazy" decoding="async">`
      : ''
  }

  // A video within a paragraph comes as separate tags (<video>, <source>,
  // </video>), so take the whole element in one go.
  const video: TokenizerAndRendererExtension = {
    name: 'video',
    level: 'inline',
    start: (src) => src.match(/<video\b/i)?.index,
    tokenizer(src) {
      const match = LEADING_VIDEO.exec(src)
      if (match) {
        return { type: 'video', raw: match[0], tag: match[1], inner: match[2] }
      }
    },
    renderer: ({ tag, inner }) => renderVideo(tag, inner, imageBase),
  }

  // The page shows the app's name as its h1 already.
  const body = readme.replace(/^\s*#\s+[^\n]*\n/, '')
  return new Marked({ renderer, gfm: true, extensions: [video] }).parse(
    body,
  ) as string
}

// A tag's attributes: names, each with an optional quoted or bare value.
const TAG_ATTRIBUTES = String.raw`(?:\s+[^\s"'>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>\x60]+))?)*\s*/?`
const ATTRIBUTE =
  /([^\s"'>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g
// A <video> tag, and what it holds up to its </video>, if it is closed.
const VIDEO_ELEMENT = String.raw`<video\b(${TAG_ATTRIBUTES})>(?:((?:(?!<video\b)[\s\S])*?)</video\s*>)?`
const VIDEO = new RegExp(VIDEO_ELEMENT, 'gi')
const LEADING_VIDEO = new RegExp(`^${VIDEO_ELEMENT}`, 'i')
const SOURCE = new RegExp(String.raw`<source\b(${TAG_ATTRIBUTES})>`, 'gi')

/**
 * A README video, rebuilt: its first https source (from src or a <source>),
 * its poster, size and label, and nothing else of the publisher's markup. It
 * always has controls, so a looping clip can be paused. A muted autoplay
 * clip is marked data-autoplay instead of autoplay, for ReadmeBody to play
 * while it is on screen, as the site's own clips do.
 */
function renderVideo(tag: string, inner = '', base?: string) {
  const attributes = parseAttributes(tag)
  const candidates = [
    attributes.get('src'),
    ...Array.from(inner.matchAll(SOURCE), ([, source]) =>
      parseAttributes(source).get('src'),
    ),
  ]
  const src = candidates
    .map((href) => href && safeUrl(href, base, /^https:$/))
    .find(Boolean)
  if (!src) return ''

  const poster = attributes.get('poster')
  const posterUrl = poster && safeUrl(poster, base, /^https:$/)
  const label = attributes.get('aria-label') || attributes.get('title')
  const width = Number(attributes.get('width'))
  const height = Number(attributes.get('height'))
  const muted = attributes.has('muted')
  const autoplay = muted && attributes.has('autoplay')

  const parts = [
    `src="${escapeAttribute(src)}"`,
    posterUrl && `poster="${escapeAttribute(posterUrl)}"`,
    width > 0 && height > 0 && `width="${width}" height="${height}"`,
    'controls',
    'playsinline',
    muted && 'muted',
    attributes.has('loop') && 'loop',
    autoplay && 'data-autoplay',
    `preload="${posterUrl ? 'none' : 'metadata'}"`,
    label && `aria-label="${escapeAttribute(label)}"`,
  ]
  return `<video ${parts.filter(Boolean).join(' ')}></video>`
}

function parseAttributes(tag: string) {
  const attributes = new Map<string, string>()
  for (const [, name, double, single, bare] of tag.matchAll(ATTRIBUTE)) {
    const key = name.toLowerCase()
    if (!attributes.has(key)) {
      attributes.set(key, decodeEntities(double ?? single ?? bare ?? ''))
    }
  }
  return attributes
}

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  apos: "'",
  gt: '>',
  lt: '<',
  nbsp: ' ',
  quot: '"',
}

function decodeEntities(value: string) {
  return value.replace(
    /&(?:#(\d+)|#x([\da-f]+)|([a-z]+));/gi,
    (entity, decimal, hex, name) => {
      if (name) return NAMED_ENTITIES[name.toLowerCase()] ?? entity
      const code = decimal ? Number(decimal) : parseInt(hex, 16)
      return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : entity
    },
  )
}

function repositoryBases({
  repository,
  branch,
}: Pick<StoreApp, 'repository' | 'branch'>) {
  const github = repository?.match(
    /^https:\/\/github\.com\/([^/]+\/[^/]+?)\/?$/,
  )
  if (github && branch) {
    return {
      linkBase: `https://github.com/${github[1]}/blob/${branch}/`,
      imageBase: `https://raw.githubusercontent.com/${github[1]}/${branch}/`,
    }
  }
  return { linkBase: repository, imageBase: undefined }
}

function safeUrl(href: string, base: string | undefined, protocols: RegExp) {
  try {
    const url = base ? new URL(href, base) : new URL(href)
    return protocols.test(url.protocol) ? url.toString() : undefined
  } catch {
    return undefined
  }
}

function escapeAttribute(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}
