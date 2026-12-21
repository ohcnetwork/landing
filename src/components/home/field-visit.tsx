'use client'

import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from '@headlessui/react'
import { ArrowLeft, ArrowRight, Expand, Play, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { Container } from '@/components/site/container'
import { SectionHeader } from '@/components/site/section'
import { cn } from '@/lib/utils'

const visit = [
  {
    name: 'outpatients',
    title: 'In the outpatient department',
    alt: 'Four people discussing the outpatient workflow beside the registration counters at JNIMS.',
    layout: 'aspect-[13/9]',
  },
  {
    name: 'campus',
    title: 'Across campus',
    alt: 'The team walks across the campus in the afternoon sun and up the steps of the administration building.',
    duration: '0:08',
  },
  {
    name: 'laptop',
    title: 'Between meetings',
    alt: 'A team member sits under the trees with a CARE sticker on his laptop.',
  },
  {
    name: 'admin',
    title: 'The team in Imphal',
    alt: 'The visiting team gathers in front of the Jawaharlal Nehru Institute of Medical Sciences.',
    layout: 'aspect-square',
  },
  {
    name: 'obgyn',
    title: 'Obstetrics and gynaecology',
    alt: 'The team visits the high-dependency unit and sits down with doctors in the department.',
    duration: '0:08',
  },
  {
    name: 'discussion',
    title: 'Talking with the doctors',
    alt: 'Doctors and the CARE team meet around a table in the department.',
  },
  {
    name: 'hub',
    title: 'Inside the TeleICU hub',
    alt: 'Members of the team compare notes around a glass table in the TeleICU hub.',
    duration: '0:07',
  },
  {
    name: 'review',
    title: 'Questions at the CARE review',
    alt: 'The group arrives at the review hall, where a doctor raises a question during the presentation.',
    duration: '0:10',
  },
  {
    name: 'doctors',
    title: 'After the review',
    alt: 'The doctors and the visiting team pose for a photograph in the review hall.',
    layout: 'aspect-[1.9]',
  },
]

const control =
  'grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-current/25 transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-inherit'

function VisitViewer({
  initial,
  close,
}: {
  initial: number
  close: () => void
}) {
  const [current, setCurrent] = useState(initial)
  const item = visit[current]
  const src = `/field/imphal-${item.name}`

  function change(direction: number) {
    setCurrent((i) => (i + direction + visit.length) % visit.length)
  }

  return (
    <Dialog
      open
      onClose={close}
      className="relative z-[100]"
      onKeyDown={(event) => {
        if (event.target instanceof HTMLVideoElement) return
        if (event.key === 'ArrowLeft') change(-1)
        if (event.key === 'ArrowRight') change(1)
      }}
    >
      <DialogBackdrop className="fixed inset-0 bg-primary-950/95 backdrop-blur-lg" />
      <div className="fixed inset-0 grid place-items-center overflow-y-auto p-4">
        <DialogPanel className="w-full max-w-5xl text-primary-50">
          <div className="mb-3 flex items-center justify-between gap-4">
            <p className="text-sm font-medium">
              JNIMS, Imphal · 10–11 December 2026
            </p>
            <button
              className={control}
              onClick={close}
              aria-label="Close field notes"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          <div className="flex h-[min(75dvh,100dvh-12rem,135vw)] min-h-36 items-center justify-center">
            {item.duration ? (
              <video
                key={item.name}
                className="aspect-4/5 max-h-full max-w-full rounded-xl"
                controls
                autoPlay
                playsInline
                muted
                poster={`${src}.webp`}
                src={`${src}.mp4`}
                aria-label={item.alt}
              />
            ) : (
              <img
                key={item.name}
                className="max-h-full rounded-xl"
                src={`${src}.webp`}
                alt={item.alt}
              />
            )}
          </div>
          <div className="mt-4 flex items-center gap-2">
            <div aria-live="polite" aria-atomic="true" className="mr-auto">
              <p className="text-sm text-primary-200">
                {current + 1} of {visit.length}
              </p>
              <DialogTitle className="font-semibold sm:text-xl">
                {item.title}
              </DialogTitle>
            </div>
            <button
              className={control}
              onClick={() => change(-1)}
              aria-label="Previous field note"
            >
              <ArrowLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              className={control}
              onClick={() => change(1)}
              aria-label="Next field note"
            >
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  )
}

export function FieldVisit() {
  const strip = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  useEffect(() => {
    const rail = strip.current
    if (!rail) return
    const update = () => {
      setAtStart(rail.scrollLeft <= 1)
      setAtEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 1)
    }
    const observer = new ResizeObserver(update)
    observer.observe(rail)
    rail.addEventListener('scroll', update)
    return () => {
      observer.disconnect()
      rail.removeEventListener('scroll', update)
    }
  }, [])

  function move(direction: number) {
    const rail = strip.current
    if (rail)
      rail.scrollBy({
        left: direction * Math.min(rail.clientWidth * 0.75, 900),
      })
  }

  return (
    <section aria-labelledby="visit-title" className="py-14 sm:py-20">
      <Container>
        <div className="relative">
          <SectionHeader
            eyebrow="Field notes · 10–11 December 2026"
            title="Two days at JNIMS, Imphal"
            titleId="visit-title"
            titleClassName="pr-28"
          />
          <div className="absolute right-0 bottom-0 flex gap-2 text-primary-950">
            <button
              className={control}
              disabled={atStart}
              aria-label="Scroll field notes back"
              onClick={() => move(-1)}
            >
              <ArrowLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              className={control}
              disabled={atEnd}
              aria-label="Scroll field notes forward"
              onClick={() => move(1)}
            >
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
        <p className="mt-4 max-w-3xl text-lg/7 text-pretty text-muted-foreground">
          At the Jawaharlal Nehru Institute of Medical Sciences, our team walked
          through outpatient registration, visited the high-dependency unit and
          sat down with doctors to review CARE.
        </p>
      </Container>
      <div
        ref={strip}
        className="mt-5 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto overscroll-x-contain px-4 py-1 [scrollbar-width:none] motion-safe:scroll-smooth sm:mt-8 sm:scroll-px-6 sm:gap-4 sm:px-6 lg:scroll-px-[max(2rem,50%-38rem)] lg:px-[max(2rem,50%-38rem)]"
      >
        {visit.map((item, index) => (
          <button
            key={item.name}
            aria-haspopup="dialog"
            aria-label={`${item.duration ? 'Play video' : 'View photo'}, ${item.title}`}
            onClick={() => setSelected(index)}
            className={cn(
              'group relative h-[min(61vw,16rem)] max-w-[84vw] shrink-0 cursor-zoom-in snap-start overflow-hidden rounded-2xl bg-primary-950 text-left text-primary-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:h-80 xl:h-96',
              item.layout ?? 'aspect-4/5',
              item.duration && 'cursor-pointer',
            )}
          >
            <img
              loading="lazy"
              className="absolute inset-0 size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
              src={`/field/imphal-${item.name}.webp`}
              alt={item.alt}
            />
            <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-primary-950/95 to-transparent px-5 pt-16 pb-5 text-base/5 font-semibold text-pretty sm:text-lg/6">
              {item.title}
            </span>
            {item.duration ? (
              <span className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-primary-950/65 px-3 py-2 text-sm/4 font-semibold backdrop-blur-sm">
                <Play
                  className="size-3"
                  fill="currentColor"
                  aria-hidden="true"
                />
                {item.duration}
              </span>
            ) : (
              <span className="absolute top-4 right-4 rounded-full bg-primary-950/60 p-3 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="size-4" aria-hidden="true" />
              </span>
            )}
          </button>
        ))}
      </div>
      {selected !== null && (
        <VisitViewer initial={selected} close={() => setSelected(null)} />
      )}
    </section>
  )
}
