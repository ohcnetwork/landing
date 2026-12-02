'use client'

import { ArrowUpRight, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { walkthrough } from './resources'

/**
 * The Loom walkthrough. Nothing loads from Loom until the visitor chooses to
 * watch; then the player replaces the placeholder and takes focus.
 */
export function Walkthrough() {
  const [loaded, setLoaded] = useState(false)
  const playerRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    if (loaded) playerRef.current?.focus()
  }, [loaded])

  return (
    <div>
      <div
        className="relative w-full overflow-hidden rounded-xl bg-muted"
        style={{ aspectRatio: `${walkthrough.width} / ${walkthrough.height}` }}
      >
        {loaded ? (
          <iframe
            ref={playerRef}
            tabIndex={0}
            src={walkthrough.embed}
            title={walkthrough.title}
            className="absolute inset-0 size-full"
            allow="fullscreen; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            aria-label="Load and play the Build on CARE walkthrough video from Loom"
            className="group/play tone-primary-dark absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-5 bg-background p-6 text-center text-foreground focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-indigo-500"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_40%,var(--color-primary-800),transparent)]"
            />
            <span className="relative flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform group-hover/play:scale-105 sm:size-20">
              <Play
                className="size-7 translate-x-0.5"
                fill="currentColor"
                aria-hidden="true"
              />
            </span>
            <span className="relative max-w-md text-xl/7 font-semibold text-balance sm:text-2xl/8">
              {walkthrough.title}
            </span>
            <span className="relative text-sm text-muted-foreground">
              Developer walkthrough · Loom
            </span>
          </button>
        )}
      </div>
      <div className="mt-3 flex flex-col gap-1 text-sm/6 text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>
          {loaded
            ? 'Player not loading? Open the video on Loom.'
            : 'Loads Loom only when you choose to watch.'}
        </span>
        <a
          href={walkthrough.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
        >
          Watch on Loom <ArrowUpRight className="size-4" aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  )
}
