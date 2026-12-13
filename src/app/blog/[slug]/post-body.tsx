import { DemoClip } from '@/components/site/demo-clip'
import { cn } from '@/lib/utils'

/** `<figure data-demo-clip="…" data-label="…" data-caption="…">…</figure>` */
const clipPattern =
  /<figure data-demo-clip="([^"]*)" data-label="([^"]*)"(?: data-caption="([^"]*)")?>[\s\S]*?<\/figure>/g

function unescapeAttribute(value: string) {
  return value
    .replaceAll('&quot;', '"')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&amp;', '&')
}

type Part =
  | { kind: 'html'; html: string }
  | { kind: 'clip'; src: string; label: string; caption?: string }

function splitClips(html: string): Part[] {
  const parts: Part[] = []
  let last = 0
  for (const match of html.matchAll(clipPattern)) {
    const before = html.slice(last, match.index)
    if (before.trim()) parts.push({ kind: 'html', html: before })
    parts.push({
      kind: 'clip',
      src: unescapeAttribute(match[1]),
      label: unescapeAttribute(match[2]),
      caption: match[3] ? unescapeAttribute(match[3]) : undefined,
    })
    last = (match.index ?? 0) + match[0].length
  }
  const rest = html.slice(last)
  if (rest.trim()) parts.push({ kind: 'html', html: rest })
  return parts
}

/**
 * The rendered Markdown of a post. A clip written as an image of an `.mp4`
 * (`![What it shows](/blog/…/clip.mp4 "Caption")`) becomes a lazy, looping
 * DemoClip, the same player the release pages use, reading `clip.mp4` and its
 * `clip.jpg` poster. The HTML around each clip renders as its own block.
 */
export function PostBody({
  html,
  className,
}: {
  html: string
  className?: string
}) {
  const parts = splitClips(html)
  if (!parts.some((part) => part.kind === 'clip')) {
    return (
      <div className={className} dangerouslySetInnerHTML={{ __html: html }} />
    )
  }

  return (
    <div className={cn(className, '[&_.post-segment]:space-y-7')}>
      {parts.map((part, index) => {
        if (part.kind === 'html') {
          return (
            <div
              key={index}
              className="post-segment"
              dangerouslySetInnerHTML={{ __html: part.html }}
            />
          )
        }
        const cut = part.src.lastIndexOf('/')
        return (
          <figure key={index}>
            <DemoClip
              base={part.src.slice(0, cut)}
              slug={part.src.slice(cut + 1).replace(/\.mp4$/i, '')}
              label={part.label}
              className="ring-1 ring-border"
            />
            {part.caption && <figcaption>{part.caption}</figcaption>}
          </figure>
        )
      })}
    </div>
  )
}
