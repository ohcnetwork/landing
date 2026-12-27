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
  careStat,
  CtaBand,
  FeatureCard,
  FeatureGrid,
  PageHero,
  Section,
  SectionHeader,
  StatBand,
} from '@/components/site'
import {
  siteOpenGraph,
  siteShareImage,
  siteTwitter,
} from '@/lib/share-metadata'
import { headline } from '@/lib/stats'
import { JsonLd } from './_components/blocks'
import { solutionGroups, solutions } from './_components/catalog'
import { SolutionCard } from './_components/solution-card'

const description =
  'Ten ways to run CARE, free and open-source healthcare software: hospital management, emergency and critical care, TeleICU, mother and child health, diabetes care, palliative care, clinics, specialty clinics, diagnostics and pharmacy, and animal health, all on one open core.'

export const metadata: Metadata = {
  title:
    'CARE Solutions - Free Open Source Healthcare Software for Every Setting',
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
    'free healthcare software',
    'free EMR',
    'open source EMR',
    'open source EHR',
    'open source hospital management system',
    'healthcare software for NGOs and governments',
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
      'Ten solutions, one open core: hospitals, critical care, community care, chronic disease, specialty care and animal health on CARE.',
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

      <PageHero
        eyebrow="Solutions"
        title="One open core. Every setting where care happens."
        lead="CARE runs ICUs and district hospitals, home-care grids and small clinics, labs, pharmacies and veterinary programmes. Pick the setting you serve and see how CARE 3.1 works there."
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
      >
        <nav aria-label="Solution groups">
          <ul className="flex flex-wrap justify-center gap-2">
            {solutionGroups.map((group) => (
              <li key={group.id}>
                <a
                  href={`#${group.id}`}
                  className="inline-flex rounded-full border border-border bg-card px-4 py-2 text-sm/5 font-medium text-foreground shadow-xs transition-colors hover:border-primary-300 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                >
                  {group.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      {solutionGroups.map((group, index) => (
        <Section
          key={group.id}
          id={group.id}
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
          title={`Running for ${headline.people} people`}
          lead="Governments run CARE across entire regions for palliative care, hospital management and TeleICU."
          titleId="proof-title"
        />
        <StatBand
          className="mt-12"
          stats={[
            careStat('encounters', {
              label: 'Patient-care records',
              detail: undefined,
            }),
            careStat('patients', { detail: undefined }),
            careStat('facilities', { detail: undefined }),
            careStat('deployments', { detail: 'metrics.ohc.network' }),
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
