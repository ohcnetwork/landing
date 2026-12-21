import type { Metadata } from 'next'

import { AmbientClip } from '@/components/home/ambient-clip'
import {
  DeploymentTable,
  LiveStateCount,
  LiveStates,
} from '@/components/impact/live-data'
import {
  ButtonLink,
  CtaBand,
  DemoClip,
  LiveStat,
  LiveStatsDate,
  MediaFrame,
  MediaHero,
  Section,
  SectionHeader,
  type StoryMedia,
  StoryRow,
} from '@/components/site'
import { Badge } from '@/components/ui/badge'
import { pageMetadata } from '@/lib/share-metadata'
import {
  fmtMillionWords,
  headline,
  METRICS_SITE,
  type SettingKey,
  type StatFormat,
  stats,
} from '@/lib/stats'
import { cn } from '@/lib/utils'

export const metadata: Metadata = pageMetadata({
  title: 'Impact - CARE in the Field',
  description: `CARE is live for ${headline.people} people: ${headline.users} health workers, ${headline.facilities} facilities, ${fmtMillionWords(stats.totals.encounters)} patient-care records and ${fmtMillionWords(stats.totals.patients)} patients across palliative care, hospital management and TeleICU.`,
  keywords:
    'OHC impact, CARE deployments, TeleICU, Kerala Palliative Care Grid, CARE HMIS, open source healthcare impact, CARE metrics',
  path: '/impact',
})

const linkClass =
  'font-medium text-foreground underline decoration-border underline-offset-4 hover:text-primary hover:decoration-primary'

/* ------------------------------------------------------------- data */

type Num = { path: string; format?: StatFormat; label: string }

const today: Num[] = [
  { path: 'totals.users', label: 'health workers use CARE' },
  {
    path: 'totals.facilities',
    label: 'facilities, from PHCs to medical colleges',
  },
  { path: 'totals.patients', format: 'compact', label: 'patients registered' },
  {
    path: 'totals.encounters',
    format: 'compact',
    label: 'moments of patient care recorded',
  },
]

/** Patient care recorded by where it happened, live deployments only. */
const careTiles: {
  type: string
  label: string
  detail?: string
  src: string
  alt: string
  big?: boolean
  position?: string
}[] = [
  {
    type: 'hh',
    label: 'home visits',
    detail: 'Palliative nurses at patients’ bedsides, at home',
    src: '/field/gh-home-visit.webp',
    alt: 'An elderly woman smiles beside a home care worker in her home',
    big: true,
  },
  {
    type: 'amb',
    label: 'outpatient visits',
    detail: 'Primary health centres, clinics and hospital OPDs',
    src: '/field/jnims-opd-counter.webp',
    alt: 'Patients hand papers through the outpatient registration counter at JNIMS, Imphal',
    big: true,
  },
  {
    type: 'imp',
    label: 'hospital admissions',
    src: '/field/gh-ward-patient.webp',
    alt: 'A patient sits up on a ward bed beside a monitor',
    position: 'object-[68%_50%]',
  },
  {
    type: 'emer',
    label: 'emergency visits',
    src: '/field/ramgarh-emergency.webp',
    alt: 'The 24x7 emergency entry at Sadar Hospital, Ramgarh',
  },
  {
    type: 'vr',
    label: 'virtual consults',
    src: '/field/gh-specialist-screen.webp',
    alt: 'A TeleICU specialist in front of a screen showing a patient’s vitals',
  },
  {
    type: 'obsenc',
    label: 'observation stays',
    src: '/field/gh-icu-monitor.webp',
    alt: 'A bedside monitor showing a patient’s heart rate, oxygen and blood pressure',
  },
]

interface Programme {
  key: SettingKey
  name: string
  media: { src: string; poster: string; label: string }
  title: string
  text: string
  numbers: (Num | { node: React.ReactNode; label: string })[]
}

