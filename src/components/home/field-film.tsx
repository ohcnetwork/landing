'use client'

import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useState } from 'react'

import { Container } from '@/components/site/container'
import { useVisibleVideo } from '@/components/site/use-visible-video'
import { cn } from '@/lib/utils'

const scenes = [
  'Inside a TeleICU',
  'The road to hospital',
  'On the ward',
  'COVID-19 in Kerala',
  'A remote consultation',
  'The clinical team',
]

const secondsPerScene = 4
const control =
  'grid size-9 shrink-0 cursor-pointer sm:size-10 place-items-center rounded-full border border-primary-50/50 bg-primary-950/35 backdrop-blur-sm transition-colors hover:bg-primary-50 hover:text-primary-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-50'

export function FieldFilm() {
  const { videoProps, paused, toggle, play } = useVisibleVideo()
  const [time, setTime] = useState(0)
  const active = Math.min(Math.floor(time / secondsPerScene), scenes.length - 1)
  const title = scenes[active]

  function seek(direction: number) {
    const video = videoProps.ref.current
    if (!video) return
    const next = (active + direction + scenes.length) % scenes.length
    video.currentTime = next * secondsPerScene + 0.05
    setTime(video.currentTime)
    play()
  }

  return (
    <figure aria-label="Scenes from the field" className="absolute inset-0">
      <div className="absolute inset-x-0 top-0 h-[min(100vw,42rem)] md:h-full">
        <video
          {...videoProps}
          poster="/home/frontline.webp"
          aria-label="A clinician watches a remote ICU monitor, a vehicle crosses a mountain bridge, nurses visit the ward and teams coordinate care across hospitals."
          onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
          className="block size-full object-cover object-[65%_center]"
        >
          <source
            media="(max-width: 767px)"
            src="/home/frontline-mobile.mp4"
            type="video/mp4"
          />
          <source src="/home/frontline.mp4" type="video/mp4" />
        </video>
        <div className="absolute -inset-px bg-linear-to-b from-transparent from-20% via-primary-950/80 via-60% to-primary-950 to-92% md:bg-linear-to-r md:from-primary-950/95 md:from-0% md:via-primary-950/75 md:via-39% md:to-primary-950/5 md:to-73%" />
        <div className="absolute inset-x-0 bottom-0 hidden h-1/2 bg-linear-to-t from-primary-950/90 to-transparent md:block" />
      </div>
      <figcaption className="absolute inset-x-0 bottom-5 sm:bottom-8">
        <Container>
          <div className="flex flex-col gap-3 sm:gap-4 md:flex-row md:items-center md:justify-between md:gap-6 md:border-t md:border-primary-50/30 md:pt-6">
            <div className="flex items-center gap-2 md:gap-3">
              <p className="mr-auto flex items-center gap-2 text-sm/5 font-medium sm:text-base md:order-last md:ml-2">
                <span
                  aria-hidden="true"
                  className="shrink-0 text-xs font-semibold text-primary-200 tabular-nums sm:text-sm"
                >
                  {String(active + 1).padStart(2, '0')} /{' '}
                  {String(scenes.length).padStart(2, '0')}
                </span>
                <span className="hidden h-4 w-px bg-primary-50/35 sm:mx-1 sm:block" />
                {title}
              </p>
              <button
                type="button"
                className={control}
                aria-label="Previous field scene"
                onClick={() => seek(-1)}
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                className={control}
                aria-label={paused ? 'Play field video' : 'Pause field video'}
                onClick={toggle}
              >
                {paused ? (
                  <Play
                    className="size-4"
                    fill="currentColor"
                    aria-hidden="true"
                  />
                ) : (
                  <Pause
                    className="size-4"
                    fill="currentColor"
                    aria-hidden="true"
                  />
                )}
              </button>
              <button
                type="button"
                className={control}
                aria-label="Next field scene"
                onClick={() => seek(1)}
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>
            <div className="grid w-full max-w-md grid-cols-6 gap-1.5 sm:gap-2 md:w-[46%] md:max-w-[28rem]">
              {scenes.map((name, i) => (
                <button
                  type="button"
                  key={name}
                  onClick={() => seek(i - active)}
                  aria-label={`Show ${name}`}
                  aria-current={active === i ? 'true' : undefined}
                  className={cn(
                    'relative aspect-3/2 min-h-9 cursor-pointer overflow-hidden rounded-md bg-primary-950 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-50',
                    active === i
                      ? 'ring-2 ring-primary-200'
                      : 'opacity-70 ring-1 ring-primary-50/30 hover:opacity-100 focus-visible:opacity-100',
                  )}
                >
                  <img
                    src={`/field/scene-${i + 1}.webp`}
                    alt=""
                    className="absolute inset-0 size-full object-cover"
                  />
                  {active === i && (
                    <span
                      className="absolute inset-x-0 bottom-0 h-1 origin-left bg-primary-200 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-linear"
                      style={{
                        transform: `scaleX(${Math.min(1, time / secondsPerScene - i)})`,
                      }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </Container>
      </figcaption>
    </figure>
  )
}
