import dayjs from 'dayjs'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'

import { AmbientClip } from '@/components/home/ambient-clip'
import { FieldPhoto } from '@/components/home/field-photo'
import { FilmPlayer } from '@/components/home/film-player'
import { PeopleHeroFilm } from '@/components/home/people-hero'
import { SupporterLogos } from '@/components/home/supporter-logos'
import { Testimonials } from '@/components/home/testimonials'
import { Link } from '@/components/link'
import {
  ButtonLink,
  Container,
  CtaBand,
  Section,
  SectionHeader,
} from '@/components/site'
import { getFeaturedPosts } from '@/lib/blog'
import type { FieldPhotoName } from '@/lib/field-photos'
import {
  siteOpenGraph,
  siteShareImage,
  siteTwitter,
} from '@/lib/share-metadata'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Open Healthcare Network Foundation - Open Health Infrastructure',
  description:
    'CARE was built with the nurses, doctors, volunteers and district officers who ran Kerala’s COVID-19 response. Today the open-source, MIT-licensed Digital Public Good runs across 16 deployments covering 193 million people.',
  keywords:
    'Open Healthcare Network Foundation, CARE, CARE 3.1, Digital Public Goods, open source health infrastructure, healthcare DPI, EMR, HMIS, FHIR R5, MIT license, ABDM, TeleICU, CoronaSafe',
  alternates: { canonical: '/' },
  openGraph: {
    ...siteOpenGraph,
    url: '/',
    title: 'Open Healthcare Network Foundation - Open Health Infrastructure',
    description:
      'Open-source health infrastructure, built with the people who deliver care. CARE 3.1 Matcha is out now.',
    images: [siteShareImage],
  },
  twitter: {
    ...siteTwitter,
    title: 'Open Healthcare Network Foundation - Open Health Infrastructure',
    description:
      'Open-source health infrastructure, built with the people who deliver care. CARE 3.1 Matcha is out now.',
    images: ['/og/ohc-landing-cover.png'],
  },
}

const linkClass =
  'group inline-flex items-center gap-1 rounded-sm font-semibold text-primary hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'

/* ---------------------------------------------------------------- content */

const faces: { photo: FieldPhotoName; role: string }[] = [
  { photo: 'help-desk', role: 'Help desk' },
  { photo: 'rapid-response-team', role: 'Rapid response team' },
  { photo: 'volunteer-laptop', role: 'Helpline volunteers' },
  { photo: 'ambulance-handover', role: '108 ambulance crew' },
  { photo: 'triage-team', role: 'Triage team' },
]

type Chapter = {
  step: string
  kicker: string
  title: string
  text: string
  media:
    | { kind: 'photo'; name: FieldPhotoName }
    | { kind: 'clip'; src: string; poster: string; label: string }
  inset?: FieldPhotoName
  caption: string
}

const chapters: Chapter[] = [
  {
    step: '01',
    kicker: 'The call',
    title: 'A volunteer picks up the phone',
    text: 'Families called the district helpline. Volunteers in a school turned control room logged symptoms and oxygen levels straight into CARE, so every request became a patient record the whole district could see.',
    media: { kind: 'photo', name: 'volunteer-laptop' },
    inset: 'control-room-desks',
    caption: 'Temporary control room, Ernakulam',
  },
  {
    step: '02',
    kicker: 'The war room',
    title: 'Officers see every bed and every cylinder',
    text: 'In the district war room, doctors and officers watched beds, oxygen stock and ambulance requests update live, and decided where each patient should go next.',
    media: {
      kind: 'clip',
      src: '/home/war-room-loop.mp4',
      poster: '/home/war-room-loop.webp',
      label: 'Staff at work in the district oxygen war room',
    },
    inset: 'oxygen-dashboard',
    caption: 'Oxygen war room, Ernakulam',
  },
  {
    step: '03',
    kicker: 'The road',
    title: 'Oxygen moves before it runs out',
    text: 'CARE tracked burn rates and time-to-empty for every hospital, so tankers could be routed to where oxygen would run out first, not to whoever called loudest.',
    media: { kind: 'photo', name: 'oxygen-tankers' },
    inset: 'oxygen-road',
    caption: 'Oxygen transport, Ernakulam',
  },
  {
    step: '04',
    kicker: 'The bedside',
    title: 'The team at the door already knows the patient',
    text: 'When the ambulance arrives, the triage team has the patient’s history, vitals and referral in hand. Shifting, admission and discharge all land on the same record.',
    media: { kind: 'photo', name: 'triage-team' },
    inset: 'ward-corridor',
    caption: 'Triage, Ernakulam',
  },
  {
    step: '05',
    kicker: 'The ward',
    title: 'New wards open in weeks, not months',
    text: 'Schools and halls became oxygen wards. Because CARE was open source and already running, each new centre went live on day one with its beds, staff and stock in the system.',
    media: { kind: 'photo', name: 'oxygen-beds' },
    inset: 'oxygen-lines',
    caption: 'First-line treatment centre, Ernakulam',
  },
]