const programmes: Programme[] = [
  {
    key: 'palliative',
    name: 'Palliative and home care',
    media: {
      src: '/impact/clips/home-care.mp4',
      poster: '/impact/clips/home-care.webp',
      label:
        'An Arike palliative care nurse leaves the office and her car arrives at a patient’s home',
    },
    title: 'Care that comes home.',
    text: 'The Kerala Palliative Care Grid runs on CARE: health centres, NGOs and field nurses following patients beyond the hospital.',
    numbers: [
      {
        path: 'by_setting.palliative.patients',
        format: 'compact',
        label: 'patients cared for',
      },
      {
        path: 'by_setting.palliative.encounters_by_type.hh',
        format: 'compact',
        label: 'home visits',
      },
      { path: 'by_setting.palliative.users', label: 'health workers' },
    ],
  },
  {
    key: 'hmis',
    name: 'Hospital management',
    media: {
      src: '/impact/clips/district-hospital.mp4',
      poster: '/impact/clips/district-hospital.webp',
      label:
        'A registration clerk at Sadar Hospital, Ramgarh, enters a patient’s details in CARE while he waits at the window',
    },
    title: 'From the registration window to discharge.',
    text: 'District hospitals, medical colleges and primary health centres run their day on CARE.',
    numbers: [
      {
        path: 'by_setting.hmis.patients',
        format: 'compact',
        label: 'patients registered',
      },
      {
        path: 'by_setting.hmis.encounters_by_type.amb',
        format: 'compact',
        label: 'outpatient visits',
      },
      { path: 'by_setting.hmis.facilities', label: 'facilities' },
    ],
  },
  {
    key: 'teleicu',
    name: 'TeleICU',
    media: {
      src: '/impact/clips/teleicu.mp4',
      poster: '/impact/clips/teleicu.webp',
      label: 'A doctor explains how remote rounds work at the TeleICU hub',
    },
    title: 'A specialist beside every district ICU bed.',
    text: 'Intensivists at a hub round on patients in hospitals hundreds of kilometres away, through live cameras and monitors.',
    numbers: [
      {
        path: 'by_setting.teleicu.patients',
        format: 'compact',
        label: 'critical patients',
      },
      { path: 'by_setting.teleicu.facilities', label: 'hospitals connected' },
      { node: <LiveStateCount setting="teleicu" />, label: 'states' },
    ],
  },
]

/* ------------------------------------------------------------- pieces */

function BigNumber({
  value,
  label,
  className,
}: {
  value: React.ReactNode
  label: string
  className?: string
}) {
  return (
    <div className={cn('flex flex-col', className)}>
      <dt className="text-sm/6 text-pretty text-muted-foreground">{label}</dt>
      <dd className="order-first mb-2 text-4xl/none font-bold tracking-[-0.04em] text-foreground tabular-nums sm:text-5xl/none">
        {value}
      </dd>
    </div>
  )
}

function Live({ path, format }: { path: string; format?: StatFormat }) {
  return <LiveStat path={path} format={format} unitClassName="text-primary" />
}

function CareTile({ tile }: { tile: (typeof careTiles)[number] }) {
  return (
    <figure
      data-reveal=""
      className={cn(
        'dark relative isolate overflow-hidden rounded-2xl bg-muted text-foreground',
        tile.big
          ? 'col-span-2 aspect-[4/3] lg:col-span-6 lg:aspect-[16/10]'
          : 'aspect-[4/5] lg:col-span-3',
      )}
    >
      <img
        src={tile.src}
        alt={tile.alt}
        loading="lazy"
        decoding="async"
        className={cn(
          'absolute inset-0 -z-10 h-full w-full object-cover',
          tile.position,
        )}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
      />
      <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-6 lg:p-8">
        <p
          className={cn(
            'font-bold tracking-[-0.04em] text-white tabular-nums',
            tile.big
              ? 'text-5xl/none sm:text-7xl/none'
              : 'text-3xl/none sm:text-5xl/none',
          )}
        >
          <Live
            path={`totals.encounters_by_type.${tile.type}`}
            format="compact"
          />
        </p>
        <p
          className={cn(
            'mt-2 font-semibold text-white',
            tile.big ? 'text-lg/7' : 'text-sm/6 sm:text-base/7',
          )}
        >
          {tile.label}
        </p>
        {tile.detail ? (
          <p className="mt-0.5 hidden text-sm/6 text-white/70 sm:block">
            {tile.detail}
          </p>
        ) : null}
      </figcaption>
    </figure>
  )
}

