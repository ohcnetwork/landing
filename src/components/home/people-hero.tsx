'use client'

import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

/**
 * The home page's full-bleed hero film: a 19-second silent reel of the
 * people who ran Kerala's COVID-19 response on CARE (a home video consult, a
 * helpline call, medicines being unpacked, a PPE team, a medical officer,
 * the district war room). Phones in portrait get a 4:5 cut. Plays only while
 * on screen; with reduced motion it shows the poster and waits for play.
 */
export function PeopleHeroFilm() {
  const ref = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(true)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void video.play().catch(() => {})
      else video.pause()
    })
    io.observe(video)
    return () => io.disconnect()
  }, [])

  function toggle() {
    const video = ref.current
    if (!video) return
    if (video.paused) void video.play().catch(() => {})
    else video.pause()
  }

  return (
    <>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="auto"
        poster="/home/people-reel.webp"
        aria-label="Health workers and volunteers during Kerala's COVID-19 response: a woman on a video consultation, a helpline volunteer on a call, medicines being unpacked, a coordinator on the phone, a health worker in PPE, a medical officer at her desk and the district war room"
        className="absolute inset-0 h-full w-full object-cover"
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
      >
        <source
          src="/home/people-reel-portrait.mp4"
          type="video/mp4"
          media="(max-width: 640px) and (orientation: portrait)"
        />
        <source
          src="/home/people-reel-960.mp4"
          type="video/mp4"
          media="(max-width: 1024px)"
        />
        <source src="/home/people-reel.mp4" type="video/mp4" />
      </video>
      <button
        type="button"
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
    </>
  )
}