const todayStats = [
  { value: '193M', label: 'people covered by live deployments' },
  { value: '16', label: 'live deployments' },
  { value: '3,456', label: 'facilities running CARE' },
  { value: '4.7M', label: 'patient-care records' },
]

const films = [
  {
    src: '/films/war-room-film.mp4',
    poster: '/films/war-room-film.webp',
    title:
      'How Ernakulam ran its COVID-19 war room on free and open-source tools',
    duration: '5:17',
  },
  {
    src: '/films/volunteers-film.mp4',
    poster: '/films/volunteers-film.webp',
    title: 'The volunteers behind the district helpline',
    duration: '1:32',
  },
  {
    src: '/films/field-hospital-film.mp4',
    poster: '/films/field-hospital-film.webp',
    title: 'Building a 1,500-bed oxygen treatment centre',
    duration: '1:00',
  },
]

const careToday = [
  {
    href: '/solutions/hospital-management',
    title: 'Hospitals',
    text: 'Registration to discharge on one record: admissions, beds, orders, pharmacy and billing.',
  },
  {
    href: '/solutions/emergency-critical-care',
    title: 'Emergency and ICU',
    text: 'Triage, resuscitation and critical care workspaces built for the bedside.',
  },
  {
    href: '/solutions/teleicu',
    title: 'TeleICU',
    text: 'Specialists rounding on district ICUs through live cameras and monitors.',
  },
  {
    href: '/solutions/palliative-care',
    title: 'Palliative and home care',
    text: 'Nurses visiting patients at home, with the history in their hands.',
  },
  {
    href: '/solutions/mother-child-health',
    title: 'Mothers and children',
    text: 'Antenatal visits, growth charts and immunizations, scheduled from policy.',
  },
  {
    href: '/solutions/care-clinics',
    title: 'Clinics',
    text: 'Free clinic software that runs on your own computer, on Mac and Windows.',
  },
]

const gallery: {
  photo: FieldPhotoName
  caption: string
  className: string
  sizes: string
}[] = [
  {
    photo: 'phc-gate',
    caption: 'A panchayat family health centre, Thuravoor',
    className: 'sm:row-span-2',
    sizes: '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
  },
  {
    photo: 'war-room',
    caption: 'The district war room, watching beds and oxygen live',
    className: 'lg:col-span-2',
    sizes: '(min-width: 1024px) 66vw, (min-width: 640px) 50vw, 100vw',
  },
  {
    photo: 'isolation-ward',
    caption: 'An isolation ward, signposted in Malayalam and English',
    className: '',
    sizes: '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
  },
  {
    photo: 'control-room',
    caption: 'A school classroom turned control room',
    className: '',
    sizes: '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
  },
  {
    photo: 'phc-ambulance',
    caption: 'Ready at the door of a primary health centre',
    className: '',
    sizes: '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
  },
  {
    photo: 'field-hospital-build',
    caption: 'A 1,000-bed centre being built',
    className: 'lg:col-span-2',
    sizes: '(min-width: 1024px) 66vw, (min-width: 640px) 50vw, 100vw',
  },
]

const waysIn = [
  {
    title: 'Governments',
    text: 'Own, adapt and run health infrastructure locally.',
    href: '/contact',
  },
  {
    title: 'Clinicians',
    text: 'Shape the workflows, forms and safety checks you use.',
    href: '/ecosystem/clinicians',
  },
  {
    title: 'Developers',
    text: 'Build open-source software that is used in the field.',
    href: '/developers',
  },
  {
    title: 'Funders',
    text: 'Back the shared core that every deployment builds on.',
    href: '/support',
  },
]

/* -------------------------------------------------------------- sections */

