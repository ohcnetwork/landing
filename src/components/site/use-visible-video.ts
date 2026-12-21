'use client'

import { useEffect, useRef, useState } from 'react'

/** Start a muted loop in view, preserving a manual pause when scrolling back. */
export function useVisibleVideo(autoPlay = true) {
  const ref = useRef<HTMLVideoElement>(null)
  const userPaused = useRef(!autoPlay)
  const [paused, setPaused] = useState(true)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    const update = () => {
      if (!visible || motion.matches) video.pause()
      else if (!userPaused.current) void video.play().catch(() => {})
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(video)
    motion.addEventListener('change', update)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', update)
    }
  }, [])

  function play() {
    userPaused.current = false
    void ref.current?.play().catch(() => {})
  }

  function toggle() {
    const video = ref.current
    if (!video) return
    if (video.paused) play()
    else {
      userPaused.current = true
      video.pause()
    }
  }

  return {
    paused,
    toggle,
    play,
    videoProps: {
      ref,
      muted: true,
      loop: true,
      playsInline: true,
      preload: 'none',
      onPlay: () => setPaused(false),
      onPause: () => setPaused(true),
    },
  }
}
