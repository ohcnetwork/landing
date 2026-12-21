import type { Metadata } from 'next'

import {
  ButtonLink,
  careStat,
  CtaBand,
  DemoClip,
  LiveStatsDate,
  MediaFrame,
  MediaHero,
  Section,
  SectionHeader,
  StatBand,
  type StoryMedia,
  StoryRow,
} from '@/components/site'
import { Badge } from '@/components/ui/badge'
import { Muted } from '@/components/ui/typography'
import { pageMetadata } from '@/lib/share-metadata'
import {
  fmtCompact,
  fmtInt,
  fmtMillionWords,
  fmtPlus,
  headline,
  METRICS_SITE,
  setting,
  type SettingKey,
  stats,
} from '@/lib/stats'

export const metadata: Metadata = pageMetadata({
  title: 'Impact - CARE in the Field',
  description: `CARE is live for ${headline.people} people: ${headline.deployments} deployments, ${headline.facilities} facilities, ${fmtMillionWords(stats.totals.encounters)} patient-care records and ${fmtMillionWords(stats.totals.patients)} patients across palliative care, hospital management and TeleICU.`,
  keywords:
    'OHC impact, CARE deployments, TeleICU, Kerala Palliative Care Grid, CARE HMIS, open source healthcare impact, CARE metrics',
  path: '/impact',
})

const METRICS_URL = METRICS_SITE

/** Deployments, patient care recorded and patients for one care setting, live. */
function settingStats(key: SettingKey) {
  const c = setting(key)
  return [
    { value: String(c.deployments), label: 'deployments' },
    { value: fmtCompact(c.encounters), label: 'patient-care records' },
    { value: fmtCompact(c.patients), label: 'patients' },
  ]
}

interface Programme {
  name: string
  media: StoryMedia
  title: string
  text: string
  status?: string
  stats: { value: string; label: string }[]
  facts?: string[]
}

const programmes: Programme[] = [
  {
    name: 'Palliative care',
    media: {
      kind: 'clip',
      src: '/impact/clips/home-care.mp4',
      poster: '/impact/clips/home-care.webp',
      label:
        'An Arike palliative care nurse leaves the office and her car arrives at a patient’s home',
    },
    title: 'A statewide grid for care at home.',
    text: 'The Kerala Palliative Care Grid runs on CARE: health centres, NGOs and field nurses following patients beyond the hospital.',
    stats: settingStats('palliative'),
    facts: ['1,300+ primary care centres', '1,300+ NGOs'],
  },
  {
    name: 'Hospital management (HMIS)',
    media: {
      kind: 'clip',
      src: '/impact/clips/district-hospital.mp4',
      poster: '/impact/clips/district-hospital.webp',
      label:
        'A registration clerk at Sadar Hospital, Ramgarh, enters a patient’s details in CARE while he waits at the window',
    },
    title: 'From registration to discharge, across states.',
    text: 'Live in Kerala, Karnataka, Jharkhand, Assam and Manipur.',
    stats: settingStats('hmis'),
    facts: ['100+ hospitals'],
  },
  {
    name: 'TeleICU',
    media: {
      kind: 'clip',
      src: '/impact/clips/teleicu.mp4',
      poster: '/impact/clips/teleicu.webp',
      label: 'A doctor explains how remote rounds work at the TeleICU hub',
    },
    title: 'A specialist for every district ICU.',
    text: 'Live cameras and monitors let intensivists at a hub round on patients in hospitals across states.',
    stats: settingStats('teleicu'),
    facts: ['120+ hospitals', '7 states'],
  },
  {
    name: 'Pandemic response',
    media: {
      kind: 'clip',
      src: '/impact/clips/field-hospital.mp4',
      poster: '/impact/clips/field-hospital.webp',
      label:
        'Rows of beds fill the COVID first-line treatment centre at Adlux, Ernakulam, 2020',
    },
    status: 'Retired',
    title: 'Where CARE began, in March 2020.',
    text: 'CARE was first deployed for the COVID-19 response as CoronaSafe, live from 8 March 2020. That deployment has since been retired.',
    stats: [
      {
        value: fmtCompact(setting('pandemic').encounters),
        label: 'patient-care records',
      },
      { value: fmtCompact(setting('pandemic').patients), label: 'patients' },
      { value: fmtInt(setting('pandemic').facilities), label: 'facilities' },
    ],
  },
]

// Patient care recorded by kind of encounter, live deployments only.
const byType = stats.totals.encounters_by_type
const typedCare = Object.values(byType).reduce((a, n) => a + n, 0)
const careTypes = [
  {
    value: fmtCompact(byType.hh ?? 0),
    label: 'home health records',
    detail: 'Nurses and palliative teams caring for people at home',
  },
  {
    value: fmtCompact(byType.amb ?? 0),
    label: 'outpatient records',
    detail: 'Primary health centres, clinics and hospital OPDs',
  },
  {
    value: fmtPlus(byType.imp ?? 0),
    label: 'inpatient records',
    detail: 'Ward stays in district hospitals and medical colleges',
  },
  {
    value: fmtPlus(byType.emer ?? 0),
    label: 'emergency records',
    detail: 'Casualty and emergency departments',
  },
  {
    value: fmtPlus(byType.vr ?? 0),
    label: 'virtual care records',
    detail: 'Including TeleICU, specialists reaching critical patients',
  },
  {
    value: fmtCompact(byType.obsenc ?? 0),
    label: 'observation records',
    detail: 'Short stays under close watch',
  },
]

