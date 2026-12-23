'use client'

import { useEffect, useRef } from 'react'

import { watchClip } from '@/components/site/watch-clip'

/**
 * An app's rendered README (see renderReadme). Its muted autoplay videos play
 * while on screen, and unload when far away, like the site's own clips.
 */
export function ReadmeBody({
  html,
  className,
}: {
  html: string
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const videos =
      ref.current?.querySelectorAll<HTMLVideoElement>('video[data-autoplay]') ??
      []
    const stops = Array.from(videos, (video) =>
      watchClip(video, video.getAttribute('src') ?? ''),
    )
    return () => stops.forEach((stop) => stop())
  }, [html])

  return (
    <div
      ref={ref}
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
