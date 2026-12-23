'use client'

import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

const sizes = {
  sm: 'size-10 rounded-lg p-1.5 text-base',
  md: 'size-12 rounded-xl p-2 text-lg',
  lg: 'size-16 rounded-2xl p-2.5 text-2xl',
  xl: 'size-20 rounded-2xl p-3 text-3xl sm:size-24',
} as const

/**
 * An app's icon on a white tile. If the image doesn't load, the tile shows
 * the app's initial instead of a broken image.
 */
export function AppIcon({
  src,
  name,
  size = 'md',
  className,
}: {
  src?: string
  name: string
  size?: keyof typeof sizes
  className?: string
}) {
  const ref = useRef<HTMLImageElement>(null)
  const [failed, setFailed] = useState(!src)

  // An image that failed before hydration never fires React's onError.
  useEffect(() => {
    const image = ref.current
    if (image?.complete && image.naturalWidth === 0) setFailed(true)
  }, [])

  return (
    <span
      className={cn(
        'flex shrink-0 items-center justify-center bg-white shadow-xs ring-1 ring-border',
        sizes[size],
        className,
      )}
    >
      {failed ? (
        <span
          aria-hidden="true"
          className="font-semibold text-primary-700 select-none"
        >
          {initial(name)}
        </span>
      ) : (
        <img
          ref={ref}
          src={src}
          alt=""
          className="size-full object-contain"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  )
}

/** "CARE Dental Chart" → "D": the first letter after a "CARE" prefix. */
function initial(name: string) {
  return (name.replace(/^care\s+/i, '').trim()[0] ?? '?').toUpperCase()
}
