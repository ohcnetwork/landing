'use client'

import { ChevronLeft, ChevronRight, MapPin, Pause, Play } from 'lucide-react'
import { useState } from 'react'

import type { FieldScene } from '@/lib/field-media'
import { cn } from '@/lib/utils'
import { useVisibleVideo } from './use-visible-video'

const control =
  'grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-primary-50/60 bg-primary-950/45 text-primary-50 backdrop-blur-sm transition-colors hover:bg-primary-50 hover:text-primary-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-50'

function FieldVideo({
  scene,
  autoPlay,
}: {
  scene: FieldScene
  autoPlay: boolean
}) {
  const { videoProps, paused, toggle } = useVisibleVideo(autoPlay)
  return (
    <>
      <video
        {...videoProps}
        src={scene.video}
        poster={scene.image}
        aria-label={scene.alt}
        className="absolute inset-0 size-full object-cover motion-safe:animate-[reel-in_250ms_ease-out]"
      />
      <button
        type="button"
        onClick={toggle}
        className={cn(control, 'absolute top-4 right-4 sm:top-6 sm:right-6')}
        aria-label={`${paused ? 'Play' : 'Pause'} video from ${scene.location}`}
      >
        {paused ? (
          <Play className="size-4" fill="currentColor" aria-hidden="true" />
        ) : (
          <Pause className="size-4" fill="currentColor" aria-hidden="true" />
        )}
      </button>
    </>
  )
}

export function FieldGallery({
  scenes,
  compact = false,
  label = 'CARE in the field',
  className,
}: {
  compact?: boolean
  label?: string
  className?: string
  scenes: [FieldScene, ...FieldScene[]]
}) {
  const [index, setIndex] = useState(0)
  const scene = scenes[index]
  const multiple = scenes.length > 1

  return (
    <figure
      aria-label={multiple ? label : scene.location}
      className={cn(
        'relative aspect-4/3 w-full self-center overflow-hidden rounded-2xl bg-primary-950 sm:rounded-3xl',
        compact && 'aspect-video rounded-xl sm:rounded-xl',
        className,
      )}
    >
      {scene.video ? (
        <FieldVideo key={scene.video} scene={scene} autoPlay={!compact} />
      ) : (
        <img
          key={scene.image}
          src={scene.image}
          alt={scene.alt}
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover motion-safe:animate-[reel-in_250ms_ease-out]"
        />
      )}
      <figcaption
        className={cn(
          'absolute inset-x-0 bottom-0 flex items-center gap-2 bg-linear-to-t from-primary-950/95 via-primary-950/55 to-transparent px-4 pt-16 pb-4 text-primary-50 sm:px-6 sm:pb-6',
          compact && 'pointer-events-none pt-9 sm:px-4 sm:pb-4',
        )}
      >
        <span
          aria-live="polite"
          aria-atomic="true"
          className={cn(
            'mr-auto flex items-center gap-2 text-sm/5 font-medium',
            !compact && 'sm:text-base/6',
          )}
        >
          <MapPin className="size-5 shrink-0" aria-hidden="true" />
          <span>
            {multiple && (
              <span className="sr-only">
                Slide {index + 1} of {scenes.length}.{' '}
              </span>
            )}
            {scene.location}
          </span>
        </span>
        {multiple && (
          <>
            <button
              type="button"
              className={control}
              aria-label="Previous slide"
              onClick={() =>
                setIndex((index + scenes.length - 1) % scenes.length)
              }
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              className={control}
              aria-label="Next slide"
              onClick={() => setIndex((index + 1) % scenes.length)}
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </>
        )}
      </figcaption>
    </figure>
  )
}
