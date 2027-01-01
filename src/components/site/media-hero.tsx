'use client'

import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'
import { Container } from './container'
import { pauseClip, playMuted } from './play-muted'

export interface HeroSource {
  src: string
  /** A media query, such as `(max-width: 1024px)`. The last source has none. */
  media?: string
}

/**
 * The home page's full-bleed hero, for any page: a silent looping reel
 * behind the title, with a pause button. Without `sources` it shows the
 * poster as a still photo. The reel plays only while on
 * screen; with reduced motion it shows the poster and waits for play.
 *
 *   <MediaHero
 *     sources={[{ src: '/x-960.mp4', media: '(max-width: 1024px)' }, { src: '/x.mp4' }]}
 *     poster="/x.webp"
 *     label="What the reel shows, for screen readers"
 *     eyebrow="Showcases"
 *     title="CARE, on stage"
 *     accent="and on screen."
 *     lead="…"
 *     actions={<ButtonLink …/>}
 *   />
 */
export function MediaHero({
  sources = [],
  poster,
  position,
  aside = false,
  label,
  eyebrow,
  title,
  accent,
  lead,
  actions,
  children,
  titleId = 'hero-title',
  className,
}: {
  /** The reel. Leave out for a still photo hero. */
  sources?: HeroSource[]
  poster: string
  /** Tailwind object-position for the photo or reel, such as `object-[50%_30%]`. */
  position?: string
  /**
   * Keep a still photo clear of the title, so a group's faces stay visible:
   * to the right on wide screens and above the title on phones, fading into
   * the background.
   */
  aside?: boolean
  label: string
  eyebrow?: React.ReactNode
  title: React.ReactNode
  /** A second line in the brand colour. */
  accent?: React.ReactNode
  lead?: React.ReactNode
  actions?: React.ReactNode
  children?: React.ReactNode
  titleId?: string
  className?: string
}) {
  const ref = useRef<HTMLVideoElement>(null)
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

  function toggle() {
    const video = ref.current
    if (!video) return
    if (video.paused) playMuted(video)
    else pauseClip(video)
  }

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        'dark tone-ink relative isolate flex min-h-[calc(85svh-4rem)] items-end overflow-hidden bg-background text-foreground',
        className,
      )}
    >
      {sources.length > 0 ? (
        <video
          ref={ref}
          muted
          loop
          playsInline
          preload="auto"
          poster={poster}
          aria-label={label}
          className={cn(
            'absolute inset-0 -z-10 h-full w-full object-cover',
            position,
          )}
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
        >
          {sources.map((s) => (
            <source key={s.src} src={s.src} type="video/mp4" media={s.media} />
          ))}
        </video>
      ) : (
        <img
          src={poster}
          alt={label}
          fetchPriority="high"
          decoding="async"
          className={cn(
            'absolute inset-0 -z-10 h-full w-full object-cover',
            aside && 'h-[62%] lg:left-auto lg:h-full lg:w-[72%]',
            position,
          )}
        />
      )}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-background/90 via-background/25 to-transparent',
          aside &&
            'from-background from-[42%] via-background/70 via-[53%] to-[72%] lg:from-background/60 lg:from-0% lg:via-transparent lg:via-50% lg:to-100%',
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-background/80 via-background/30 to-transparent',
          aside &&
            'hidden lg:block lg:from-background lg:from-[28%] lg:via-background/40 lg:via-[46%] lg:to-[64%]',
        )}
      />
      <Container
        className={cn(
          'relative pt-40 pb-16 sm:pb-20 lg:pb-24',
          aside && 'pt-64 sm:pt-72 lg:pt-40',
        )}
      >
        {eyebrow ? (
          <p className="text-sm/6 font-semibold text-primary">{eyebrow}</p>
        ) : null}
        <h1
          id={titleId}
          className="mt-4 max-w-3xl text-[2.75rem]/[1.02] font-bold tracking-[-0.035em] text-balance sm:text-6xl/[1] lg:text-7xl/[1]"
        >
          {title}
          {accent ? <span className="block text-primary">{accent}</span> : null}
        </h1>
        {lead ? (
          <p className="mt-6 max-w-xl text-lg/8 text-pretty text-muted-foreground sm:text-xl/8">
            {lead}
          </p>
        ) : null}
        {actions ? (
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">{actions}</div>
        ) : null}
        {children}
      </Container>
      {sources.length > 0 ? (
        <button
          type="button"
          data-clip-toggle
          onClick={toggle}
          className="absolute right-4 bottom-4 z-10 grid size-10 cursor-pointer place-items-center rounded-full bg-background/60 text-foreground ring-1 ring-strong-border backdrop-blur transition-colors hover:bg-background/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:right-6 sm:bottom-6 lg:right-8 lg:bottom-8"
          aria-label={paused ? 'Play the film' : 'Pause the film'}
        >
          {paused ? (
            <Play size={16} fill="currentColor" aria-hidden="true" />
          ) : (
            <Pause size={16} fill="currentColor" aria-hidden="true" />
          )}
        </button>
      ) : null}
    </section>
  )
}