function ProgrammeChapter({ p }: { p: Programme }) {
  return (
    <article aria-labelledby={`${p.key}-title`}>
      <div
        data-reveal=""
        className="dark relative isolate aspect-[4/5] overflow-hidden rounded-3xl bg-muted text-foreground sm:aspect-[16/9] lg:aspect-[2/1]"
      >
        <AmbientClip
          src={p.media.src}
          poster={p.media.poster}
          label={p.media.label}
          className="absolute inset-0 -z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/50 via-transparent to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-14">
          <p className="text-sm/6 font-semibold text-primary">{p.name}</p>
          <h3
            id={`${p.key}-title`}
            className="mt-2 max-w-2xl text-3xl/[1.05] font-bold tracking-[-0.03em] text-balance text-white sm:text-5xl/[1.05]"
          >
            {p.title}
          </h3>
        </div>
      </div>
      <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="max-w-md text-base/7 text-pretty text-muted-foreground sm:text-lg/8">
            {p.text}
          </p>
          <div className="mt-5">
            <LiveStates setting={p.key} />
          </div>
        </div>
        <dl className="grid grid-cols-3 gap-4 sm:gap-8 lg:col-span-7">
          {p.numbers.map((n) => (
            <BigNumber
              key={n.label}
              label={n.label}
              value={
                'node' in n ? n.node : <Live path={n.path} format={n.format} />
              }
              className="border-t border-foreground pt-4"
            />
          ))}
        </dl>
      </div>
    </article>
  )
}

const pandemicMedia: StoryMedia = {
  kind: 'clip',
  src: '/impact/clips/field-hospital.mp4',
  poster: '/impact/clips/field-hospital.webp',
  label:
    'Rows of beds fill the COVID first-line treatment centre at Adlux, Ernakulam, 2020',
}

/* ------------------------------------------------------------- page */

