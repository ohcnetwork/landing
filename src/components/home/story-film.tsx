'use client'

import { Play } from 'lucide-react'
import { useState } from 'react'

import { cn } from '@/lib/utils'

const videoId = '-wxIzaqvkQA'

const chapters = [
  {
    start: 54,
    time: '0:54',
    title: 'A specialist joins the local ICU team',
    image: '/home/today/chapter-icu.webp',
  },
  {
    start: 172,
    time: '2:52',
    title: 'A doctor’s request becomes a fix in a week',
    image: '/home/today/chapter-fix.webp',
  },
  {
    start: 245,
    time: '4:05',
    title: 'A family speaks about their local ICU',
    image: '/home/today/chapter-family.webp',
  },
]

/**
 * GitHub's film about Open Healthcare Network, played from YouTube. Nothing
 * from YouTube loads until the viewer presses play, on the cover or on a
 * chapter, which starts the film at that point.
 */
export function StoryFilm({ className }: { className?: string }) {
  const [start, setStart] = useState<number | null>(null)

  return (
    <div className={cn('grid gap-6 lg:grid-cols-12 lg:gap-8', className)}>
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-primary-950 shadow-xl lg:col-span-8">
        {start === null ? (
          <button
            type="button"
            onClick={() => setStart(0)}
            className="group/film dark tone-ink absolute inset-0 cursor-pointer text-left text-foreground focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-indigo-500"
            aria-label="Play GitHub’s film about Open Healthcare Network (4:31)"
          >
            {}
            <img
              src="/home/today/family.webp"
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover/film:scale-[1.02]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 flex items-center gap-4 p-5 sm:p-8">
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform group-hover/film:scale-105 sm:size-16">
                <Play
                  className="size-6"
                  fill="currentColor"
                  aria-hidden="true"
                />
              </span>
              <span>
                <span className="block text-lg/6 font-semibold sm:text-2xl/8">
                  The story of Open Healthcare Network
                </span>
                <span className="mt-0.5 block font-mono text-xs text-muted-foreground tabular-nums">
                  A film by GitHub · 4:31
                </span>
              </span>
            </span>
          </button>
        ) : (
          <iframe
            key={start}
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&start=${start}`}
            title="The story of Open Healthcare Network, a film by GitHub"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        )}
      </div>
      <ol
        aria-label="Film chapters"
        className="grid gap-3 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1 lg:content-center"
      >
        {chapters.map((c) => (
          <li key={c.time}>
            <button
              type="button"
              onClick={() => setStart(c.start)}
              className="group flex w-full cursor-pointer items-center gap-4 rounded-xl p-2 text-left transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              aria-label={`Play from ${c.time}: ${c.title}`}
            >
              <span className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-lg bg-muted sm:w-24 lg:w-32">
                {}
                <img
                  src={c.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <span className="absolute inset-0 grid place-items-center bg-primary-950/25 text-white">
                  <Play
                    className="size-4"
                    fill="currentColor"
                    aria-hidden="true"
                  />
                </span>
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-xs text-muted-foreground tabular-nums">
                  {c.time}
                </span>
                <span className="mt-0.5 block text-sm/5 font-semibold text-foreground group-hover:text-primary">
                  {c.title}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}
