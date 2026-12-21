import type { Metadata } from 'next'

import {
  ButtonLink,
  CtaBand,
  DemoClip,
  MediaFrame,
  MediaHero,
  Section,
  SectionHeader,
  StatBand,
  StoryRow,
  type StoryMedia,
} from '@/components/site'
import { Badge } from '@/components/ui/badge'
import { Muted } from '@/components/ui/typography'
import { pageMetadata } from '@/lib/share-metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Impact - CARE in the Field',
  description:
    'CARE is live for 193 million people: 16 deployments, 3,456 facilities, 4.7 million patient-care records and 1.9 million patients across palliative care, hospital management and TeleICU.',
  keywords:
    'OHC impact, CARE deployments, TeleICU, Kerala Palliative Care Grid, CARE HMIS, open source healthcare impact, CARE metrics',
  path: '/impact',
})

const METRICS_URL = 'https://metrics.ohc.network'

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
    stats: [
      { value: '4', label: 'deployments' },
      { value: '2.8M', label: 'patient-care records' },
      { value: '537K', label: 'patients' },
    ],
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
    stats: [
      { value: '5', label: 'deployments' },
      { value: '1.3M', label: 'patient-care records' },
      { value: '927.6K', label: 'patients' },
    ],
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
    stats: [
      { value: '7', label: 'deployments' },
      { value: '100.5K', label: 'patient-care records' },
      { value: '98.1K', label: 'patients' },
    ],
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
      { value: '535K', label: 'patient-care records' },
      { value: '334K', label: 'patients' },
      { value: '465', label: 'facilities' },
    ],
  },
]

const careTypes = [
  { label: 'Home health', share: 64, count: '2.7M' },
  { label: 'Ambulatory (outpatient)', share: 29, count: '1.2M' },
  { label: 'Inpatient', share: 4.5, count: '190.3K' },
  { label: 'Emergency', share: 1.0, count: '40.8K' },
  { label: 'Virtual, including TeleICU', share: 0.8, count: '32.3K' },
  { label: 'Observation', share: 0.4, count: '17.9K' },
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
      , each deployment&apos;s public metrics, 3 December 2026.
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
        accent="193 million people."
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
            {
              value: '193M',
              label: 'People covered',
              detail: 'in the eight states that run CARE state-wide',
            },
            {
              value: '20,833',
              label: 'Users',
              detail: 'nurses, doctors and staff with a CARE account',
            },
            {
              value: '3,457',
              label: 'Facilities',
              detail: 'from medical colleges to primary health centres',
            },
            {
              value: '4.9M',
              label: 'Patient care recorded',
              detail: 'visits, admissions and ICU stays logged in CARE',
            },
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
          , 21 December 2026.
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
              title="Most care recorded on CARE happens at home."
            />
            <div className="mt-10 aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
              <img
                src={'/field/gh-consultation.webp'}
                alt="A doctor and a nurse consult by a sunlit window"
                loading="lazy"
                decoding="async"
                className="block h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="text-sm/6 text-muted-foreground">
              Share of 4.2 million patient-care records by type of care.
            </p>
            <ul role="list" className="mt-6 space-y-5">
              {careTypes.map((type) => (
                <li key={type.label}>
                  <div className="flex items-baseline justify-between gap-4 text-sm/6 sm:text-base/7">
                    <span className="font-medium text-foreground">
                      {type.label}
                    </span>
                    <span className="text-muted-foreground tabular-nums">
                      {type.count} · {type.share}%
                    </span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="mt-2 h-2.5 overflow-hidden rounded-full bg-background"
                  >
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${Math.max(type.share, 1)}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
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
