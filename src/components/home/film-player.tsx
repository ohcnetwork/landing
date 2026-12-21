'use client'

import { Play } from 'lucide-react'
import { useRef, useState } from 'react'

import { cn } from '@/lib/utils'

/**
 * A documentary film with sound. Nothing loads until the viewer presses
 * play; then the film plays inline with the browser's own controls.
 */
export function FilmPlayer({
  src,
  poster,
  title,
  duration,
  className,
  large = false,
  captions,
}: {
  src: string
  poster: string
  title: string
  /** Shown on the cover, such as 5:17. */
  duration: string
  className?: string
  large?: boolean
  /** A WebVTT file of English captions, shown by default. */
  captions?: string
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  function start() {
    const video = ref.current
    if (!video) return
    video.src = src
    setStarted(true)
    void video.play().catch(() => {})
  }

  return (
    <div
      className={cn(
        'group/film relative aspect-video overflow-hidden rounded-2xl bg-primary-950',
        className,
      )}
    >
      <video
        ref={ref}
        playsInline
        preload="none"
        poster={poster}
        controls={started}
        aria-label={title}
        crossOrigin="anonymous"
        className="absolute inset-0 h-full w-full object-cover"
      >
        {captions && (
          <track
            kind="captions"
            src={captions}
            srcLang="en"
            label="English"
            default
          />
        )}
      </video>
      {!started && (
        <button
          type="button"
          onClick={start}
          className="dark tone-ink absolute inset-0 flex cursor-pointer items-end bg-gradient-to-t from-background/85 via-background/10 to-transparent p-4 text-left text-foreground focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-indigo-500 sm:p-6"
          aria-label={`Play the film: ${title} (${duration})`}
        >
          <span className="flex items-center gap-4">
            <span
              className={cn(
                'grid shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform group-hover/film:scale-105',
                large ? 'size-14 sm:size-16' : 'size-11',
              )}
            >
              <Play
                className={large ? 'size-6' : 'size-4'}
                fill="currentColor"
                aria-hidden="true"
              />
            </span>
            <span className="min-w-0">
              <span
                className={cn(
                  'block font-semibold text-balance',
                  large ? 'text-lg/6 sm:text-2xl/8' : 'text-base/6',
                )}
              >
                {title}
              </span>
              <span className="mt-0.5 block font-mono text-xs text-muted-foreground tabular-nums">
                {duration}
              </span>
            </span>
          </span>
        </button>
      )}
    </div>
  )
}
