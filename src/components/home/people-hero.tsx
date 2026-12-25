'use client'

import { pauseClip, playMuted } from '@/components/site/play-muted'
import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

/**
 * The home page's full-bleed hero film: a 19-second silent reel of people
 * working with CARE today (a mountain road to a district hospital, nurses on
 * a ward, a TeleICU hub, a blood-pressure check and a lab in Ramgarh, a
 * family at home). Cut from GitHub's film about OHC and field footage from
 * Jharkhand. Phones in portrait get a 4:5 cut. Plays only while on screen;
 * with reduced motion it shows the poster and waits for play. The poster is
 * a present-day still (a patient on a district hospital ward, from GitHub’s
 * film) so the first thing anyone sees, or all they see when autoplay is
 * blocked, is CARE today rather than 2020.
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
    <>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="auto"
        poster="/home/today/hero-poster.webp"
        aria-label="From 2020 to today: the 2020 COVID-19 response team in Ernakulam standing together in PPE, health workers in PPE caring for a patient in the ICU, an oxygen tanker under police escort, the COVID-19 war room in Ernakulam, a volunteer taking calls, oxygen cylinders and a new oxygen ward, a jeep on a mountain road, women walking home by a river, Sadar Hospital Ramgarh with its registration desk and a medical officer, doctors and nurses at a TeleICU hub, a blood-pressure check, a palliative nurse on a home visit, a ward nurse, children in Ramgarh, and a family at home"
        className="absolute inset-0 h-full w-full object-cover object-[75%_50%] sm:object-center"
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
      >
        <source
          src="/home/today/today-reel-portrait.mp4"
          type="video/mp4"
          media="(max-width: 640px) and (orientation: portrait)"
        />
        <source
          src="/home/today/today-reel-960.mp4"
          type="video/mp4"
          media="(max-width: 1024px)"
        />
        <source src="/home/today/today-reel.mp4" type="video/mp4" />
      </video>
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
    </>
  )
}
