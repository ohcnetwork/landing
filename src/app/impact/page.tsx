import {
  BadgeCheck,
  Code2,
  HeartPulse,
  Hospital,
  MonitorDot,
  ShieldCheck,
  Siren,
  type LucideIcon,
} from 'lucide-react'
import type { Metadata } from 'next'

import { RowList } from '@/components/company'
import {
  ButtonLink,
  CtaBand,
  DemoClip,
  FieldHero,
  MediaFrame,
  Section,
  SectionHeader,
  StatBand,
} from '@/components/site'
import { Badge } from '@/components/ui/badge'
import { Muted } from '@/components/ui/typography'
import { field, type FieldScene } from '@/lib/field-media'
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
  scene: FieldScene
  name: string
  icon: LucideIcon
  title: string
  text: string
  status?: string
  stats: { value: string; label: string }[]
  facts?: string[]
}

const programmes: Programme[] = [
  {
    name: 'Palliative care',
    scene: field.centre,
    icon: HeartPulse,
    title: 'A statewide grid for home-based care.',
    text: 'CARE runs daily operations for the Kerala Palliative Care Grid and other palliative programmes: primary care centres, NGOs, clinicians and field teams serving patients who need continuity beyond the hospital.',
    stats: [
      { value: '4', label: 'deployments' },
      { value: '2.8M', label: 'patient-care records' },
      { value: '537K', label: 'patients' },
    ],
    facts: ['1,300+ primary care centres', '1,300+ NGOs'],
  },
  {
    name: 'Hospital management (HMIS)',
    scene: field.hospital,
    icon: Hospital,
    title: 'One patient record across departments.',
    text: 'CARE HMIS supports registration, encounters, notes, orders, labs, pharmacy, billing, reporting and analytics, with live deployments in Kerala, Karnataka, Jharkhand, Assam and Manipur.',
    stats: [
      { value: '5', label: 'deployments' },
      { value: '1.3M', label: 'patient-care records' },
      { value: '927.6K', label: 'patients' },
    ],
    facts: ['100+ hospitals'],
  },
  {
    name: 'TeleICU',
    scene: field.imphal,
    icon: MonitorDot,
    title: 'ICU rounds with a remote specialist.',
    text: 'CARE supports hub-and-spoke ICU workflows: live bedside cameras and monitors let specialists review patients in hospitals across states.',
    stats: [
      { value: '7', label: 'deployments' },
      { value: '100.5K', label: 'patient-care records' },
      { value: '98.1K', label: 'patients' },
    ],
    facts: ['120+ hospitals', '7 states'],
  },
  {
    name: 'Pandemic response',
    scene: field.oxygen,
    icon: Siren,
    status: 'Retired',
    title: 'Where CARE began, in March 2020.',
    text: 'CARE was first deployed for COVID-19 response on care.coronasafe.network, live from 8 March 2020. That deployment has since been retired.',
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

const validationSignals = [
  {
    title: 'Verified Digital Public Good',
    text: 'CARE is listed in the DPGA registry and was last evaluated on 01.07.2025.',
    icon: BadgeCheck,
  },
  {
    title: 'MIT licensed',
    text: 'The core stays reusable for governments, hospitals, NGOs and implementation partners.',
    icon: ShieldCheck,
  },
  {
    title: 'Open-source community',
    text: '1,491 contributors have built CARE in public over six years.',
    icon: Code2,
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
      , daily snapshots of each deployment&apos;s public metrics, 3 December
      2026.
    </Muted>
  )
}

export default function Impact() {
  return (
    <main>
      <FieldHero
        scenes={[
          field.oxygen,
          field.ward,
          field.response,
          field.teleicu,
          field.hospital,
          field.bhutan,
        ]}
      >
        <SectionHeader
          size="page"
          eyebrow="Impact"
          title="3,456 facilities use CARE"
          lead="From home visits in Kerala to remote ICU rounds in Jharkhand, CARE supports teams across health systems that cover 193 million people."
          actions={
            <>
              <ButtonLink href={METRICS_URL} external size="xl">
                Explore live metrics
              </ButtonLink>
              <ButtonLink
                href="/releases/care-matcha"
                size="xl"
                variant="outline"
              >
                What&apos;s new in CARE 3.1
              </ButtonLink>
            </>
          }
        />
      </FieldHero>

      <Section aria-labelledby="snapshot-title">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <SectionHeader
            titleId="snapshot-title"
            eyebrow="Snapshot"
            title="CARE by the numbers"
            lead="Coverage counts everyone in the regions these programmes serve. The patient count shows how many people teams have registered in CARE."
          />
          <MediaFrame>
            <DemoClip
              slug="metrics"
              label="CARE metrics dashboard showing records by care type and deployment"
            />
          </MediaFrame>
        </div>
        <StatBand
          className="mt-12 lg:grid-cols-3"
          stats={[
            { value: '193M', label: 'People in the coverage area' },
            { value: '16', label: 'Live deployments' },
            { value: '3,456', label: 'Facilities' },
            { value: '4.7M', label: 'Patient-care records' },
            { value: '1.9M', label: 'Patients registered' },
            { value: '20,375', label: 'Care-team users' },
          ]}
        />
        <MetricsSource className="mt-4" />
      </Section>

      <Section tone="muted" aria-labelledby="programmes-title">
        <SectionHeader
          titleId="programmes-title"
          eyebrow="Where CARE runs"
          title="CARE in the field"
          lead="See how teams use CARE in homes, hospitals and specialist hubs, and where it began during the pandemic."
        />
        <ul role="list" className="mt-12 grid gap-4 sm:gap-6 lg:grid-cols-2">
          {programmes.map((programme) => (
            <li
              key={programme.name}
              className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-xs"
            >
              <figure>
                <img
                  src={programme.scene.image}
                  alt={programme.scene.alt}
                  loading="lazy"
                  className="aspect-video w-full object-cover object-[center_25%]"
                />
                <figcaption className="px-6 pt-3 text-sm text-muted-foreground sm:px-8">
                  {programme.scene.location}
                </figcaption>
              </figure>
              <div className="flex grow flex-col p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary-50 text-primary-800 ring-1 ring-primary-100 ring-inset">
                    <programme.icon
                      className="size-5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-sm/6 font-semibold text-primary">
                    {programme.name}
                  </p>
                  {programme.status && (
                    <Badge variant="neutral" size="sm">
                      {programme.status}
                    </Badge>
                  )}
                </div>
                <h3 className="mt-5 text-xl/7 font-semibold tracking-tight text-balance text-foreground sm:text-2xl/8">
                  {programme.title}
                </h3>
                <p className="mt-3 grow text-base/7 text-pretty text-muted-foreground">
                  {programme.text}
                </p>
                <dl className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-lg bg-border ring-1 ring-border">
                  {programme.stats.map((stat) => (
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
                {programme.facts && (
                  <ul role="list" className="mt-4 flex flex-wrap gap-2">
                    {programme.facts.map((fact) => (
                      <li key={fact}>
                        <Badge variant="primary" size="md">
                          {fact}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ul>
        <MetricsSource className="mt-6" />
      </Section>

      <Section aria-labelledby="care-types-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-5"
            titleId="care-types-title"
            eyebrow="From hospital wards to patients' homes"
            title="Most care recorded on CARE happens at home."
            lead="Share of 4.2 million patient-care records by type of care, across all deployments."
          />
          <ul role="list" className="space-y-5 lg:col-span-7 lg:pt-10">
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
                  className="mt-2 h-2.5 overflow-hidden rounded-full bg-muted"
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
      </Section>

      <Section tone="muted" aria-labelledby="map-title">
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
            eyebrow="CARE deployments map"
            title="Deployment proof should be visible and current."
            lead="The map shows where CARE-powered programmes run across public health, hospitals, critical care and community care. For live, per-deployment figures, use the metrics site."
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

      <Section tone="primary-dark" aria-labelledby="signals-title">
        <SectionHeader
          titleId="signals-title"
          eyebrow="Beyond deployments"
          title="Public-good signals that outlast any one programme."
          lead="OHC's impact is not only the software in the field. It is the community, licence, standards discipline and external validation that make CARE reusable."
        />
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <RowList className="lg:col-span-5" rows={validationSignals} />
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
        lead="CARE gives health systems a shared operating layer they can adapt, own and extend. OHC Foundation keeps that layer open, governed and ready for the next programme."
        primary={{ href: '/contact', label: 'Start a deployment conversation' }}
        secondary={{ href: '/product/care-core', label: 'Explore CARE Core' }}
      />
    </main>
  )
}
