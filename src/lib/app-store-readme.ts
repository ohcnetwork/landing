import { Marked, Renderer, type Tokens } from 'marked'

import type { StoreApp } from './app-store'

/**
 * An app's README as HTML for its page. Publishers write READMEs, so raw HTML
 * is dropped, links may only be http(s) or mailto, and images only https.
 * Relative links and images resolve against the app's repository. The leading
 * title goes, and the other headings move down a level, under the page's h1.
 */
export function renderReadme(
  readme: string,
  app: Pick<StoreApp, 'repository' | 'branch'>,
) {
  const { linkBase, imageBase } = repositoryBases(app)
  const renderer = new Renderer()

  renderer.html = () => ''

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

  // The page shows the app's name as its h1 already.
  const body = readme.replace(/^\s*#\s+[^\n]*\n/, '')
  return new Marked({ renderer, gfm: true }).parse(body) as string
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
