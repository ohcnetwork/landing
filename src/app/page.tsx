import dayjs from 'dayjs'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'

import { AmbientClip } from '@/components/home/ambient-clip'
import { FieldPhoto } from '@/components/home/field-photo'
import { FilmPlayer } from '@/components/home/film-player'
import { HeroReel } from '@/components/home/hero-reel'
import { PeopleHeroFilm } from '@/components/home/people-hero'
import { StoryFilm } from '@/components/home/story-film'
import { SupporterLogos } from '@/components/home/supporter-logos'
import { Testimonials } from '@/components/home/testimonials'
import { Link } from '@/components/link'
import {
  ButtonLink,
  Container,
  CtaBand,
  DemoClip,
  LiveStat,
  LiveStatsDate,
  Section,
  SectionHeader,
} from '@/components/site'
import { talks as showcaseTalks } from '@/data/showcases'
import { getFeaturedPosts } from '@/lib/blog'
import type { FieldPhotoName } from '@/lib/field-photos'
import {
  type ShareImage,
  siteOpenGraph,
  siteTwitter,
} from '@/lib/share-metadata'
import { headline } from '@/lib/stats'
import { cn } from '@/lib/utils'

const homeShareImage: ShareImage = {
  url: '/og/ohc-home.jpg',
  width: 1200,
  height: 630,
  alt: 'Health care is people. We build the tools they run on. Photos of a COVID-19 response team in PPE, a staff nurse in Ramgarh and the engineers who build CARE.',
}

export const metadata: Metadata = {
  title: 'Open Healthcare Network Foundation - Open Health Infrastructure',
  description: `Nurses, doctors and health officers run their day on CARE, the open-source HMIS and EMR their governments own. CARE is an MIT-licensed Digital Public Good used by ${headline.users} health workers in states home to ${headline.people} people.`,
  keywords:
    'Open Healthcare Network Foundation, CARE, CARE 3.1, CARE AI, open source HMIS, open source EMR, open source hospital management system, Digital Public Goods, open source health infrastructure, healthcare DPI, FHIR R5, MIT license, ABDM, TeleICU',
  alternates: { canonical: '/' },
  openGraph: {
    ...siteOpenGraph,
    url: '/',
    title: 'Open Healthcare Network Foundation - Open Health Infrastructure',
    description:
      'Open-source health infrastructure, built with the people who deliver care. CARE 3.1 Matcha is out now.',
    images: [homeShareImage],
  },
  twitter: {
    ...siteTwitter,
    title: 'Open Healthcare Network Foundation - Open Health Infrastructure',
    description:
      'Open-source health infrastructure, built with the people who deliver care. CARE 3.1 Matcha is out now.',
    images: [{ url: homeShareImage.url, alt: homeShareImage.alt }],
  },
}

const linkClass =
  'group inline-flex items-center gap-1 rounded-sm font-semibold text-primary hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'

const today = '/home/today'

/* ---------------------------------------------------------------- content */

// Live from metrics.ohc.network/data/stats.json (all deployments, including
// the 2020 to 2022 CoronaSafe one). Saved at build time, refreshed in the
// browser by <LiveStat>. Population is the sum of the states that run CARE
// state-wide, as on the metrics site.
const stats = [
  {
    path: 'coverage.population',
    format: 'compact',
    label: 'People covered',
    detail: `in the ${headline.states === 8 ? 'eight' : headline.states} states that run CARE state-wide`,
  },
  {
    path: 'totals.users',
    format: 'int',
    label: 'Users',
    detail: 'nurses, doctors and staff with a CARE account',
  },
  {
    path: 'totals.facilities',
    format: 'int',
    label: 'Facilities',
    detail: 'from medical colleges to primary health centres',
  },
  {
    path: 'totals.encounters',
    format: 'compact',
    label: 'Patient care recorded',
    detail: 'visits, admissions and ICU stays logged in CARE',
  },
] as const

type Place = {
  kicker: string
  place: string
  title: string
  text: string
  href: string
  media:
    | { kind: 'clip'; src: string; poster: string; label: string }
    | { kind: 'image'; src: string; alt: string }
}

