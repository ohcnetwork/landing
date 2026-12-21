import {
  BookOpenCheck,
  Building2,
  Code2,
  GitPullRequest,
  HeartHandshake,
  Hospital,
  Landmark,
  Languages,
  MessagesSquare,
  Stethoscope,
} from 'lucide-react'
import type { Metadata } from 'next'

import { links } from '@/components/developers/resources'
import { TextLink } from '@/components/developers/text-link'
import {
  ButtonLink,
  CtaBand,
  FeatureCard,
  FeatureGrid,
  FieldHero,
  Section,
  SectionHeader,
  StatBand,
} from '@/components/site'
import { field } from '@/lib/field-media'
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
    title: 'Governments',
    description:
      'Deploy open, standards-based infrastructure with local ownership and long-term public-sector control.',
    icon: Landmark,
    href: '/solutions',
    linkLabel: 'Solutions',
  },
  {
    title: 'Hospitals',
    description:
      'Adopt practical HMIS and EMR workflows without license lock-in.',
    icon: Hospital,
    href: '/solutions/hospital-management',
    linkLabel: 'Hospital management',
  },
  {
    title: 'Implementation partners',
    description:
      'Localize, integrate, train, support, and contribute back to the shared core.',
    icon: Building2,
    href: '/ecosystem/implementation-partners',
    linkLabel: 'For partners',
  },
  {
    title: 'Clinicians',
    description:
      'Shape clinical workflows, forms, terminology, safety, and assistive AI behavior.',
    icon: Stethoscope,
    href: '/ecosystem/clinicians',
    linkLabel: 'For clinicians',
  },
  {
    title: 'Developers',
    description:
      'Maintain open-source healthcare infrastructure used in real care settings, and build plugins on top of it.',
    icon: Code2,
    href: '/developers',
    linkLabel: 'For developers',
  },
  {
    title: 'Funders',
    description:
      'Sustain the public-good infrastructure, release discipline, documentation, and ecosystem.',
    icon: HeartHandshake,
    href: '/support/how-to-fund',
    linkLabel: 'How to fund',
  },
]

const milestones = [
  {
    period: '2020',
    title: 'Pandemic response roots',
    text: 'CARE began as open-source infrastructure for health system coordination during the COVID-19 response.',
  },
  {
    period: 'Recognition',
    title: 'Digital Public Good verification',
    text: 'CARE is listed in the Digital Public Goods registry as Care | Open Healthcare Network with MIT license.',
  },
  {
    period: 'Critical care',
    title: 'Critical care and TeleICU',
    text: 'CARE evolved to support hub-and-spoke critical care workflows and TeleICU integrations.',
  },
  {
    period: 'Beyond the hospital',
    title: 'HMIS and palliative care',
    text: 'The platform now supports broader hospital, community, and home-based care workflows.',
  },
  {
    period: 'Today',
    title: 'Foundation stewardship',
    text: 'OHC Foundation provides the neutral institutional home for governance, quality, security, documentation, and ecosystem enablement.',
  },
]

const commons = [
  {
    title: 'Open-source contribution',
    icon: GitPullRequest,
    text: 'Fixes and features land in one shared codebase.',
  },
  {
    title: 'Clinical workflow feedback',
    icon: MessagesSquare,
    text: 'Frontline teams tell maintainers what the bedside needs.',
  },
  {
    title: 'Implementation playbooks',
    icon: BookOpenCheck,
    text: 'What one deployment learns, the next one reuses.',
  },
  {
    title: 'Reusable standards work',
    icon: Languages,
    text: 'FHIR resources and terminology bindings, shared by all.',
  },
]

export default function Network() {
  return (
    <main>
      <FieldHero
        scenes={[field.devDay, field.indiaFoss, field.imphal, field.homeCare]}
      >
        <SectionHeader
          size="page"
          eyebrow="The OHC Network"
          title="The people behind CARE"
          lead="Clinicians, developers and public health teams work together on CARE. A change that starts in a ward can become a tool that hospitals everywhere share."
          actions={
            <>
              <ButtonLink href="/ecosystem/implementation-partners" size="xl">
                Implementation partners
              </ButtonLink>
              <ButtonLink href="/developers" size="xl" variant="outline">
                Developer community
              </ButtonLink>
            </>
          }
        />
      </FieldHero>

      <Section aria-labelledby="ecosystem-title">
        <SectionHeader
          eyebrow="Ecosystem"
          title="A shared core, many roles."
          lead="Each group brings something the others cannot. Together they keep CARE useful, safe and sustainable."
          titleId="ecosystem-title"
        />
        <FeatureGrid columns={3} className="mt-12">
          {ecosystem.map((item) => (
            <FeatureCard
              key={item.title}
              icon={item.icon}
              title={item.title}
              href={item.href}
              linkLabel={item.linkLabel}
            >
              {item.description}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section tone="primary-dark" aria-labelledby="reach-title">
        <SectionHeader
          eyebrow="The network today"
          title="Running live, built in the open."
          lead="Governments run CARE across entire regions for palliative care, hospital management and TeleICU. The code behind it is written by a community, not a vendor."
          titleId="reach-title"
        />
        <StatBand
          className="mt-12"
          stats={[
            {
              value: '16',
              label: 'Live deployments',
              detail: 'Covering 193M people',
            },
            { value: '3,456', label: 'Facilities' },
            { value: '20,375', label: 'Care-team users' },
            {
              value: '1,491',
              label: 'Open-source contributors',
              detail: 'Over six years',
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
          , 3 December 2026.
        </p>
      </Section>

      <Section aria-labelledby="journey-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeader
                eyebrow="Journey"
                title="From crisis response to a foundation-stewarded healthcare commons."
                lead="CARE started in a pandemic. It has grown into open healthcare infrastructure under neutral stewardship, used from ICUs to patients' homes."
                titleId="journey-title"
              />
            </div>
          </div>
          <ol className="relative space-y-8 border-l border-border pl-8 lg:col-span-7">
            {milestones.map((item) => (
              <li key={item.title} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[2.3125rem] size-3 rounded-full bg-primary ring-4 ring-background"
                />
                <p className="text-sm/6 font-semibold text-primary">
                  {item.period}
                </p>
                <h3 className="mt-1 text-lg/7 font-semibold text-foreground sm:text-xl/8">
                  {item.title}
                </h3>
                <p className="mt-2 text-base/7 text-pretty text-muted-foreground">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="commons-title">
        <SectionHeader
          eyebrow="Commons model"
          title="The network is not a vendor channel. It is how the commons stays useful."
          lead="A foundation-led ecosystem lets many institutions build and deploy CARE while sharing improvements, avoiding fragmentation, and giving health systems more control over technology and data."
          titleId="commons-title"
        />
        <FeatureGrid columns={4} className="mt-12">
          {commons.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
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
