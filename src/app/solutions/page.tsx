import {
  Blocks,
  BrainCircuit,
  Handshake,
  LayoutDashboard,
  Network,
  ShieldCheck,
} from 'lucide-react'
import type { Metadata } from 'next'

import {
  ButtonLink,
  Container,
  CtaBand,
  FeatureCard,
  FeatureGrid,
  FieldHero,
  Section,
  SectionHeader,
  StatBand,
} from '@/components/site'
import { field } from '@/lib/field-media'
import {
  siteOpenGraph,
  siteShareImage,
  siteTwitter,
} from '@/lib/share-metadata'
import { JsonLd } from './_components/blocks'
import { solutionGroups, solutions } from './_components/catalog'
import { SolutionCard } from './_components/solution-card'

const description =
  'Nine ways to run CARE: hospital management, emergency and critical care, TeleICU, mother and child health, palliative care, clinics, specialty clinics, diagnostics and pharmacy, and animal health, all on one open core.'

export const metadata: Metadata = {
  title: 'CARE Solutions - Open Healthcare Deployment Patterns',
  description,
  keywords: [
    'CARE solutions',
    'open healthcare platform',
    'open source HMIS',
    'open source HIS',
    'TeleICU',
    'emergency department software',
    'mother and child health software',
    'palliative care grid',
    'primary care clinic software',
    'dental and vision EMR',
    'lab and pharmacy software',
    'animal health EMR',
    'digital public infrastructure healthcare',
    'FHIR healthcare workflows',
  ],
  alternates: {
    canonical: '/solutions',
  },
  openGraph: {
    ...siteOpenGraph,
    title: 'CARE Solutions - Open Healthcare Deployment Patterns',
    description:
      'Hospitals, critical care, home care, maternal and child health, clinics, specialty care, labs, pharmacy and animal health, built on CARE Core.',
    url: '/solutions',
    images: [siteShareImage],
  },
  twitter: {
    ...siteTwitter,
    title: 'CARE Solutions - Open Healthcare Deployment Patterns',
    description:
      'Nine solutions, one open core: hospitals, critical care, community care, specialty care and animal health on CARE.',
    images: ['/og/ohc-landing-cover.png'],
  },
}

const principles = [
  {
    icon: Blocks,
    title: 'One core, many workflows',
    text: 'Solutions are assembled from the same CARE Core: patients, encounters, forms, orders, workspaces, plugins and APIs. Nothing forks.',
  },
  {
    icon: LayoutDashboard,
    title: 'Configured, not coded',
    text: 'Questionnaire Studio, Questionnaire Actions and Workspace Studio let each department shape its own forms, rules and screens.',
  },
  {
    icon: BrainCircuit,
    title: 'AI on clean data',
    text: 'AI stays assistive: scribing, document extraction and summaries on top of structured, audited records that clinicians review.',
  },
  {
    icon: Network,
    title: 'Records that travel',
    text: 'Referrals carry the patient between facilities and teams, so home care, clinics and hospitals see one longitudinal record.',
  },
  {
    icon: ShieldCheck,
    title: 'Yours to run',
    text: 'MIT-licensed and self-hostable, so governments and hospitals own their infrastructure and their data.',
  },
  {
    icon: Handshake,
    title: 'Built with partners',
    text: 'The foundation stewards the core and its releases. Implementation partners localise, integrate, train and contribute back.',
  },
]

const allSolutions = solutionGroups.flatMap((group) =>
  group.slugs.map((slug) => solutions[slug]),
)

export default function Solutions() {
  return (
    <main>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'CARE Solutions',
          url: 'https://ohc.network/solutions',
          description,
          hasPart: allSolutions.map((solution) => ({
            '@type': 'WebPage',
            name: solution.name,
            url: `https://ohc.network/solutions/${solution.slug}`,
            description: solution.value,
          })),
        }}
      />

      <FieldHero
        scenes={[field.clinic, field.hospital, field.teleicu, field.lab]}
      >
        <SectionHeader
          size="page"
          eyebrow="Solutions"
          title="CARE across hospitals, clinics and homes"
          lead="Explore the tools teams use for hospital admissions, remote ICU rounds, home visits, lab tests and prescriptions."
          actions={
            <>
              <ButtonLink href="#hospitals" size="xl">
                Browse solutions
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline" size="xl">
                Discuss a deployment
              </ButtonLink>
            </>
          }
        />
      </FieldHero>

      <Container className="py-6">
        <nav aria-label="Solution groups">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 sm:gap-x-10">
            {solutionGroups.map((group) => (
              <li key={group.id}>
                <a
                  href={`#${group.id}`}
                  className="inline-flex rounded-sm py-2 text-sm/6 font-semibold text-primary hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:text-base"
                >
                  {group.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      {solutionGroups.map((group, index) => (
        <Section
          key={group.id}
          id={group.id}
          className="scroll-mt-20"
          tone={index % 2 === 0 ? 'muted' : 'default'}
          aria-labelledby={`${group.id}-title`}
        >
          <SectionHeader
            eyebrow={`0${index + 1}`}
            title={group.title}
            lead={group.lead}
            titleId={`${group.id}-title`}
          />
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {group.slugs.map((slug) => (
              <SolutionCard key={slug} solution={solutions[slug]} />
            ))}
          </div>
        </Section>
      ))}

      <Section tone="primary-dark" aria-labelledby="proof-title">
        <SectionHeader
          eyebrow="In production"
          title="Running for 193 million people"
          lead="Governments run CARE across entire regions for palliative care, hospital management and TeleICU."
          titleId="proof-title"
        />
        <StatBand
          className="mt-12"
          stats={[
            { value: '4.7M', label: 'Patient-care records' },
            { value: '1.9M', label: 'Patients' },
            { value: '3,456', label: 'Facilities' },
            {
              value: '16',
              label: 'Live deployments',
              detail: 'metrics.ohc.network, 3 Dec 2026',
            },
          ]}
        />
      </Section>

      <Section aria-labelledby="principles-title">
        <SectionHeader
          eyebrow="How we think about solutions"
          title="The solution changes. The infrastructure stays shared."
          lead="This is the difference between a product catalogue and public infrastructure. Every solution reuses the same primitives, improves the same core, and avoids splitting a health system into isolated applications."
          titleId="principles-title"
        />
        <FeatureGrid columns={3} className="mt-12">
          {principles.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <CtaBand
        eyebrow="CARE 3.1"
        title="See what is new in every solution"
        lead="127 features landed in CARE 3.1, from one-screen admission to Questionnaire Actions and the plugin App Store."
        primary={{ href: '/contact', label: 'Discuss a deployment' }}
        secondary={{ href: '/releases/care-matcha', label: 'Explore CARE 3.1' }}
      />
    </main>
  )
}
