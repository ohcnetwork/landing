import { ChevronDown } from 'lucide-react'

import { cn } from '@/lib/utils'
import { FilmCover } from './film-cover'

interface Testimonial {
  img: string
  name: string
  title: string
  quote: string
}

const testimonials: Testimonial[] = [
  {
    img: '/testimonials/sandeep.jpg',
    name: 'Sandeep Singhal',
    title: 'Board Member, ACT Grants',
    quote:
      'With CARE, we hope every healthcare provider, whether government or private, across the world has access to the best and most relevant technology to scale delivery and improve health outcomes at the lowest cost.',
  },
  {
    img: '/testimonials/kyle_daigle.jpg',
    name: 'Kyle Daigle',
    title: 'COO, GitHub',
    quote:
      'The Open Healthcare Network in India is a powerful example of people coming together to advance human progress – solving the problems that matter.',
  },
  {
    img: '/testimonials/vinod_khosla.jpeg',
    name: 'Vinod Khosla',
    title: 'Founder, Khosla Ventures',
    quote:
      'Great work by @10BedICU in putting 200+ tele-ICUs in remote districts in India.',
  },
  {
    img: '/testimonials/srikanth_nadhamuni.png',
    name: 'Srikanth Nadhamuni',
    title: 'Founder CTO Aadhaar',
    quote:
      'One of the most active Open source contributor communities in India',
  },
  {
    img: '/testimonials/sreevas_sahasranam.jpeg',
    name: 'Sreevas Sahasranam',
    title: 'University of Glasgow',
    quote:
      'What a journey it has been for CARE from a COVID dashboard fully run by volunteers for a district in Kerala to this... phew!!! In a symbolic view, for me this feels almost like an unicorn valuation equivalent for social sector',
  },
  {
    img: '/testimonials/kai_chen.jpeg',
    name: 'Kai Chen',
    title: 'OpenAI',
    quote:
      'One of the coolest non-profits operating in the healthcare space just turned 4 - they bring advanced ICU care to places in rural India. Meeting and working with the team has been a major highlight of the past couple months :)',
  },
]

function Person({ t }: { t: Testimonial }) {
  return (
    <figcaption className="flex items-center gap-3">
      <img
        src={t.img}
        alt=""
        loading="lazy"
        className="size-10 shrink-0 rounded-full object-cover ring-1 ring-border"
      />
      <div className="min-w-0">
        <p className="text-sm/6 font-semibold text-foreground">{t.name}</p>
        <p className="text-sm/5 text-muted-foreground">{t.title}</p>
      </div>
    </figcaption>
  )
}

/**
 * Recognition for OHC and CARE: one featured quote and a masonry of the rest.
 * Quotes are reproduced as published; do not add new ones without a source.
 */
export function Testimonials({ className }: { className?: string }) {
  return (
    <div className={cn('space-y-6 lg:space-y-8', className)}>
      <figure className="grid items-center gap-7 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <FilmCover film="satya" />
        <div>
          <blockquote className="font-serif text-3xl/[1.16] tracking-tight text-pretty text-primary-950 sm:text-4xl/[1.15] xl:text-[2.65rem]/[1.15]">
            <p>
              “I had a chance to meet with the Open Healthcare Network folks.
              That’s a community that was born on GitHub. It’s fantastic to see
              what they’re doing.”
            </p>
          </blockquote>
          <div className="mt-6">
            <p className="text-lg font-semibold text-primary-950">
              Satya Nadella
            </p>
            <p className="text-muted-foreground">Chairman and CEO, Microsoft</p>
          </div>
        </div>
      </figure>
      <details className="group">
        <summary className="mx-auto flex w-fit cursor-pointer list-none items-center gap-2 rounded-md px-4 py-3 font-semibold text-primary hover:bg-primary-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">Read more testimonials</span>
          <span className="hidden group-open:inline">
            Show fewer testimonials
          </span>
          <ChevronDown
            className="size-4 transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <div className="mt-8 columns-1 gap-6 sm:columns-2 lg:columns-3 lg:gap-8">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="mb-6 break-inside-avoid rounded-xl border border-border bg-card p-6 shadow-xs lg:mb-8"
            >
              <blockquote className="text-base/7 text-pretty text-foreground">
                <p>“{t.quote}”</p>
              </blockquote>
              <div className="mt-5">
                <Person t={t} />
              </div>
            </figure>
          ))}
        </div>
      </details>
    </div>
  )
}
