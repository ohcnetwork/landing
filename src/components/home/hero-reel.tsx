'use client'

import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { pauseClip, playMuted } from '@/components/site/play-muted'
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

/**
 * The home page hero: a reel of CARE 3.1's strongest screens in an app
 * window, with the current chapter named in the title bar and a progress
 * rail of chapters you can jump to. With reduced motion it shows the poster
 * and waits for play.
 */
export function HeroReel() {
  const ref = useRef<HTMLVideoElement>(null)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(true)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) playMuted(video)
      else pauseClip(video)
    })
    io.observe(video)
    return () => io.disconnect()
  }, [])

  function seek(i: number) {
    const video = ref.current
    if (!video) return
    video.currentTime = chapters[i].at + 0.05
    setActive(i)
    playMuted(video)
  }

  function toggle() {
    const video = ref.current
    if (!video) return
    if (video.paused) playMuted(video)
    else pauseClip(video)
  }

  return (
    <div className="relative">
      {/* Ambient glow behind the window */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-8 -top-10 -bottom-16 -z-10 rounded-[3rem] bg-[radial-gradient(60%_55%_at_50%_45%,var(--color-primary-300),transparent_70%)] opacity-40 blur-2xl dark:opacity-20"
      />
      <div className="overflow-hidden rounded-xl bg-card ring-1 ring-border">
        {/* Title bar */}
        <div className="flex h-10 items-center gap-3 border-b border-border bg-muted/60 px-3 sm:h-11 sm:px-4">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-[#ff5f57] sm:size-3" />
            <span className="size-2.5 rounded-full bg-[#febc2e] sm:size-3" />
            <span className="size-2.5 rounded-full bg-[#28c840] sm:size-3" />
          </div>
          <div className="mx-auto flex min-w-0 items-center gap-2 rounded-md bg-background px-3 py-1 text-xs/5 text-muted-foreground ring-1 ring-border sm:text-sm/5">
            <span className="hidden truncate sm:inline">care.ohc.network</span>
            <span className="hidden text-border sm:inline" aria-hidden="true">
              /
            </span>
            <span
              key={active}
              className="truncate font-medium text-foreground motion-safe:animate-[reel-in_400ms_ease-out]"
              aria-live="polite"
            >
              {chapters[active].label}
            </span>
          </div>
          <button
            type="button"
            data-clip-toggle
            onClick={toggle}
            className="grid size-7 cursor-pointer place-items-center rounded-full text-muted-foreground hover:bg-background hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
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
          ref={ref}
          muted
          loop
          playsInline
          preload="auto"
          poster="/home/hero-reel.jpg"
          width={1600}
          height={900}
          aria-label="A tour of CARE 3.1: a TeleICU workspace with a live bedside camera, Workspace Studio, the live bed board, ⌘K search, Filly the AI scribe, drug safety alerts and a mother and child clinic"
          className="block aspect-video w-full bg-muted object-cover"
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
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
      <ol className="mt-4 hidden gap-2 sm:flex" aria-label="Tour chapters">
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
