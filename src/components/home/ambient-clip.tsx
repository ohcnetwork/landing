'use client'

import { useEffect, useRef } from 'react'

import { watchClip } from '@/components/site/watch-clip'
import { cn } from '@/lib/utils'

/**
 * A short, silent, looping field clip used like a photograph. It loads only
 * near the viewport and unloads when far away (see watchClip). With reduced
 * motion it stays on its poster.
 */
export function AmbientClip({
  src,
  poster,
  label,
  className,
}: {
  src: string
  poster: string
  label: string
  className?: string
}) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    return watchClip(video, src)
  }, [src])

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-label={label}
      width={1280}
      height={720}
      className={cn('block h-full w-full object-cover', className)}
    />
  )
}
