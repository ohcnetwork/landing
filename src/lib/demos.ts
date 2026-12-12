/**
 * Demos shown on a call (the Community Call series). Each post lists them in
 * its `demos` frontmatter; the post renders them as a board, and each `###`
 * heading whose text matches a demo's title gets its pull request tags.
 *
 * The call demos merged work, so a PR is merged unless marked `(open)`.
 * Merged PRs show in GitHub's merged purple, open ones in grey. Closed PRs
 * are never listed. `repo` links a repository (GitHub or GitLab) when the
 * work has no pull request.
 *
 *   demos:
 *     - title: One frontend build, configured at runtime
 *       area: Platform
 *       pr: [care_fe#17239, care_fe#17245]
 *     - title: Discharge summary section
 *       area: Core
 *       pr: care_fe#17601 (open)
 *
 * The board follows the order of the headings in the post and groups demos
 * by area. The cover lists the first demos in frontmatter order, so lead the
 * list with the headline demos.
 */

export type DemoLinkState = 'merged' | 'open' | 'repo'

export interface DemoLink {
  href: string
  label: string
  /** Full reference, e.g. ohcnetwork/care_fe#17239, for the tooltip. */
  title: string
  state: DemoLinkState
}

export interface Demo {
  title: string
  area?: string
  links: DemoLink[]
  /** The id of the `###` heading that covers this demo, if any. */
  id?: string
}

const tagBase =
  'inline-flex h-6 items-center gap-1 rounded-md px-2 font-mono text-xs/5 ring-1 transition-colors'

/** Tag styles by state; colours are marked important so post prose can't recolour them. */
export const linkTagClass: Record<DemoLinkState, string> = {
  merged: `${tagBase} bg-[#8250df]/10! text-[#8250df]! ring-[#8250df]/25 hover:bg-[#8250df]/15! dark:bg-[#a371f7]/15! dark:text-[#a371f7]! dark:ring-[#a371f7]/30`,
  repo: `${tagBase} bg-[#8250df]/10! text-[#8250df]! ring-[#8250df]/25 hover:bg-[#8250df]/15! dark:bg-[#a371f7]/15! dark:text-[#a371f7]! dark:ring-[#a371f7]/30`,
  open: `${tagBase} bg-muted! text-muted-foreground! ring-border hover:text-foreground!`,
}

/** Lucide icons (git-merge, git-pull-request, git-branch) as SVG markup. */
export const linkIconPaths: Record<DemoLinkState, string> = {
  merged:
    '<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',
  open: '<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><line x1="6" x2="6" y1="9" y2="21"/>',
  repo: '<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
}

export function linkIconSvg(state: DemoLinkState): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${linkIconPaths[state]}</svg>`
}

/** e.g. ["8 demos"] */
export function demoTally(demos: Demo[]): string[] {
  return [`${demos.length} ${demos.length === 1 ? 'demo' : 'demos'}`]
}

/**
 * `care_fe#17239` → a "PR #17239" tag on ohcnetwork/care_fe; `owner/repo#12`
 * for another owner; a full GitHub pull request URL, or a GitLab merge request
 * URL (an "MR !12" tag). Add ` (open)` for one that is not merged yet.
 */
function parsePr(value: string): DemoLink | null {
  const open = /\(open\)\s*$/i.test(value)
  const ref = value.replace(/\(open\)\s*$/i, '').trim()
  const state = open ? 'open' : 'merged'
  const suffix = open ? ' (open)' : ''
  const short = ref.match(/^(?:([\w.-]+)\/)?([\w.-]+)#(\d+)$/)
  const github = ref.match(
    /^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+)\/pull\/(\d+)\/?$/,
  )
  if (short || github) {
    const [, owner = 'ohcnetwork', repo, number] = (short || github)!
    return {
      href: `https://github.com/${owner}/${repo}/pull/${number}`,
      label: `PR #${number}`,
      title: `${owner}/${repo}#${number}${suffix}`,
      state,
    }
  }
  const gitlab = ref.match(
    /^https:\/\/gitlab\.com\/(.+?)\/-\/merge_requests\/(\d+)\/?$/,
  )
  if (gitlab) {
    return {
      href: ref,
      label: `MR !${gitlab[2]}`,
      title: `${gitlab[1]}!${gitlab[2]}${suffix}`,
      state,
    }
  }
  return null
}

/** A GitHub or GitLab repository, for work that has no pull request. */
function parseRepo(value: string): DemoLink | null {
  const ref = value.trim().replace(/\/$/, '')
  const match = ref.match(/^https:\/\/(?:github|gitlab)\.com\/(.+\/([\w.-]+))$/)
  if (!match) return null
  return { href: ref, label: match[2], title: match[1], state: 'repo' }
}

function toList(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string')
    : []
}

export function parseDemos(value: unknown): Demo[] | undefined {
  if (!Array.isArray(value)) return undefined
  const demos = value.flatMap((item): Demo[] => {
    if (!item || typeof item !== 'object') return []
    const { title, area, pr, repo } = item as Record<string, unknown>
    if (typeof title !== 'string') return []
    return [
      {
        title,
        area: typeof area === 'string' ? area : undefined,
        links: [
          ...toList(pr).map(parsePr),
          ...toList(repo).map(parseRepo),
        ].filter((link): link is DemoLink => link !== null),
      },
    ]
  })
  return demos.length ? demos : undefined
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

/** The line of PR tags under a demo's heading in the post body. */
export function demoMetaHtml(demo: Demo): string {
  if (!demo.links.length) return ''
  const links = demo.links
    .map(
      (link) =>
        `<a class="${linkTagClass[link.state]}" href="${escapeHtml(link.href)}" title="${escapeHtml(link.title)}">${linkIconSvg(link.state)}${escapeHtml(link.label)}</a>`,
    )
    .join('')
  return `<p class="demo-meta flex flex-wrap items-center gap-2">${links}</p>\n`
}
