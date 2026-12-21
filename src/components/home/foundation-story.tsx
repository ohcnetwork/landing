import { Section, SectionHeader } from '@/components/site'
import { Play } from 'lucide-react'

import { FilmButton } from './film-button'
import { FilmCover } from './film-cover'

const chapters = [
  {
    start: 53.9,
    time: '0:54',
    title: 'A specialist joins the local ICU team',
    image: 'teleicu',
  },
  {
    start: 172.2,
    time: '2:52',
    title: 'A doctor’s request becomes a fix in a week',
    image: 'athul',
  },
  {
    start: 245.2,
    time: '4:05',
    title: 'A family speaks about their local ICU',
    image: 'at-home',
  },
]

export function FoundationStory() {
  return (
    <Section
      aria-labelledby="story-title"
      spacing="none"
      containerClassName="pb-16 sm:pb-24"
    >
      <div className="grid items-center gap-8 border-t border-border pt-12 lg:grid-cols-[1.32fr_1fr] lg:gap-x-14 lg:gap-y-6 lg:pt-16">
        <div className="lg:col-start-2 lg:self-end">
          <SectionHeader
            eyebrow="The story of Open Healthcare Network"
            titleId="story-title"
            title="What a local ICU means to a family"
            lead="A mountain road can put the nearest specialist hours away. With CARE, a doctor in another hospital can join rounds and review a patient’s vital signs with the nurse at the bedside."
          />
        </div>
        <figure className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <FilmCover film="story" />
          <figcaption className="mt-3 flex justify-between gap-5 text-sm text-muted-foreground">
            <span>Adapted from GitHub’s film about OHC</span>
            <span>2024</span>
          </figcaption>
        </figure>
        <div className="lg:col-start-2 lg:self-start">
          <Chapters />
        </div>
      </div>
    </Section>
  )
}

function Chapters() {
  return (
    <ol
      aria-label="Film chapters"
      className="divide-y divide-border border-y border-border"
    >
      {chapters.map(({ title, time, start, image }) => (
        <li key={time}>
          <FilmButton
            film="story"
            start={start}
            label={`Play from ${time}, ${title}`}
            className="group flex w-full cursor-pointer items-center gap-3 rounded-sm py-3 text-left hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:gap-4"
          >
            <span className="relative grid aspect-video w-20 shrink-0 place-items-center overflow-hidden rounded-lg bg-primary-950 sm:w-24">
              <img
                src={`/home/${image}.webp`}
                className="absolute inset-0 size-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-110"
                alt=""
                loading="lazy"
              />
              <Play
                className="absolute bottom-1 left-1 size-5 rounded-full bg-primary-950/70 fill-current p-1 text-primary-50"
                aria-hidden="true"
              />
            </span>
            <span className="text-sm/5 font-semibold text-pretty sm:text-base/5">
              {title}
            </span>
            <span className="ml-auto text-sm font-medium text-muted-foreground tabular-nums">
              {time}
            </span>
          </FilmButton>
        </li>
      ))}
    </ol>
  )
}