function MetricsSource({ className }: { className?: string }) {
  return (
    <Muted className={className}>
      Source:{' '}
      <a
        href={METRICS_URL}
        className="font-medium text-primary underline-offset-4 hover:underline"
      >
        metrics.ohc.network
      </a>
      , each deployment&apos;s public metrics, <LiveStatsDate />.
    </Muted>
  )
}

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
        accent={`${headline.people} people.`}
        lead="Governments run CARE across whole states, from ICUs to patients’ homes."
        actions={
          <>
            <ButtonLink href={METRICS_URL} external size="xl">
              Explore live metrics
            </ButtonLink>
            <ButtonLink href="#programmes" variant="outline" size="xl">
              Where CARE runs
            </ButtonLink>
          </>
        }
      />

      <Section tone="ink" aria-labelledby="snapshot-title">
        <SectionHeader
          titleId="snapshot-title"
          eyebrow="CARE today"
          title="By the numbers"
        />
        <StatBand
          className="mt-12"
          stats={[
            careStat('people'),
            careStat('users'),
            careStat('facilities'),
            careStat('encounters'),
          ]}
        />
        <Muted className="mt-4">
          Source:{' '}
          <a
            href={METRICS_URL}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            metrics.ohc.network
          </a>
          , <LiveStatsDate />.
        </Muted>
      </Section>

      <Section
        id="programmes"
        aria-labelledby="programmes-title"
        className="scroll-mt-16"
      >
        <SectionHeader
          titleId="programmes-title"
          eyebrow="Where CARE runs"
          title="One core, many kinds of care."
        />
        <div className="mt-16 space-y-20 sm:space-y-28">
          {programmes.map((p, i) => (
            <StoryRow
              key={p.name}
              reverse={i % 2 === 1}
              media={p.media}
              eyebrow={
                <span className="inline-flex items-center gap-2">
                  {p.name}
                  {p.status ? (
                    <Badge variant="neutral" size="sm">
                      {p.status}
                    </Badge>
                  ) : null}
                </span>
              }
              title={p.title}
            >
              <p>{p.text}</p>
              <dl className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-lg bg-border ring-1 ring-border">
                {p.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col-reverse gap-1 bg-soft-background p-3 sm:p-4"
                  >
                    <dt className="text-xs/5 text-muted-foreground sm:text-sm/5">
                      {stat.label}
                    </dt>
                    <dd className="text-lg font-bold tracking-tight text-foreground tabular-nums sm:text-2xl">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
              {p.facts ? (
                <ul role="list" className="mt-4 flex flex-wrap gap-2">
                  {p.facts.map((fact) => (
                    <li key={fact}>
                      <Badge variant="primary" size="md">
                        {fact}
                      </Badge>
                    </li>
                  ))}
                </ul>
              ) : null}
            </StoryRow>
          ))}
        </div>
        <MetricsSource className="mt-16" />
      </Section>

      <Section tone="muted" aria-labelledby="care-types-title">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              titleId="care-types-title"
              eyebrow="From hospital wards to patients’ homes"
              title="CARE goes wherever care happens, from homes to hospital wards."
            />
            <div className="mt-10 aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
              <img
                src={'/field/gh-consultation.webp'}
                alt="A TeleICU specialist and a colleague talk over laptops by a sunlit window"
                loading="lazy"
                decoding="async"
                className="block h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="text-sm/6 text-muted-foreground">
              {fmtMillionWords(typedCare)} patient-care records, wherever care
              happens.
            </p>
            <StatBand stats={careTypes} className="mt-6 lg:grid-cols-2" />
          </div>
        </div>
      </Section>

      <Section aria-labelledby="map-title">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <MediaFrame>
              <img
                src="/impact/care-deployment-map.jpg"
                alt="Map of India highlighting states with CARE deployments: Telangana, Karnataka, Andhra Pradesh, Kerala, Puducherry, Jharkhand, Assam, Sikkim, Nagaland, Manipur and Meghalaya, with the facilities in each"
                width={1600}
                height={1220}
                loading="lazy"
                className="h-auto w-full rounded-xl bg-card"
              />
            </MediaFrame>
          </div>
          <SectionHeader
            className="lg:col-span-5"
            titleId="map-title"
            eyebrow="Deployments map"
            title="Where CARE runs in India."
            actions={
              <>
                <ButtonLink href="/care_deployment_map.png" variant="outline">
                  Download full map
                </ButtonLink>
                <ButtonLink href={METRICS_URL} external variant="outline">
                  Per-deployment metrics
                </ButtonLink>
              </>
            }
          />
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="signals-title">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-5"
            titleId="signals-title"
            eyebrow="Beyond deployments"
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