function ChapterMedia({ chapter, flip }: { chapter: Chapter; flip: boolean }) {
  const { media } = chapter
  return (
    <figure className="relative">
      <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted shadow-xl ring-1 ring-border sm:aspect-[3/2]">
        {media.kind === 'photo' ? (
          <FieldPhoto
            name={media.name}
            sizes="(min-width: 1024px) 58vw, 100vw"
          />
        ) : (
          <AmbientClip
            src={media.src}
            poster={media.poster}
            label={media.label}
          />
        )}
      </div>
      {chapter.inset && (
        <div
          className={cn(
            'absolute -bottom-8 hidden aspect-[3/2] w-2/5 overflow-hidden rounded-xl shadow-2xl ring-4 ring-soft-background sm:block lg:-bottom-10',
            flip ? '-left-4 lg:-left-8' : '-right-4 lg:-right-8',
          )}
        >
          <FieldPhoto
            name={chapter.inset}
            sizes="(min-width: 1024px) 24vw, 40vw"
          />
        </div>
      )}
      <figcaption
        className={cn(
          'mt-3 text-sm/6 text-muted-foreground',
          flip ? 'sm:text-right' : 'sm:text-left',
          chapter.inset && 'sm:mt-12 lg:mt-14',
        )}
      >
        {chapter.caption}, 2021
      </figcaption>
    </figure>
  )
}

