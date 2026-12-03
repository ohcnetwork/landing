'use client'

import { Check, ChevronDown, Link as LinkIcon, Printer } from 'lucide-react'
import { useEffect, useState } from 'react'

import { TextLink } from '@/components/developers/text-link'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const sections = [
  { id: 'general-requirements', title: 'Using CARE in your browser' },
  { id: 'practical-specifications', title: 'Practical specifications' },
  { id: 'web-browsers', title: 'Browser compatibility' },
  { id: 'devices', title: 'Devices & displays' },
  { id: 'network', title: 'Connection requirements' },
  { id: 'browser-settings', title: 'Browser settings' },
  { id: 'getting-started', title: 'Ready to use CARE' },
]

function TocLinks({
  active,
  onNavigate,
}: {
  active: string
  onNavigate?: () => void
}) {
  return (
    <ol className="space-y-1">
      {sections.map((section, index) => {
        const current = active === section.id
        return (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={onNavigate}
              aria-current={current ? 'location' : undefined}
              className={cn(
                'flex gap-3 rounded-lg px-3 py-2 text-sm/6 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500',
                current
                  ? 'bg-primary-50 font-semibold text-primary-900'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              <span
                aria-hidden="true"
                className="font-mono text-xs/6 tabular-nums opacity-70"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              {section.title}
            </a>
          </li>
        )
      })}
    </ol>
  )
}

export function ArticleNavigation() {
  const [active, setActive] = useState(sections[0].id)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let frame = 0
    const update = () => {
      const current = sections.filter(({ id }) => {
        const element = document.getElementById(id)
        return element && element.getBoundingClientRect().top <= 180
      })
      setActive(current.at(-1)?.id ?? sections[0].id)
      frame = 0
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <nav
        aria-label="In this article"
        className="hidden lg:sticky lg:top-28 lg:block"
      >
        <p className="px-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          In this article
        </p>
        <div className="mt-3">
          <TocLinks active={active} />
        </div>
        <div className="mt-8 rounded-xl border border-border bg-card p-4 shadow-xs">
          <p className="text-sm font-semibold text-foreground">
            Need help accessing CARE?
          </p>
          <p className="mt-1 text-sm/6 text-muted-foreground">
            Get help with your browser or device.
          </p>
          <TextLink href="/contact" className="mt-3 text-sm">
            Contact OHC
          </TextLink>
        </div>
      </nav>
      <div className="rounded-xl border border-border bg-card shadow-xs lg:hidden">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-toc"
          onClick={() => setOpen((value) => !value)}
          className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
        >
          In this article
          <ChevronDown
            className={cn('size-4 transition-transform', open && 'rotate-180')}
            aria-hidden="true"
          />
        </button>
        <nav
          id="mobile-toc"
          aria-label="In this article"
          hidden={!open}
          className="border-t border-border p-2"
        >
          <TocLinks active={active} onNavigate={() => setOpen(false)} />
        </nav>
      </div>
    </>
  )
}

export function ArticleActions() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>(
    'idle',
  )

  useEffect(() => {
    if (copyState === 'idle') return
    const timeout = window.setTimeout(() => setCopyState('idle'), 3000)
    return () => window.clearTimeout(timeout)
  }, [copyState])

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}${window.location.pathname}`,
      )
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
  }

  return (
    <div className="flex flex-wrap gap-2 print:hidden">
      <Button type="button" variant="outline" size="sm" onClick={copyLink}>
        {copyState === 'copied' ? (
          <Check className="size-4" aria-hidden="true" />
        ) : (
          <LinkIcon className="size-4" aria-hidden="true" />
        )}
        <span aria-live="polite">
          {copyState === 'copied'
            ? 'Link copied'
            : copyState === 'failed'
              ? 'Copy the URL from your browser'
              : 'Copy link'}
        </span>
      </Button>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => window.print()}
      >
        <Printer className="size-4" aria-hidden="true" /> Print
      </Button>
    </div>
  )
}