export default function Impact() {
  return (
    <main>
      <MediaHero
        sources={[
          { src: '/impact/reel/reel-960.mp4', media: '(max-width: 1024px)' },
          { src: '/impact/reel/reel.mp4' },
        ]}
        poster="/impact/reel/reel.webp"
        label="District hospitals in Northeast India, the outpatient entrance and haematology lab at Sadar Hospital Ramgarh, an urban primary health centre, the ICU in Ranchi, the outpatient counters at JNIMS Imphal and a nurse at a patient’s bedside"
        eyebrow="Impact"
        title="Live for"
        accent={
          <>
            <LiveStat path="coverage.population" format="millions" /> people.
          </>
        }
        lead="Governments run CARE across whole states, from ICUs to patients’ homes."
        actions={
          <>
            <ButtonLink href={METRICS_SITE} external size="xl">
              Explore live metrics
            </ButtonLink>
            <ButtonLink href="#programmes" variant="outline" size="xl">
              Where CARE runs
            </ButtonLink>
          </>
        }
      />

      {/* CARE today, live */}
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
            <a href={METRICS_SITE} className={linkClass}>
              metrics.ohc.network
            </a>
            , <LiveStatsDate />.
          </p>
        </div>
        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4">
          {today.map((n) => (
            <div
              key={n.path}
              className="flex flex-col bg-background p-5 sm:p-8"
            >
              <dt className="text-sm/6 text-pretty text-muted-foreground">
                {n.label}
              </dt>
              <dd className="order-first mb-3 text-4xl/none font-bold tracking-[-0.04em] text-foreground tabular-nums sm:mb-4 sm:text-6xl/none">
                <Live path={n.path} format={n.format} />
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* Wherever care happens */}
      <Section aria-labelledby="care-types-title">
        <SectionHeader
          titleId="care-types-title"
          eyebrow="Wherever care happens"
          title={
            <>
              <LiveStat path="totals.encounters" format="millions" /> moments of
              care, from homes to hospital wards.
            </>
          }
        />
        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12">
          {careTiles.map((t) => (
            <CareTile key={t.type} tile={t} />
          ))}
        </div>
      </Section>

      {/* Programmes */}
      <Section
        id="programmes"
        tone="muted"
        aria-labelledby="programmes-title"
        className="scroll-mt-16"
      >
        <SectionHeader
          titleId="programmes-title"
          eyebrow="Where CARE runs"
          title="One open core, three kinds of care."
        />
        <div className="mt-14 space-y-24 sm:mt-16 sm:space-y-32">
          {programmes.map((p) => (
            <ProgrammeChapter key={p.key} p={p} />
          ))}
        </div>
      </Section>

      {/* Every deployment */}
      <Section aria-labelledby="deployments-title">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            titleId="deployments-title"
            eyebrow="Every deployment"
            title={
              <>
                <LiveStat path="totals.live" /> live deployments, each run by
                its own government, hospital or care network.
              </>
            }
          />
          <ButtonLink
            href={METRICS_SITE}
            external
            variant="outline"
            className="shrink-0"
          >
            Per-deployment metrics
          </ButtonLink>
        </div>
        <div className="mt-12">
          <DeploymentTable />
        </div>
        <p className="mt-10 text-sm/6 text-muted-foreground">
          From each deployment’s public metrics on{' '}
          <a href={METRICS_SITE} className={linkClass}>
            metrics.ohc.network
          </a>
          , <LiveStatsDate />.
        </p>
      </Section>

      {/* Where it began */}
      <Section tone="muted" aria-labelledby="began-title">
        <StoryRow
          media={pandemicMedia}
          eyebrow={
            <span className="inline-flex items-center gap-2">
              Where it began, March 2020
              <Badge variant="neutral" size="sm">
                Retired
              </Badge>
            </span>
          }
          title="CARE was born in the COVID-19 response."
        >
          <p>
            First deployed as CoronaSafe, live from 8 March 2020. That
            deployment has since been retired.
          </p>
          <dl className="mt-8 grid grid-cols-3 gap-4 sm:gap-8">
            <BigNumber
              label="patients"
              value={
                <Live path="by_setting.pandemic.patients" format="compact" />
              }
              className="border-t border-foreground pt-4"
            />
            <BigNumber
              label="care records"
              value={
                <Live path="by_setting.pandemic.encounters" format="compact" />
              }
              className="border-t border-foreground pt-4"
            />
            <BigNumber
              label="facilities"
              value={<Live path="by_setting.pandemic.facilities" />}
              className="border-t border-foreground pt-4"
            />
          </dl>
        </StoryRow>
      </Section>

      {/* Open source */}
      <Section aria-labelledby="signals-title">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-5"
            titleId="signals-title"
            eyebrow="Built in the open"
            title="1,491 contributors, an MIT licence and a verified Digital Public Good."
            lead="CARE is listed in the DPGA registry, last evaluated on 1 July 2025."
          />
          <div className="lg:col-span-7">
            <MediaFrame>
              <DemoClip
                slug="contributors"
                label="The contributors site: 1,491 contributors over six years, an activity trend chart and recent merged pull requests"
              />
            </MediaFrame>
          </div>
        </div>
      </Section>

      <CtaBand
        title="The point is not one deployment. It is reusable capacity."
        primary={{ href: '/contact', label: 'Start a deployment conversation' }}
        secondary={{ href: '/product/care-core', label: 'Explore CARE Core' }}
      />
    </main>
  )
}