export default function Home() {
  const posts = getFeaturedPosts(3)
  return (
    <main>
      {/* 1. Hero: the people, full bleed */}
      <section
        aria-labelledby="hero-title"
        className="dark tone-ink relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden bg-background text-foreground"
      >
        <PeopleHeroFilm />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/80 via-background/30 to-transparent"
        />
        <Container className="relative pt-40 pb-16 sm:pb-20 lg:pb-24">
          <Link
            href="/releases/care-matcha"
            className="group inline-flex items-center gap-2 rounded-full bg-background/50 py-1 pr-3 pl-1 text-sm/6 font-medium text-foreground ring-1 ring-strong-border backdrop-blur transition-colors hover:bg-background/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">
              New
            </span>
            CARE 3.1 Matcha is here
            <ArrowRight
              className="size-4 text-primary transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          <h1
            id="hero-title"
            className="mt-6 max-w-3xl text-[2.75rem]/[1.02] font-bold tracking-[-0.035em] text-balance sm:text-6xl/[1] lg:text-7xl/[1]"
          >
            Health care is people.
            <span className="block text-primary">
              We build the tools they run on.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg/8 text-pretty text-muted-foreground sm:text-xl/8">
            CARE was built in 2020 with the nurses, doctors, volunteers and
            district officers of Kerala’s COVID-19 response. Today the same
            open-source platform runs across 16 deployments covering 193 million
            people.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#their-story" size="xl">
              See how it began
            </ButtonLink>
            <ButtonLink href="/product/care-core" variant="outline" size="xl">
              Explore CARE
            </ButtonLink>
          </div>
          <p className="mt-12 text-xs/5 font-medium tracking-wide text-soft-foreground uppercase">
            Filmed in Ernakulam, Kerala, 2021
          </p>
        </Container>
      </section>

      {/* 2. The people */}
      <Section aria-labelledby="people-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:pt-8">
            <h2
              id="people-title"
              data-reveal=""
              className="text-3xl/tight font-semibold tracking-tight text-balance text-foreground sm:text-5xl/[1.08]"
            >
              Care doesn’t happen in software. It happens at a help desk, on a
              midnight phone call, at an ambulance door.
            </h2>
            <p
              data-reveal=""
              className="mt-6 text-lg/8 text-pretty text-muted-foreground"
            >
              The people in these photographs are the reason CARE exists. They
              told us what they needed, tested it on the job and asked for more.
              Open Healthcare Network Foundation keeps that software open, so
              anyone who does this work can use it, for free, forever.
            </p>
            <div data-reveal="" className="mt-8">
              <Link href="/about" className={cn(linkClass, 'text-base')}>
                About the foundation
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
          <ul
            data-reveal-children=""
            className="grid auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:grid-cols-3 sm:gap-4 lg:col-span-7 lg:auto-rows-[15rem]"
          >
            {faces.map((face, i) => (
              <li
                key={face.photo}
                className={cn(
                  'group relative overflow-hidden rounded-2xl bg-muted',
                  i === 0 && 'row-span-2',
                )}
              >
                <FieldPhoto
                  name={face.photo}
                  sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                  className={cn(
                    'transition-transform duration-700 group-hover:scale-[1.03]',
                    face.photo === 'help-desk' && 'object-[50%_40%]',
                  )}
                />
                <span className="dark tone-ink absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/80 to-transparent px-3 pt-10 pb-3 text-sm/5 font-semibold text-foreground">
                  {face.role}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 3. Their story, chapter by chapter */}
      <Section
        tone="muted"
        id="their-story"
        aria-labelledby="story-title"
        className="scroll-mt-16"
      >
        <SectionHeader
          eyebrow="Kerala, 2021"
          titleId="story-title"
          title="One patient, five teams, one record"
          lead="During the second COVID-19 wave, Ernakulam district ran its response on CARE. Follow a patient from the first phone call to a bed with oxygen."
        />
        <ol className="mt-16 space-y-24 sm:mt-20 sm:space-y-32">
          {chapters.map((chapter, i) => {
            const flip = i % 2 === 1
            return (
              <li
                key={chapter.step}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
              >
                <div
                  data-reveal=""
                  className={cn('lg:col-span-7', flip && 'lg:order-2')}
                >
                  <ChapterMedia chapter={chapter} flip={flip} />
                </div>
                <div
                  data-reveal=""
                  className={cn('lg:col-span-5', flip && 'lg:order-1')}
                >
                  <p className="flex items-baseline gap-3 text-sm/6 font-semibold text-primary">
                    <span className="font-mono text-muted-foreground tabular-nums">
                      {chapter.step}
                    </span>
                    {chapter.kicker}
                  </p>
                  <h3 className="mt-3 text-2xl/tight font-semibold tracking-tight text-balance text-foreground sm:text-4xl/tight">
                    {chapter.title}
                  </h3>
                  <p className="mt-4 text-lg/8 text-pretty text-muted-foreground">
                    {chapter.text}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </Section>

      {/* 4. From one district to 193 million people */}
      <section
        aria-labelledby="today-title"
        className="dark tone-ink relative isolate overflow-hidden bg-background py-24 text-foreground sm:py-32"
      >
        <div className="absolute inset-0 -z-10 opacity-70">
          <FieldPhoto name="war-room-wide" sizes="100vw" alt="" />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/80 to-background/30"
        />
        <Container>
          <div className="max-w-3xl" data-reveal="">
            <p className="text-sm/6 font-semibold tracking-wide text-primary">
              Today
            </p>
            <h2
              id="today-title"
              className="mt-3 text-3xl/tight font-semibold tracking-tight text-balance sm:text-5xl/[1.08]"
            >
              What started in one district now serves 193 million people
            </h2>
            <p className="mt-6 text-lg/8 text-pretty text-muted-foreground">
              The COVID-19 deployment has been retired, after 334,000 patients
              across 465 facilities. The software those teams shaped kept
              growing, and now runs hospitals, ICUs, clinics and home care
              programs for governments that own it outright.
            </p>
          </div>
          <dl
            data-reveal-children=""
            className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-strong-border pt-10 lg:grid-cols-4"
          >
            {todayStats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-sm/6 text-muted-foreground">
                  {stat.label}
                </dt>
                <dd className="order-first text-5xl font-bold tracking-tight tabular-nums sm:text-6xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-sm/6 text-soft-foreground">
            Source:{' '}
            <a
              href="https://metrics.ohc.network"
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
            >
              metrics.ohc.network
            </a>
            , 3 December 2026.{' '}
            <Link
              href="/impact"
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
            >
              See our impact
            </Link>
          </p>
        </Container>
      </section>

      {/* 5. Films */}
      <Section aria-labelledby="films-title">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Films"
            titleId="films-title"
            title="Hear it from the people who were there"
            lead="Short documentaries from 2021, with sound. Nothing downloads until you press play."
          />
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:gap-8">
          <FilmPlayer
            {...films[0]}
            large
            className="lg:col-span-2 lg:row-span-2 lg:aspect-auto lg:h-full"
          />
          <FilmPlayer {...films[1]} />
          <FilmPlayer {...films[2]} />
        </div>
        <p className="mt-6 text-sm/6 text-muted-foreground">
          Films by the Ernakulam District Administration and CoronaSafe Network.
        </p>
      </Section>

      {/* 6. Field gallery */}
      <Section tone="muted" aria-labelledby="field-title">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="In the field"
            titleId="field-title"
            title="Where the work happens"
            lead="Health centres, ambulances and makeshift control rooms: the places CARE has to work, on whatever device and connection is at hand."
          />
          <Link
            href="/impact"
            className={cn(linkClass, 'shrink-0 text-sm sm:text-base')}
          >
            Deployments and impact
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
        <ul
          data-reveal-children=""
          className="mt-12 grid auto-rows-[16rem] gap-4 sm:auto-rows-[14rem] sm:grid-cols-2 lg:auto-rows-[16rem] lg:grid-cols-3"
        >
          {gallery.map((item) => (
            <li
              key={item.photo}
              className={cn(
                'group relative overflow-hidden rounded-2xl bg-muted',
                item.className,
              )}
            >
              <figure className="h-full">
                <FieldPhoto
                  name={item.photo}
                  sizes={item.sizes}
                  className="transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <figcaption className="dark tone-ink absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/85 to-transparent px-4 pt-12 pb-4 text-sm/5 font-medium text-foreground">
                  {item.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>

      {/* 7. CARE today, by the people it serves */}
      <Section aria-labelledby="care-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="CARE today"
              titleId="care-title"
              title="Open software for every place care is given"
              lead="One open, FHIR-aligned core that health systems self-host and own. MIT licensed and a verified Digital Public Good, with no licence fees and no lock-in."
              actions={
                <>
                  <ButtonLink href="/product/care-core" size="lg">
                    Explore CARE
                  </ButtonLink>
                  <ButtonLink href="/solutions" variant="outline" size="lg">
                    All solutions
                  </ButtonLink>
                </>
              }
            />
            <div className="relative mt-12 hidden aspect-[4/3] overflow-hidden rounded-2xl lg:block">
              <FieldPhoto name="phc-front" sizes="40vw" />
            </div>
          </div>
          <ul className="divide-y divide-border border-y border-border lg:col-span-7">
            {careToday.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group grid gap-1 py-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:grid-cols-[13rem_minmax(0,1fr)_auto] sm:items-baseline sm:gap-8"
                >
                  <span className="text-lg/7 font-semibold text-foreground group-hover:text-primary">
                    {item.title}
                  </span>
                  <span className="text-base/7 text-pretty text-muted-foreground">
                    {item.text}
                  </span>
                  <ArrowUpRight
                    className="hidden size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary sm:block"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 8. Voices and supporters */}
      <Section tone="muted" aria-labelledby="voices-title">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Voices"
            titleId="voices-title"
            title="People who build infrastructure, on why this matters"
          />
          <Link
            href="/network"
            className={cn(linkClass, 'shrink-0 text-sm sm:text-base')}
          >
            Meet the network
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
        <Testimonials className="mt-12" />
        <div className="mt-16 border-t border-border pt-10">
          <p className="text-center text-sm/6 font-semibold text-muted-foreground">
            Supported by institutions that back open infrastructure
          </p>
          <SupporterLogos className="mt-8" />
        </div>
      </Section>

      {/* 9. Blog */}
      {posts.length > 0 && (
        <Section aria-labelledby="blog-title">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="From the field"
              titleId="blog-title"
              title="Stories and notes from the team"
            />
            <ButtonLink
              href="/blog"
              variant="outline"
              size="lg"
              className="shrink-0 self-start lg:self-auto"
            >
              Read the blog
            </ButtonLink>
          </div>
          <ul className="mt-12 grid gap-8 md:grid-cols-3">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500"
                >
                  <div className="aspect-[3/2] overflow-hidden rounded-2xl bg-muted ring-1 ring-border">
                    {post.mainImage ? (
                      <img
                        src={post.mainImage.src}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <FieldPhoto
                        name="control-room-desks"
                        alt=""
                        sizes="(min-width: 768px) 33vw, 100vw"
                      />
                    )}
                  </div>
                  <time
                    dateTime={post.publishedAt}
                    className="mt-5 block text-sm/6 text-muted-foreground"
                  >
                    {dayjs(post.publishedAt).format('D MMM YYYY')}
                  </time>
                  <h3 className="mt-1 text-lg/7 font-semibold text-balance text-foreground group-hover:text-primary">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-base/7 text-muted-foreground">
                    {post.excerpt}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* 10. Ways in */}
      <Section tone="muted" spacing="compact" aria-labelledby="ways-title">
        <h2
          id="ways-title"
          className="text-2xl/tight font-semibold tracking-tight text-foreground sm:text-3xl/tight"
        >
          Join the people building open health care
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {waysIn.map((way) => (
            <li key={way.title}>
              <Link
                href={way.href}
                className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-xs transition-colors hover:border-primary-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                <span className="flex items-center justify-between text-base/7 font-semibold text-foreground">
                  {way.title}
                  <ArrowRight
                    className="size-4 text-primary transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-1 text-sm/6 text-muted-foreground">
                  {way.text}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 11. CTA */}
      <CtaBand
        title="Keep the commons open for the next crisis"
        lead="The foundation maintains the shared core, governance, security and documentation that let any health system run CARE without asking permission."
        primary={{ href: '/support', label: 'Fund the commons' }}
        secondary={{ href: '/contact', label: 'Start a conversation' }}
      />
    </main>
  )
}
