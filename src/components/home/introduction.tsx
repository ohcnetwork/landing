import { ArrowRight, Play } from 'lucide-react'

import { Link } from '@/components/link'
import { Container } from '@/components/site'

import { FieldFilm } from './field-film'
import { FilmButton } from './film-button'

const stats = [
  { value: '193M', label: 'People covered' },
  { value: '3,456', label: 'Facilities using CARE' },
  { value: '4.7M', label: 'Patient care records' },
  { value: '16', label: 'Live deployments' },
]

export function Introduction() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-primary-950 text-inverse-foreground">
        <Container className="pointer-events-none relative z-10 pt-[min(55vw,23rem)] pb-32 min-[440px]:pb-36 sm:pb-44 md:pt-16 md:pb-40 lg:pt-20 lg:pb-44">
          <div className="pointer-events-auto max-w-xl md:w-[56%] lg:max-w-2xl">
            <p className="flex items-center gap-3 text-sm font-semibold text-primary-100 lg:text-base">
              <span
                aria-hidden="true"
                className="h-px w-7 bg-primary-200 sm:w-10"
              />
              Open Healthcare Network Foundation
            </p>
            <h1 className="mt-5 text-[clamp(2.4rem,12.5vw,5rem)]/[0.98] font-semibold tracking-[-0.045em] sm:mt-6 md:text-[clamp(3.375rem,6.45vw,6rem)]">
              Healthcare, built
              <br />
              <em className="font-serif font-normal tracking-[-0.045em] text-primary-200">
                in the open.
              </em>
            </h1>
            <p className="mt-5 max-w-lg text-base/6 text-pretty text-primary-50 sm:text-lg/7 lg:mt-7 lg:text-xl/8">
              We bring clinicians, developers and public health teams together
              to build CARE, open-source software for hospitals, clinics and
              home visits.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3 min-[390px]:gap-5 sm:mt-8 sm:gap-8">
              <FilmButton
                film="story"
                label="Watch our film, 4 minutes 31 seconds"
                className="group inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full bg-primary-100 px-3 text-sm font-semibold text-primary-950 transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-50 min-[390px]:px-4 sm:h-14 sm:px-6 sm:text-base"
              >
                <Play
                  className="size-4 fill-current transition-transform group-hover:scale-110"
                  aria-hidden="true"
                />
                Watch our film
                <span className="hidden border-l border-primary-950/20 pl-2.5 text-xs font-medium tabular-nums min-[355px]:inline sm:text-sm">
                  4:31
                </span>
              </FilmButton>
              <Link
                href="/product/care-core"
                className="group inline-flex items-center gap-2 rounded-sm py-3 text-sm font-semibold hover:text-primary-200 focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-base"
              >
                Explore CARE
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-1 sm:size-5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </Container>
        <FieldFilm />
      </section>

      <section aria-label="CARE in numbers">
        <Container className="py-9 lg:pt-10">
          <dl className="grid grid-cols-2 gap-y-7 md:grid-cols-4">
            {stats.map(({ value, label }) => (
              <div
                key={label}
                className="flex flex-col-reverse items-center justify-end gap-1 text-center even:border-l md:not-first:border-l"
              >
                <dt className="text-sm/5 font-medium text-muted-foreground lg:text-base/6">
                  {label}
                </dt>
                <dd className="text-4xl font-semibold tracking-[-0.05em] text-primary-950 sm:text-5xl lg:text-[3.25rem]/[1]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm/6 text-soft-foreground">
            <span>
              <a
                href="https://metrics.ohc.network"
                className="underline decoration-strong-border underline-offset-4 hover:text-primary"
              >
                metrics.ohc.network
              </a>{' '}
              · 3 December 2026
            </span>
            <Link
              href="/impact"
              className="group inline-flex items-center gap-1 font-semibold text-primary hover:underline hover:underline-offset-4"
            >
              See our impact{' '}
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
