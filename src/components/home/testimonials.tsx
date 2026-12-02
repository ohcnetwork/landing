import { Quote } from 'lucide-react'

import { cn } from '@/lib/utils'

interface Testimonial {
  img: string
  name: string
  title: string
  quote: string
}

const featured: Testimonial = {
  img: '/testimonials/sandeep.jpg',
  name: 'Sandeep Singhal',
  title: 'Board Member, ACT Grants',
  quote:
    'With CARE, we hope every healthcare provider, whether government or private, across the world has access to the best and most relevant technology to scale delivery and improve health outcomes at the lowest cost.',
}

const testimonials: Testimonial[] = [
  {
    img: '/testimonials/kyle_daigle.jpg',
    name: 'Kyle Daigle',
    title: 'COO, GitHub',
    quote:
      'The Open Healthcare Network in India is a powerful example of people coming together to advance human progress – solving the problems that matter.',
  },
  {
    img: '/testimonials/satya_nadella.jpg',
    name: 'Satya Nadella',
    title: 'CEO, Microsoft',
    quote:
      'I had a chance to meet with the Open Healthcare Network, its fantastic to see what they are doing.',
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

function Person({ t, size = 'sm' }: { t: Testimonial; size?: 'sm' | 'lg' }) {
  return (
    <figcaption className="flex items-center gap-3">
      <img
        src={t.img}
        alt=""
        loading="lazy"
        className={cn(
          'shrink-0 rounded-full object-cover ring-1 ring-border',
          size === 'lg' ? 'size-12' : 'size-10',
        )}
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
    <div className={cn('grid gap-6 lg:grid-cols-12 lg:gap-8', className)}>
      <figure className="relative flex flex-col self-start overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-10 lg:sticky lg:top-28 lg:col-span-5">
        <Quote
          className="size-8 text-primary-300"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <blockquote className="mt-6 text-xl/8 font-medium tracking-tight text-pretty text-foreground sm:text-2xl/9">
          <p>{featured.quote}</p>
        </blockquote>
        <div className="mt-10">
          <Person t={featured} size="lg" />
        </div>
      </figure>
      <div className="columns-1 gap-6 sm:columns-2 lg:col-span-7 lg:gap-8">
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