const places: Place[] = [
  {
    kicker: 'Hospitals',
    place: 'Sadar Hospital, Ramgarh, Jharkhand',
    title: 'One record from registration to discharge',
    text: 'Registration, outpatient clinics, diagnostics, admission, nursing and discharge run on the same patient record, so no one has to retell their history.',
    href: '/solutions/hospital-management',
    media: {
      kind: 'clip',
      src: `${today}/ramgarh-hospital.mp4`,
      poster: `${today}/ramgarh-hospital.webp`,
      label:
        'Sadar Hospital Ramgarh, its registration desk and a medical officer at work',
    },
  },
  {
    kicker: 'Home care',
    place: 'Arike, Kerala',
    title: 'A nurse at the patient’s home',
    text: 'Nurses drive out to patients who cannot travel, and update the record from a phone at the bedside.',
    href: '/solutions/palliative-care',
    media: {
      kind: 'clip',
      src: `${today}/arike-home.mp4`,
      poster: `${today}/arike-home.webp`,
      label:
        'A palliative care nurse leaves for a home visit and cares for a patient in bed',
    },
  },
  {
    kicker: 'Critical care',
    place: 'TeleICU hub, Ranchi, Jharkhand',
    title: 'A specialist for every district ICU',
    text: 'From the hub, intensivists round on patients in district hospitals with live cameras, monitors and the full record in front of them.',
    href: '/solutions/teleicu',
    media: {
      kind: 'clip',
      src: `${today}/teleicu-ranchi.mp4`,
      poster: `${today}/teleicu-ranchi.webp`,
      label: 'A doctor explains how remote rounds work at the TeleICU hub',
    },
  },
  {
    kicker: 'Primary health centres',
    place: 'Jharkhand',
    title: 'Check-ups close to home',
    text: 'Health centres record consultations, vitals and referrals in the same system as the district hospital they send patients to.',
    href: '/solutions/hospital-management',
    media: {
      kind: 'clip',
      src: `${today}/ramgarh-phc.mp4`,
      poster: `${today}/ramgarh-phc.webp`,
      label:
        'A health worker checks a patient’s blood pressure at a health centre',
    },
  },
  {
    kicker: 'Medical colleges',
    place: 'JNIMS, Imphal, Manipur',
    title: 'Built with the doctors who use it',
    text: 'The team spends time on the wards and in outpatient clinics with doctors and nurses, and their requests shape the next release.',
    href: '/ecosystem/clinicians',
    media: {
      kind: 'image',
      src: `${today}/imphal-outpatients.webp`,
      alt: 'The OHC team and hospital staff talking in an outpatient department',
    },
  },
  {
    kicker: 'A whole country',
    place: 'Bhutan',
    title: 'Piloting a national home care grid',
    text: 'Since August 2026, Bhutan has been piloting CARE as its national home care grid, helping nurses follow patients who are cared for at home.',
    href: '/blog/care-goes-live-as-bhutans-national-home-care-grid',
    media: {
      kind: 'image',
      src: '/blog/activities/care-live-in-bhutan/demonstration.jpg',
      alt: 'Health workers in Bhutan gather around a laptop for a demonstration of CARE',
    },
  },
]

const films = [
  {
    src: `${today}/ramgarh-film.mp4`,
    poster: `${today}/ramgarh-film.webp`,
    title: 'A district hospital on CARE: Ramgarh, Jharkhand',
    duration: '2:00',
  },
  {
    src: `${today}/arike-film.mp4`,
    poster: `${today}/arike-film.webp`,
    title: 'A palliative care nurse’s day with CARE, Kerala',
    duration: '1:30',
  },
]

