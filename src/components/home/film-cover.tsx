import { Play } from 'lucide-react'

import { cn } from '@/lib/utils'
import { FilmButton } from './film-button'

const covers = {
  story: {
    image: '/home/family.webp',
    alt: 'A family together outside their home',
    label: 'Watch the story of Open Healthcare Network from the beginning',
    action: 'Watch the film',
    duration: '4:31',
  },
  satya: {
    image: '/home/satya.webp',
    alt: 'Satya Nadella speaking on stage',
    label: 'Watch Satya Nadella on Open Healthcare Network, 33 seconds',
    action: 'Watch Satya Nadella',
    duration: '0:33',
  },
}

export function FilmCover({ film }: { film: keyof typeof covers }) {
  const cover = covers[film]
  return (
    <FilmButton
      film={film}
      label={cover.label}
      className={cn(
        'group relative block w-full cursor-pointer overflow-hidden rounded-2xl bg-primary-950 text-primary-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500',
        film === 'story' ? 'aspect-[1.65]' : 'aspect-video',
      )}
    >
      <img
        src={cover.image}
        alt={cover.alt}
        loading="lazy"
        className="absolute inset-0 size-full object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105"
      />
      <span className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-linear-to-t from-primary-950/95 to-transparent px-5 pt-14 pb-4 text-sm font-semibold sm:px-7 sm:pt-24 sm:pb-7 sm:text-base">
        <span className="grid size-10 place-items-center rounded-full bg-primary-50 text-primary-950 transition-transform group-hover:scale-105 sm:size-14">
          <Play className="size-4 fill-current sm:size-5" aria-hidden="true" />
        </span>
        {cover.action}
        <span className="ml-auto text-sm font-medium tabular-nums">
          {cover.duration}
        </span>
      </span>
    </FilmButton>
  )
}
