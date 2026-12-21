'use client'

import { ChevronDown, Pause, Play } from 'lucide-react'
import { useState } from 'react'

import { useVisibleVideo } from '@/components/site/use-visible-video'
import { cn } from '@/lib/utils'

// Chapter start times (seconds) in /home/hero-reel.mp4. The reel is cut from
// the CARE 3.1 demo recordings with reel/build.sh in the launch scratchpad.
const chapters = [
  { at: 0, label: 'TeleICU workspace' },
  { at: 4.0, label: 'Workspace Studio' },
  { at: 7.9, label: 'Live bed board' },
  { at: 11.1, label: '⌘K search' },
  { at: 13.5, label: 'Filly, the AI scribe' },
  { at: 18.1, label: 'Drug safety alerts' },
  { at: 22.3, label: 'Mother & child clinic' },
]

const duration = 25.9

function chapterAt(t: number) {
  let i = 0
  for (let c = 0; c < chapters.length; c++) if (t >= chapters[c].at) i = c
  return i
}

/** CARE 3.1 product tour with a chapter menu and a seek bar on wide screens. */
export function HeroReel() {
  const { paused, play, toggle, videoProps } = useVisibleVideo()
  const [active, setActive] = useState(0)

  function seek(i: number) {
    const video = videoProps.ref.current
    if (!video) return
    video.currentTime = chapters[i].at + 0.05
    setActive(i)
    play()
  }

  return (
    <div className="@container">
      <div className="overflow-hidden rounded-xl bg-card shadow-xl ring-1 shadow-primary-950/10 ring-border">
        {/* Title bar */}
        <div className="flex h-12 items-center gap-3 border-b border-border bg-muted/60 px-2 sm:px-4">
          <div className="hidden gap-1.5 @md:flex" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-[#ff5f57] sm:size-3" />
            <span className="size-2.5 rounded-full bg-[#febc2e] sm:size-3" />
            <span className="size-2.5 rounded-full bg-[#28c840] sm:size-3" />
          </div>
          <div className="relative mr-auto min-w-0 @md:mx-auto">
            <select
              aria-label="Tour chapter"
              value={active}
              onChange={(event) => seek(Number(event.target.value))}
              className="h-9 max-w-full cursor-pointer appearance-none rounded-md bg-background pr-9 pl-3 text-sm font-semibold text-foreground ring-1 ring-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
            >
              {chapters.map((chapter, i) => (
                <option key={chapter.label} value={i}>
                  {chapter.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-2.5 right-3 size-4"
              aria-hidden="true"
            />
          </div>
          <button
            type="button"
            onClick={toggle}
            className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-primary hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
            aria-label={
              paused ? 'Play the CARE 3.1 tour' : 'Pause the CARE 3.1 tour'
            }
          >
            {paused ? (
              <Play size={14} fill="currentColor" aria-hidden="true" />
            ) : (
              <Pause size={14} fill="currentColor" aria-hidden="true" />
            )}
          </button>
        </div>

        <video
          {...videoProps}
          poster="/home/hero-reel.jpg"
          width={1600}
          height={900}
          aria-label="A tour of CARE 3.1: a TeleICU workspace with a live bedside camera, Workspace Studio, the live bed board, ⌘K search, Filly the AI scribe, drug safety alerts and a mother and child clinic"
          className="block aspect-video w-full bg-muted object-cover"
          onTimeUpdate={(e) => {
            const i = chapterAt(e.currentTarget.currentTime)
            if (i !== active) setActive(i)
          }}
        >
          <source
            src="/home/hero-reel-960.mp4"
            type="video/mp4"
            media="(max-width: 640px)"
          />
          <source src="/home/hero-reel.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Chapter rail */}
      <ol className="mt-4 hidden gap-2 @5xl:flex" aria-label="Tour chapters">
        {chapters.map((c, i) => {
          const end = chapters[i + 1]?.at ?? duration
          return (
            <li
              key={c.label}
              style={{ flexGrow: end - c.at }}
              className="min-w-0 basis-0"
            >
              <button
                type="button"
                onClick={() => seek(i)}
                className="group w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500"
              >
                <span className="block h-1 overflow-hidden rounded-full bg-border">
                  <span
                    className={cn(
                      'block h-full rounded-full bg-primary transition-[width] duration-300',
                      paused && '[animation-play-state:paused]',
                      i < active
                        ? 'w-full'
                        : i === active
                          ? 'w-full motion-safe:animate-[reel-fill_var(--d)_linear]'
                          : 'w-0',
                    )}
                    style={{ '--d': `${end - c.at}s` } as React.CSSProperties}
                    key={i === active ? `on-${active}` : 'off'}
                  />
                </span>
                <span
                  className={cn(
                    'mt-2 block truncate text-xs/5 font-medium transition-colors',
                    i === active
                      ? 'text-foreground'
                      : 'text-muted-foreground group-hover:text-foreground',
                  )}
                >
                  {c.label}
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
