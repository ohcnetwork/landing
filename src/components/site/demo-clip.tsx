'use client'

import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

const defaultBase = '/releases/care-matcha'

export interface DemoClipProps {
  /** File name without extension: `<base>/<slug>.mp4` and `<slug>.jpg`. */
  slug: string
  /** Accessible description of what the clip shows. */
  label: string
  /** Folder holding the clips. Defaults to the CARE 3.1 demo clips. */
  base?: string
  /** Preload the clip (only for the first clip above the fold). */
  priority?: boolean
  className?: string
  toggleClassName?: string
  /** Drop the default styles, for callers that bring their own CSS. */
  unstyled?: boolean
}

/**
 * A muted, looping demo clip. It loads and plays only while on screen, and is
 * unloaded again when scrolled far away, so a page of many clips stays light
 * on phones (eager video crashed iPhone Safari tabs). With reduced motion it
 * shows the poster and waits for the viewer to press play.
 */
export function DemoClip({
  slug,
  label,
  base = defaultBase,
  priority = false,
  className,
  toggleClassName,
  unstyled = false,
}: DemoClipProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)
  const src = `${base}/${slug}.mp4`

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(motion.matches)

    const load = () => {
      if (!video.getAttribute('src')) video.src = src
    }
    const unload = () => {
      if (!video.getAttribute('src')) return
      video.pause()
      video.removeAttribute('src')
      video.load()
    }

    // Near the viewport: load, and play unless reduced motion is on.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          load()
          if (!motion.matches) void video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { rootMargin: '200px 0px' },
    )
    // Well off screen: drop the clip so its decoded frames are released.
    const far = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) unload()
      },
      { rootMargin: '150% 0px' },
    )
    near.observe(video)
    far.observe(video)
    return () => {
      near.disconnect()
      far.disconnect()
    }
  }, [src])

  function toggle() {
    const video = ref.current
    if (!video) return
    if (!video.getAttribute('src')) video.src = src
    if (video.paused) void video.play().catch(() => {})
    else video.pause()
  }

  return (
    <div
      className={cn(
        !unstyled &&
          'group/clip relative aspect-video overflow-hidden rounded-xl bg-muted',
        className,
      )}
    >
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload={priority ? 'auto' : 'none'}
        poster={`${base}/${slug}.jpg`}
        width={1280}
        height={720}
        aria-label={label}
        className={cn(!unstyled && 'block size-full object-cover')}
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
      />
      <button
        type="button"
        className={cn(
          !unstyled &&
            'absolute right-3 bottom-3 grid size-9 cursor-pointer place-items-center rounded-full bg-background text-foreground opacity-0 shadow-sm ring-1 ring-border transition-opacity group-hover/clip:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 data-visible:opacity-100',
          toggleClassName,
        )}
        data-visible={reducedMotion || !paused ? 'true' : undefined}
        onClick={toggle}
        aria-label={paused ? `Play ${label}` : `Pause ${label}`}
      >
        {paused ? (
          <Play size={16} fill="currentColor" aria-hidden="true" />
        ) : (
          <Pause size={16} fill="currentColor" aria-hidden="true" />
        )}
      </button>
    </div>
  )
}