const people: {
  src: string
  alt: string
  role: string
  className?: string
  imgClassName?: string
}[] = [
  {
    src: `${today}/engineers.webp`,
    alt: 'The CARE engineering team, about twenty people, standing together and smiling outside their office',
    role: 'The engineers who build CARE',
    className: 'col-span-2 row-span-2 sm:col-span-4',
    imgClassName: 'object-[50%_20%]',
  },
  {
    src: `${today}/bedside-doctor.webp`,
    alt: 'A doctor listens to a patient’s chest with a stethoscope',
    role: 'At the bedside',
  },
  {
    src: `${today}/specialist-smile.webp`,
    alt: 'A smiling doctor in glasses at a TeleICU hub',
    role: 'Specialist, TeleICU',
  },
  {
    src: `${today}/arike-coordinator.webp`,
    alt: 'A social worker takes a call at her desk and writes down the details',
    role: 'Social worker, Arike',
    className: 'col-span-2',
  },
  {
    src: `${today}/staff-nurse.webp`,
    alt: 'A nurse in scrubs smiles on a hospital ward, holding a folder',
    role: 'Nurse, Ramgarh',
    className: 'col-span-2',
  },
  {
    src: `${today}/family-home.webp`,
    alt: 'An elderly woman and a young man smile, sitting together at home',
    role: 'A family at home',
    className: 'col-span-2',
  },
]

const solutions = [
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
    text: 'Hub-and-spoke critical care with remote rounds, cameras and monitors.',
  },
  {
    href: '/solutions/palliative-care',
    title: 'Palliative and home care',
    text: 'Community nurses visiting patients at home, with the history in hand.',
  },
  {
    href: '/solutions/mother-child-health',
    title: 'Mothers and children',
    text: 'Pregnancy, birth and the first five years on one record, with risks flagged on save.',
  },
  {
    href: '/solutions/care-clinics',
    title: 'Clinics',
    text: 'Free clinic software that runs on your own computer, on Mac and Windows.',
  },
]

const next: {
  media:
    | { kind: 'clip'; src: string; poster: string; label: string }
    | { kind: 'demo'; slug: string; label: string }
  kicker: string
  title: string
  text: string
  href: string
  linkLabel: string
}[] = [
  {
    media: {
      kind: 'clip',
      src: `${today}/ramgarh-ai-scribe.mp4`,
      poster: `${today}/ramgarh-ai-scribe.webp`,
      label:
        'A nurse uses CARE AI Scribe on a tablet, which fills in the clinical fields',
    },
    kicker: 'AI Scribe · Ramgarh',
    title: 'The consultation becomes the note',
    text: 'At Sadar Hospital, AI Scribe turns what the doctor and patient say into clinical notes. The clinician reviews and accepts each field.',
    href: '/product/care-ai',
    linkLabel: 'Meet CARE AI',
  },
  {
    media: {
      kind: 'clip',
      src: `${today}/arike-voice.mp4`,
      poster: `${today}/arike-voice.webp`,
      label:
        'A nurse records a voice note on her phone and CARE fills in the vitals',
    },
    kicker: 'Voice notes · Arike, Kerala',
    title: 'Speak in your own language',
    text: 'Palliative nurses describe the visit in their own language. CARE AI translates it and fills the record, ready for the nurse to check.',
    href: '/product/care-ai',
    linkLabel: 'How AI works in CARE',
  },
  {
    media: {
      kind: 'demo',
      slug: 'app-store',
      label: 'Browsing and installing apps from the CARE App Store',
    },
    kicker: 'App Store',
    title: 'Every health system can add what it needs',
    text: 'Install apps at runtime, or build your own workspaces, forms and integrations on open APIs.',
    href: '/apps',
    linkLabel: 'Browse the App Store',
  },
]

const origin: { photo: FieldPhotoName; role: string }[] = [
  { photo: 'help-desk', role: 'Help desk' },
  { photo: 'volunteer-laptop', role: 'Helpline volunteers' },
  { photo: 'war-room', role: 'District war room' },
  { photo: 'ambulance-handover', role: '108 ambulance crew' },
  { photo: 'triage-team', role: 'Triage team' },
]

