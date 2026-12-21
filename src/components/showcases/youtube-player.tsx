'use client'

import { Play } from 'lucide-react'
import { useState } from 'react'

import { cn } from '@/lib/utils'

/**
 * A YouTube video that loads nothing from YouTube until the viewer presses
 * play. The poster is a local copy of the video's thumbnail; if it is
 * missing, the cover falls back to the ink gradient.
 */
export function YouTubePlayer({
  id,
  title,
  poster,
  meta,
  className,
}: {
  id: string
  title: string
  poster?: string
  /** Small line under the title on the cover, such as the channel. */
  meta?: string
  className?: string
}) {
  const [playing, setPlaying] = useState(false)
  const [posterOk, setPosterOk] = useState(true)

  return (
    <div
      className={cn(
        'group/yt relative aspect-video overflow-hidden rounded-2xl bg-neutral-950',
        className,
      )}
    >
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play on YouTube: ${title}`}
          className="dark tone-ink absolute inset-0 cursor-pointer bg-gradient-to-br from-primary-950 via-neutral-950 to-primary-900 text-left text-foreground focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-indigo-500"
        >
          {poster && posterOk ? (
            <img
              src={poster}
              alt=""
              loading="lazy"
              decoding="async"
              onError={() => setPosterOk(false)}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover/yt:scale-[1.03]"
            />
          ) : null}
          <span className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent" />
          <span className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-4 sm:p-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform group-hover/yt:scale-105">
              <Play className="size-4" fill="currentColor" aria-hidden="true" />
            </span>
            {meta ? (
              <span className="font-mono text-xs text-muted-foreground">
                {meta}
              </span>
            ) : null}
          </span>
        </button>
      )}
    </div>
  )
}
