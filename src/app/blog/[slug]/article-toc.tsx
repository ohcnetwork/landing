'use client'

import { Link } from '@/components/link'
import type { BlogHeading } from '@/lib/blog'
import { cn } from '@/lib/utils'
import { useEffect, useRef, useState } from 'react'

/** How far below the top of the window a heading counts as reached (px). */
const READ_LINE = 140

/**
 * "In this article": the post's headings, with the section being read
 * marked. A section counts as current once its heading passes just under
 * the site header; at the very end of the page the last section is
 * current. The panel keeps the current entry in view as it changes.
 */
export function ArticleToc({ headings }: { headings: BlogHeading[] }) {
  const [active, setActive] = useState<string | null>(null)
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((element): element is HTMLElement => element !== null)
    if (!elements.length) return

    // Reading about thirty heading positions per scroll event is cheap, and
    // unlike requestAnimationFrame it also runs while the tab is in the
    // background.
    const update = () => {
      const atEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      let current: string | null = null
      for (const element of elements) {
        if (element.getBoundingClientRect().top <= READ_LINE) {
          current = element.id
        } else {
          break
        }
      }
      if (atEnd) current = elements[elements.length - 1].id
      setActive(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [headings])

  // Keep the current entry visible inside the panel, which scrolls on its own.
  useEffect(() => {
    if (!active) return
    const link = listRef.current?.querySelector<HTMLElement>(
      `[data-heading="${CSS.escape(active)}"]`,
    )
    link?.scrollIntoView({ block: 'nearest' })
  }, [active])

  return (
    <ul ref={listRef} role="list" className="mt-4 border-l border-border">
      {headings.map((heading) => {
        const current = heading.id === active
        return (
          <li key={heading.id}>
            <Link
              href={`#${heading.id}`}
              data-heading={heading.id}
              aria-current={current ? 'location' : undefined}
              onClick={() => setActive(heading.id)}
              className={cn(
                '-ml-px block border-l-2 py-1 text-sm/5 transition-colors focus-visible:outline-2 focus-visible:outline-indigo-500',
                heading.level === 3 ? 'pl-6' : 'pl-3',
                current
                  ? 'border-primary font-medium text-primary'
                  : 'border-transparent text-muted-foreground hover:border-strong-border hover:text-foreground',
              )}
            >
              {heading.text}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
