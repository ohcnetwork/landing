'use client'

import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import styles from './page.module.css'

const assets = '/releases/care-matcha'

// A muted, looping demo clip. It loads and plays only while on screen, and is
// unloaded again when scrolled away, so a page of ~40 clips stays light on
// phones. With reduced motion it waits for the viewer to press play.
export function Clip({
  slug,
  label,
  priority = false,
}: {
  slug: string
  label: string
  priority?: boolean
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(motion.matches)

    const load = () => {
      if (!video.getAttribute('src')) video.src = `${assets}/${slug}.mp4`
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
  }, [slug])

  function toggle() {
    const video = ref.current
    if (!video) return
    if (!video.getAttribute('src')) video.src = `${assets}/${slug}.mp4`
    if (video.paused) void video.play().catch(() => {})
    else video.pause()
  }

  return (
    <div className={styles.clip}>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload={priority ? 'auto' : 'none'}
        poster={`${assets}/${slug}.jpg`}
        width={1280}
        height={720}
        aria-label={label}
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
      />
      <button
        type="button"
        className={styles.clipToggle}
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
