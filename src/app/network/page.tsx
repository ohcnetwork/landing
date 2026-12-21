import type { Metadata } from 'next'

import { links } from '@/components/developers/resources'
import { TextLink } from '@/components/developers/text-link'
import {
  ButtonLink,
  CtaBand,
  MediaHero,
  PhotoMosaic,
  Section,
  SectionHeader,
  StatBand,
} from '@/components/site'
import { pageMetadata } from '@/lib/share-metadata'

export const metadata: Metadata = pageMetadata({
  title: 'The Network - OHC Ecosystem',
  description:
    'The OHC network brings together governments, hospitals, implementation partners, clinicians, 1,491 open-source contributors, funders and standards collaborators around CARE, running in 16 live deployments.',
  keywords:
    'OHC ecosystem, open healthcare network, CARE contributors, healthcare implementation partners, clinical community, digital public goods',
  path: '/network',
})

const ecosystem = [
  {
    src: '/blog/photos/tamil-nadu-health-minister-nhm-team.jpg',
    alt: 'The OHC team with Tamil Nadu’s Health Minister and the NHM Tamil Nadu team',
    caption: 'Governments',
    meta: 'Own and run CARE across a state',
    href: '/solutions',
  },
  {
    src: '/field/ramgarh-emergency.webp',
    alt: 'The 24x7 emergency entrance at Sadar Hospital, Ramgarh',
    caption: 'Hospitals',
    meta: 'Run their day on it, with no licence fees',
    href: '/solutions/hospital-management',
  },
  {
    src: '/field/jnims-glass-table.webp',
    alt: 'Partners and clinicians at a working session in the JNIMS hub room',
    caption: 'Implementation partners',
    meta: 'Localise, train and support',
    href: '/ecosystem/implementation-partners',
  },
  {
    src: '/field/gh-doctor-mask.webp',
    alt: 'A doctor in a mask and glasses at a hospital in Northeast India',
    caption: 'Clinicians',
    meta: 'Shape workflows, forms and AI',
    href: '/ecosystem/clinicians',
    wide: true,
  },
  {
    src: '/field/gh-dev-talk.webp',
    alt: 'Developers talk through a change at the OHC office',
    caption: 'Developers',
    meta: 'Maintain the core and build plugins',
    href: '/developers',
    wide: true,
  },
  {
    src: '/field/gh-hills-road.webp',
    alt: 'A car on a muddy forest road in Northeast India',
    caption: 'Funders',
    meta: 'Sustain the commons',
    href: '/support/how-to-fund',
    wide: true,
  },
]

const milestones = [
  {
    period: '2020',
    image: '/home/photos/oxygen-beds-800.webp',
    alt: 'Rows of beds with oxygen points in a COVID care centre in Ernakulam, 2021',
    title: 'Pandemic response roots',
    text: 'CARE began as open-source infrastructure for health system coordination during the COVID-19 response.',
  },
  {
    period: 'Recognition',
    image: '/field/teleicu-care-screen.webp',
    alt: 'CARE’s inpatient view on a hub screen, beside a live camera feed',
    title: 'Digital Public Good verification',
    text: 'CARE is listed in the Digital Public Goods registry as Care | Open Healthcare Network with MIT license.',
  },
  {
    period: 'Critical care',
    image: '/field/teleicu-hub-wide.webp',
    alt: 'Doctors at the TeleICU hub in Ranchi',
    title: 'Critical care and TeleICU',
    text: 'CARE evolved to support hub-and-spoke critical care workflows and TeleICU integrations.',
  },
  {
    period: 'Beyond the hospital',
    image: '/field/arike-nurse.webp',
    alt: 'An Arike palliative care nurse listens to a patient’s chest at home',
    title: 'HMIS and palliative care',
    text: 'The platform now supports broader hospital, community, and home-based care workflows.',
  },
  {
    period: 'Today',
    image: '/field/office-night.webp',
    alt: 'An engineer at the whiteboard in the CARE office',
    title: 'Foundation stewardship',
    text: 'OHC Foundation is the neutral home for governance, quality, security and documentation.',
  },
]

const commons = [
  {
    title: 'Open-source contribution',
    text: 'Fixes and features land in one shared codebase.',
  },
  {
    title: 'Clinical workflow feedback',
    text: 'Frontline teams tell maintainers what the bedside needs.',
  },
  {
    title: 'Implementation playbooks',
    text: 'What one deployment learns, the next one reuses.',
  },
  {
    title: 'Reusable standards work',
    text: 'FHIR resources and terminology bindings, shared by all.',
  },
]

export default function Network() {
  return (
    <main>
      <MediaHero
        poster="/field/review-audience.webp"
        label="Doctors and the OHC team at the CARE Review at JNIMS, Imphal"
        eyebrow="The OHC Network"
        title="Built together,"
        accent="in the open."
        lead="Governments, hospitals, partners, clinicians, developers and funders, all building on one shared core."
        actions={
          <>
            <ButtonLink href="#ecosystem" size="xl">
              Find your place
            </ButtonLink>
            <ButtonLink href="/developers" variant="outline" size="xl">
              Developer community
            </ButtonLink>
          </>
        }
      />

      <Section
        id="ecosystem"
        aria-labelledby="ecosystem-title"
        className="scroll-mt-16"
      >
        <SectionHeader
          eyebrow="Ecosystem"
          title="A shared core, many roles."
          titleId="ecosystem-title"
        />
        <PhotoMosaic className="mt-12" tiles={ecosystem} />
      </Section>

      <Section tone="ink" aria-labelledby="reach-title">
        <SectionHeader
          eyebrow="The network today"
          title="Running live, built by a community."
          titleId="reach-title"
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
              value: '1,491',
              label: 'Open-source contributors',
              detail: 'over six years',
            },
          ]}
        />
        <p className="mt-4 text-sm/6 text-muted-foreground">
          Source:{' '}
          <TextLink href={links.metrics} arrow={false}>
            metrics.ohc.network
          </TextLink>{' '}
          and{' '}
          <TextLink href={links.contributors} arrow={false}>
            contributors.ohc.network
          </TextLink>
          , December 2026.
        </p>
      </Section>

      <Section aria-labelledby="journey-title">
        <SectionHeader
          eyebrow="Journey"
          title="From a pandemic war room to a healthcare commons."
          titleId="journey-title"
        />
        <ol className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {milestones.map((item) => (
            <li key={item.title}>
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="block h-full w-full object-cover"
                />
              </div>
              <p className="mt-4 text-sm/6 font-semibold text-primary">
                {item.period}
              </p>
              <h3 className="mt-1 text-base/7 font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-1 text-sm/6 text-pretty text-muted-foreground">
                {item.text}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="muted" aria-labelledby="commons-title">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted lg:col-span-6">
            <img
              src={'/field/jnims-corridor.webp'}
              alt="Patients and staff in a corridor at JNIMS, Imphal"
              loading="lazy"
              decoding="async"
              className="block h-full w-full object-cover"
            />
          </div>
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="Commons model"
              title="Not a vendor channel. What one deployment learns, all of them get."
              titleId="commons-title"
            />
            <dl className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {commons.map((c) => (
                <div key={c.title} className="border-t border-border pt-4">
                  <dt className="text-base/7 font-semibold text-foreground">
                    {c.title}
                  </dt>
                  <dd className="mt-1 text-sm/6 text-muted-foreground">
                    {c.text}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Join the network."
        lead="Deploy CARE, contribute code, review clinical workflows or fund the commons."
        primary={{ href: '/contact', label: 'Talk to us' }}
        secondary={{ href: '/developers', label: 'Start contributing' }}
      />
    </main>
  )
}
