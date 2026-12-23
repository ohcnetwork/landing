import {
  BadgeCheck,
  BarChart3,
  Download,
  FileText,
  Github,
  Image as ImageIcon,
  Newspaper,
  Presentation,
  Rocket,
} from 'lucide-react'
import type { Metadata } from 'next'

import {
  ButtonLink,
  CtaBand,
  FeatureCard,
  FeatureGrid,
  MediaHero,
  Section,
  SectionHeader,
  StatBand,
} from '@/components/site'
import { Muted } from '@/components/ui/typography'
import { pageMetadata } from '@/lib/share-metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Press & Media - Open Healthcare Network Foundation',
  description:
    'Media boilerplate, public facts, current metrics, CARE 3.1 resources, logos and source-aware guidance for Open Healthcare Network Foundation and CARE.',
  keywords:
    'OHC press kit, Open Healthcare Network media, CARE DPG facts, healthcare commons press, CARE 3.1',
  path: '/press-media',
})

const publicFacts = [
  {
    title: 'Foundation role',
    text: 'Open Healthcare Network Foundation stewards CARE and related open-source Digital Public Goods for healthcare.',
    icon: Newspaper,
  },
  {
    title: 'CARE DPG listing',
    text: 'CARE is listed in the Digital Public Goods registry as Care | Open Healthcare Network and is MIT licensed.',
    icon: BadgeCheck,
  },
  {
    title: 'Open source',
    text: 'CARE is built in public with open-source repositories, contribution pathways and reusable deployment patterns.',
    icon: Github,
  },
  {
    title: 'Standards-first',
    text: 'OHC public materials describe CARE around FHIR R5, SNOMED CT, LOINC, UCUM, ICD-10, ABDM and open APIs.',
    icon: FileText,
  },
]

const assets = [
  {
    title: 'Logos and brand assets',
    text: 'Use approved OHC and CARE logos from the branding repository.',
    href: 'https://github.com/ohcnetwork/branding',
    linkLabel: 'Branding repository',
    icon: ImageIcon,
  },
  {
    title: 'CARE 3.1 release',
    text: 'Feature overview, product clips and release notes for CARE 3.1.',
    href: '/releases/care-matcha',
    linkLabel: 'Release page',
    icon: Rocket,
  },
  {
    title: 'CARE 3.1 keynote',
    text: 'The launch keynote deck, with product walkthroughs and figures.',
    href: 'https://decks.ohc.network/core/care-3-1-keynote/',
    linkLabel: 'Open the deck',
    icon: Presentation,
  },
  {
    title: 'Live metrics',
    text: 'Daily snapshots of each deployment’s public metrics. Quote with the date you read them.',
    href: 'https://metrics.ohc.network',
    linkLabel: 'metrics.ohc.network',
    icon: BarChart3,
  },
  {
    title: 'Deployment map',
    text: 'Use maps with the metrics register so geography and current deployment status are not confused.',
    href: '/care_deployment_map.png',
    linkLabel: 'Download map',
    icon: Download,
  },
  {
    title: 'Verify a metric',
    text: 'Use only dated, approved metrics for press quotes, decks and fact sheets.',
    href: '/contact',
    linkLabel: 'Contact us',
    icon: BadgeCheck,
  },
]

export default function PressMedia() {
  return (
    <main>
      <MediaHero
        poster="/blog/activities/care-clinic-launch/launch.jpg"
        label="The CARE Clinic launch on stage at IMA House, Kochi, with CARE on the big screen"
        eyebrow="Press and media"
        title="Telling the story"
        accent="of CARE."
        lead="Boilerplate, numbers, photos and films for covering OHC Foundation and CARE. Check figures against the live metrics before you publish."
        actions={
          <>
            <ButtonLink href="/showcases" size="xl">
              Talks, films and press
            </ButtonLink>
            <ButtonLink
              href="mailto:support@ohc.network"
              variant="outline"
              size="xl"
            >
              Press enquiries
            </ButtonLink>
          </>
        }
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-4"
            eyebrow="Boilerplate"
            title="About Open Healthcare Network Foundation"
          />
          <blockquote className="space-y-6 rounded-xl border border-border bg-card p-6 text-base/7 text-foreground shadow-xs sm:p-8 sm:text-lg/8 lg:col-span-8">
            <p>
              Open Healthcare Network Foundation stewards open digital public
              infrastructure for healthcare. The foundation maintains CARE and
              related open-source building blocks that help governments,
              hospitals, NGOs and implementation partners deploy interoperable,
              self-hostable, standards-based health systems without vendor
              lock-in.
            </p>
            <p>
              CARE is an open-source Digital Public Good for healthcare
              workflows across hospitals, public health programmes, critical
              care, palliative care and care coordination. It is designed around
              open standards, modular architecture and real-world frontline
              adoption. CARE is used by more than 20,000 health workers in
              states home to 193 million people.
            </p>
          </blockquote>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeader
          eyebrow="Current figures"
          title="Approved numbers, with their date."
          lead="As shown on metrics.ohc.network and contributors.ohc.network on 3 December 2026. Live figures move daily."
        />
        <StatBand
          className="mt-12 lg:grid-cols-3"
          stats={[
            { value: '193M', label: 'People covered by live deployments' },
            { value: '20,375', label: 'Users' },
            { value: '3,456', label: 'Facilities' },
            { value: '4.7M', label: 'Patient-care records' },
            { value: '1.9M', label: 'Patients' },
            { value: '1,491', label: 'Contributors over six years' },
          ]}
        />
        <Muted className="mt-4">
          CARE 3.1: 127 features, 115 fixes and 487 commits from 35+
          contributors.
        </Muted>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Public facts"
          title="Use these as the publication floor."
        />
        <FeatureGrid columns={4} className="mt-12">
          {publicFacts.map((fact) => (
            <FeatureCard key={fact.title} icon={fact.icon} title={fact.title}>
              {fact.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section tone="muted">
        <SectionHeader
          eyebrow="Assets"
          title="Logos, release material, maps and sources."
        />
        <FeatureGrid columns={3} className="mt-12">
          {assets.map((asset) => (
            <FeatureCard
              key={asset.title}
              icon={asset.icon}
              title={asset.title}
              href={asset.href}
              linkLabel={asset.linkLabel}
            >
              {asset.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <CtaBand
        eyebrow="Media inquiries"
        title="For interviews, fact-checks and approved metrics, contact the OHC team."
        primary={{ href: '/contact', label: 'Contact OHC' }}
        secondary={{
          href: 'mailto:support@ohc.network',
          label: 'support@ohc.network',
        }}
      />
    </main>
  )
}
