import { Quote } from 'lucide-react'

import { cn } from '@/lib/utils'

interface Testimonial {
  img: string
  name: string
  title: string
  quote: string
}

const featured: Testimonial = {
  img: '/testimonials/satya_nadella.jpg',
  name: 'Satya Nadella',
  title: 'Chairman and CEO, Microsoft',
  quote:
    'I had a chance to meet with the Open Healthcare Network, its fantastic to see what they are doing.',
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
export function Testimonials({
  className,
  showFeatured = true,
}: {
  className?: string
  /** Hide the featured quote, for pages that show it another way. */
  showFeatured?: boolean
}) {
  return (
    <div className={cn('space-y-6 lg:space-y-8', className)}>
      {showFeatured && (
        <figure className="relative overflow-hidden rounded-3xl bg-primary-950 px-6 py-10 text-white shadow-xl sm:px-12 sm:py-14 lg:px-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -right-24 size-[28rem] rounded-full bg-primary-500/25 blur-3xl"
          />
          <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <img
              src={featured.img}
              alt={featured.name}
              className="size-28 rounded-2xl object-cover object-top ring-1 ring-white/15 sm:size-36 lg:col-span-3 lg:aspect-square lg:size-auto lg:w-full"
            />
            <div className="lg:col-span-9">
              <Quote
                className="size-10 text-primary-300"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <blockquote className="mt-6 text-3xl/tight font-semibold tracking-tight text-balance sm:text-4xl/tight lg:text-5xl/tight">
                <p>{featured.quote}</p>
              </blockquote>
              <figcaption className="mt-8">
                <p className="text-lg/7 font-semibold">{featured.name}</p>
                <p className="text-base/7 text-primary-200">{featured.title}</p>
              </figcaption>
            </div>
          </div>
        </figure>
      )}
      <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 lg:gap-8">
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
    </div>
  )
}