const originFilms = [
  {
    src: '/films/war-room-film.mp4',
    poster: '/films/war-room-film.webp',
    title: 'How Ernakulam ran its COVID-19 war room on CARE',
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

const showcaseHighlights = showcaseTalks
  .filter((t) => t.media?.kind === 'image')
  .slice(0, 3)
const showcaseMore = showcaseTalks
  .filter((t) => !showcaseHighlights.includes(t))
  .map((t) => t.event)
  .filter((e, i, all) => all.indexOf(e) === i)

/* ------------------------------------------------------------- helpers */

function Img({
  src,
  alt,
  className,
}: {
  src: string
  alt: string
  className?: string
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={cn('block h-full w-full object-cover', className)}
    />
  )
}

function Arrow() {
  return (
    <ArrowRight
      className="size-4 transition-transform group-hover:translate-x-0.5"
      aria-hidden="true"
    />
  )
}

const DPG_REGISTRY = 'https://www.digitalpublicgoods.net/r/care'

export default function Home() {
  const posts = getFeaturedPosts(3)
  return (
    <main>
      {/* 1. Hero: people working with CARE today */}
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
            Registration clerks, ward nurses, palliative nurses on home visits,
            medical officers and intensivists run their day on CARE: open-source
            health software that their governments own. Used today by{' '}
            <LiveStat path="totals.users" /> health workers in states home to{' '}
            {headline.people} people.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/product/care-core" size="xl">
              Explore CARE
            </ButtonLink>
            <ButtonLink href="#films" variant="outline" size="xl">
              Watch the films
            </ButtonLink>
          </div>
          <a
            href={DPG_REGISTRY}
            className="group mt-10 inline-flex max-w-full items-center gap-3 rounded-2xl bg-background/50 p-1.5 pr-4 text-sm/5 text-muted-foreground ring-1 ring-strong-border backdrop-blur transition-colors hover:bg-background/70 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            <span className="flex shrink-0 items-center rounded-xl bg-white px-2.5 py-1.5">
              <img
                src="/logos/dpg-verified.png"
                alt="Verified Digital Public Good"
                width={358}
                height={76}
                className="h-6 w-auto"
              />
            </span>
            <span className="text-pretty">
              Recognised by the UN‑endorsed{' '}
              <span className="font-medium text-foreground">
                Digital Public Goods Alliance
              </span>
            </span>
            <ArrowUpRight
              className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
          <p className="mt-10 text-xs/5 font-medium tracking-wide text-soft-foreground uppercase">
            From Kerala’s COVID-19 response in 2020 to hospitals, homes and ICUs
            today
          </p>
        </Container>
      </section>

      {/* 2. Today, in numbers */}
      <Section tone="muted" spacing="compact" aria-label="CARE today">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2.5 text-xs/5 font-semibold tracking-wide text-foreground uppercase">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            CARE today
          </p>
          <p className="text-sm/6 text-muted-foreground">
            Updated nightly from{' '}
            <a
              href="https://metrics.ohc.network"
              className="font-medium text-foreground underline decoration-border underline-offset-4 hover:text-primary hover:decoration-primary"
            >
              metrics.ohc.network
            </a>
            , <LiveStatsDate />.{' '}
            <Link
              href="/impact"
              className="font-medium text-foreground underline decoration-border underline-offset-4 hover:text-primary hover:decoration-primary"
            >
              See every deployment
            </Link>
          </p>
        </div>
        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col bg-background p-5 sm:p-8"
            >
              <dt className="text-sm/6 font-semibold text-foreground">
                {stat.label}
              </dt>
              <dd className="order-first mb-3 text-4xl/none font-bold tracking-[-0.04em] text-foreground tabular-nums sm:mb-4 sm:text-6xl/none">
                <LiveStat
                  path={stat.path}
                  format={stat.format}
                  unitClassName="text-primary"
                />
              </dd>
              <dd className="mt-1 text-sm/6 text-pretty text-muted-foreground">
                {stat.detail}
              </dd>
            </div>
          ))}
        </dl>
        <a
          href={DPG_REGISTRY}
          className="group mt-4 flex flex-col gap-5 rounded-2xl border border-border bg-background p-5 transition-colors hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:flex-row sm:items-center sm:gap-8 sm:p-6"
        >
          <span className="flex h-20 w-28 shrink-0 items-center justify-center rounded-xl bg-white p-3 ring-1 ring-border">
            <img
              src="/logos/dpg.png"
              alt="Digital Public Goods Alliance"
              width={674}
              height={512}
              loading="lazy"
              className="h-full w-auto"
            />
          </span>
          <span className="flex-1">
            <span className="block text-lg/7 font-semibold text-foreground">
              A verified Digital Public Good, since March 2023
            </span>
            <span className="mt-1 block text-sm/6 text-pretty text-muted-foreground">
              CARE is listed in the registry of the Digital Public Goods
              Alliance, the UN-endorsed initiative for open software that helps
              countries reach the Sustainable Development Goals. Open source,
              MIT licensed and owned by the governments that run it.
            </span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-sm/6 font-semibold text-foreground group-hover:text-primary">
            View in the DPG registry
            <ArrowUpRight
              className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </a>
      </Section>

      {/* 3. Where CARE runs today */}
      <Section aria-labelledby="places-title">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Where CARE runs today"
            titleId="places-title"
            title="From medical colleges to primary health centres"
            lead="CARE is one platform for every level of care: medical colleges, hospitals, primary health centres, ICUs and patients’ homes. Governments run it for whole districts, states and even a whole country. These are a few of the places it serves right now."
          />
          <Link
            href="/impact"
            className={cn(linkClass, 'shrink-0 text-sm sm:text-base')}
          >
            Deployments and impact
            <Arrow />
          </Link>
        </div>
        <ul className="-mx-4 mt-12 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-14 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
          {places.map((p) => (
            <li
              key={p.title}
              data-reveal=""
              className="w-[82%] shrink-0 snap-start md:w-auto"
            >
              <Link
                href={p.href}
                className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted ring-1 ring-border">
                  {p.media.kind === 'clip' ? (
                    <AmbientClip
                      src={p.media.src}
                      poster={p.media.poster}
                      label={p.media.label}
                    />
                  ) : (
                    <Img
                      src={p.media.src}
                      alt={p.media.alt}
                      className="transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  )}
                </div>
                <p className="mt-5 text-sm/6 font-semibold text-primary">
                  {p.kicker}
                  <span className="font-normal text-muted-foreground">
                    {' '}
                    · {p.place}
                  </span>
                </p>
                <h3 className="mt-1 text-xl/7 font-semibold tracking-tight text-balance text-foreground group-hover:text-primary">
                  {p.title}
                </h3>
                <p className="mt-2 text-base/7 text-pretty text-muted-foreground">
                  {p.text}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 4. Films from the field */}
      <Section
        tone="muted"
        id="films"
        aria-labelledby="films-title"
        className="scroll-mt-16"
      >
        <SectionHeader
          eyebrow="Films from the field"
          titleId="films-title"
          title="See CARE at work"
          lead="Start at a district hospital in Jharkhand and with a palliative care team on home visits in Kerala, where patients and the people caring for them run their day on CARE. Then GitHub’s film from district hospitals in Northeast India."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
          {films.map((f) => (
            <FilmPlayer key={f.src} {...f} large />
          ))}
        </div>
        <p className="mt-16 text-xs/5 font-medium tracking-wide text-soft-foreground uppercase">
          The bigger story, a film by GitHub
        </p>
        <StoryFilm className="mt-6" />
      </Section>

      {/* 5. The people who shape it */}
      <Section aria-labelledby="people-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4 lg:pt-4">
            <SectionHeader
              eyebrow="Built with the people who use it"
              titleId="people-title"
              title="A request from the ward becomes the next release"
              lead="Doctors, nurses and engineers build CARE together, in the open. Clinicians report what slows them down, and the fix ships to every deployment."
            />
            <div className="mt-8 flex flex-col gap-3">
              <Link
                href="/ecosystem/clinicians"
                className={cn(linkClass, 'text-base')}
              >
                For clinicians
                <Arrow />
              </Link>
              <Link href="/developers" className={cn(linkClass, 'text-base')}>
                For developers
                <Arrow />
              </Link>
            </div>
          </div>
          <ul
            data-reveal-children=""
            className="grid auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:grid-cols-4 sm:gap-4 lg:col-span-8 lg:auto-rows-[12rem]"
          >
            {people.map((p) => (
              <li
                key={p.src}
                className={cn(
                  'group relative overflow-hidden rounded-2xl bg-muted',
                  p.className,
                )}
              >
                <Img
                  src={p.src}
                  alt={p.alt}
                  className={cn(
                    'transition-transform duration-700 group-hover:scale-[1.03]',
                    p.imgClassName,
                  )}
                />
                <span className="dark tone-ink absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/80 to-transparent px-3 pt-10 pb-3 text-sm/5 font-semibold text-foreground">
                  {p.role}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 6. The software they run on today */}
      <Section tone="ink" aria-labelledby="care-title">
        <SectionHeader
          align="center"
          eyebrow="CARE 3.1 Matcha"
          titleId="care-title"
          title="The software they run on, today"
          lead="One open, FHIR-aligned core that health systems self-host and own. MIT licensed and a verified Digital Public Good: no licence fees and no lock-in."
        />
        <div className="mx-auto mt-12 max-w-5xl">
          <HeroReel />
        </div>
        <ul className="mx-auto mt-16 grid max-w-5xl gap-x-10 border-t border-border sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s) => (
            <li key={s.href} className="border-b border-border">
              <Link
                href={s.href}
                className="group flex h-full items-start justify-between gap-4 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                <span>
                  <span className="block text-base/7 font-semibold text-foreground group-hover:text-primary">
                    {s.title}
                  </span>
                  <span className="mt-1 block text-sm/6 text-pretty text-muted-foreground">
                    {s.text}
                  </span>
                </span>
                <ArrowUpRight
                  className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/releases/care-matcha" size="lg">
            What’s new in 3.1
          </ButtonLink>
          <ButtonLink href="/solutions" variant="outline" size="lg">
            All solutions
          </ButtonLink>
        </div>
      </Section>

      {/* 7. What comes next */}
      <Section aria-labelledby="next-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
          <SectionHeader
            className="lg:col-span-6"
            eyebrow="What comes next"
            titleId="next-title"
            title="AI drafts. Clinicians decide. CARE records."
            lead="The next chapter has already started, on hospital wards and on home visits: AI inside the clinical workflow, on structured, auditable data that governments own. It gives time back to the people at the bedside instead of replacing their judgement."
            actions={
              <ButtonLink href="/product/care-ai" size="lg">
                Explore CARE AI
              </ButtonLink>
            }
          />
          <figure className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted ring-1 ring-border">
              <Img
                src={`${today}/jnims-imphal.webp`}
                alt="Clinicians at a session on transforming clinical workflows with AI, with CARE on the screen"
              />
            </div>
            <figcaption className="mt-3 text-sm/6 text-muted-foreground">
              Clinicians at a session on AI in clinical workflows, JNIMS, Imphal
            </figcaption>
          </figure>
        </div>
        <ul className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {next.map((n) => (
            <li key={n.title} data-reveal="">
              {n.media.kind === 'demo' ? (
                <DemoClip
                  slug={n.media.slug}
                  label={n.media.label}
                  className="ring-1 ring-border"
                />
              ) : (
                <div className="aspect-video overflow-hidden rounded-xl bg-muted ring-1 ring-border">
                  <AmbientClip
                    src={n.media.src}
                    poster={n.media.poster}
                    label={n.media.label}
                  />
                </div>
              )}
              <p className="mt-5 text-sm/6 font-semibold text-primary">
                {n.kicker}
              </p>
              <h3 className="mt-1 text-xl/7 font-semibold text-balance text-foreground">
                {n.title}
              </h3>
              <p className="mt-2 text-base/7 text-pretty text-muted-foreground">
                {n.text}
              </p>
              <Link href={n.href} className={cn(linkClass, 'mt-3 text-sm')}>
                {n.linkLabel}
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 8. Voices */}
      <Section tone="muted" aria-labelledby="voices-title">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Voices"
              titleId="voices-title"
              title="“It’s fantastic to see what they’re doing”"
              lead="Satya Nadella, Chairman and CEO of Microsoft, on the open-source EMR and TeleICU that Open Healthcare Network built, a community born on GitHub."
            />
            <Link href="/network" className={cn(linkClass, 'mt-8 text-base')}>
              Meet the network
              <Arrow />
            </Link>
          </div>
          <FilmPlayer
            src={`${today}/satya.mp4`}
            poster={`${today}/satya.webp`}
            captions={`${today}/satya.vtt`}
            title="Satya Nadella on Open Healthcare Network"
            duration="0:33"
            large
            className="lg:col-span-7"
          />
        </div>
        <Testimonials className="mt-16" showFeatured={false} />
        <div className="mt-16 border-t border-border pt-10">
          <p className="text-center text-sm/6 font-semibold text-muted-foreground">
            Supported by institutions that back open infrastructure
          </p>
          <SupporterLogos className="mt-8" />
        </div>
      </Section>

      {/* 8b. Showcases: talks, demos and press */}
      <Section tone="ink" aria-labelledby="showcases-title">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Showcases"
            titleId="showcases-title"
            title="On stage and on screen"
            lead="The team takes CARE to open-source conferences, state launches and keynote stages. Every talk, demo, film and press feature is in one place."
          />
          <ButtonLink
            href="/showcases"
            size="lg"
            className="shrink-0 self-start lg:self-auto"
          >
            See all showcases
          </ButtonLink>
        </div>
        <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {showcaseHighlights.map((t) => (
            <li key={t.title} data-reveal="">
              <Link
                href="/showcases#talks"
                className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted ring-1 ring-border">
                  {t.media?.kind === 'image' ? (
                    <Img
                      src={t.media.src}
                      alt={t.media.alt}
                      className={cn(
                        'transition-transform duration-700 group-hover:scale-[1.03]',
                        t.media.position,
                      )}
                    />
                  ) : null}
                </div>
                <p className="mt-5 text-sm/6 font-semibold text-primary">
                  {t.kind}
                  <span className="font-normal text-muted-foreground">
                    {' '}
                    · {t.event}, {t.date}
                  </span>
                </p>
                <h3 className="mt-1 text-xl/7 font-semibold tracking-tight text-balance text-foreground group-hover:text-primary">
                  {t.title}
                </h3>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-12 border-t border-border pt-8 text-sm/6 text-muted-foreground">
          <span className="font-semibold text-foreground">Also: </span>
          {showcaseMore.join(' · ')}
        </p>
      </Section>

      {/* 9. Where it began */}
      <Section aria-labelledby="origin-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-5"
            eyebrow="Where it began · Kerala, 2020"
            titleId="origin-title"
            title="Built in a crisis, by the people in it"
            lead="CARE started in March 2020, when volunteers, doctors and district officers in Kerala needed one place to see every patient, bed and oxygen cylinder. It served 334,000 patients across 465 facilities before that deployment was retired, and everything since has grown from it."
          />
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:col-span-7 lg:self-center">
            {origin.map((o) => (
              <li
                key={o.photo}
                className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-muted"
              >
                <FieldPhoto
                  name={o.photo}
                  sizes="(min-width: 1024px) 12vw, 33vw"
                  className={cn(
                    'transition-transform duration-700 group-hover:scale-[1.03]',
                    o.photo === 'help-desk' && 'object-[50%_40%]',
                  )}
                />
                <span className="dark tone-ink absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/80 to-transparent px-2 pt-8 pb-2 text-xs/4 font-semibold text-foreground">
                  {o.role}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {originFilms.map((f) => (
            <FilmPlayer key={f.src} {...f} />
          ))}
        </div>
        <p className="mt-4 text-sm/6 text-muted-foreground">
          Photographs and films from Ernakulam, Kerala, 2020 and 2021, by
          CoronaSafe Network and the Ernakulam District Administration.
        </p>
      </Section>

      {/* 10. Blog */}
      {posts.length > 0 && (
        <Section tone="muted" aria-labelledby="blog-title">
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
                    <Img
                      src={post.mainImage?.src ?? `${today}/ramgarh-visit.webp`}
                      alt=""
                      className="transition-transform duration-700 group-hover:scale-[1.03]"
                    />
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

      {/* 11. Ways in */}
      <Section spacing="compact" aria-labelledby="ways-title">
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

      {/* 12. CTA */}
      <CtaBand
        title="Build what health care runs on next"
        lead="The foundation maintains the shared core, governance, security and documentation that let any health system run CARE, and the AI on top of it, without asking permission."
        primary={{ href: '/support', label: 'Fund the commons' }}
        secondary={{ href: '/contact', label: 'Start a conversation' }}
      />
    </main>
  )
}
