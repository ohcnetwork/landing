import {
  BadgeIndianRupee,
  Building2,
  FileText,
  Globe2,
  HeartHandshake,
  Layers3,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import type { Metadata } from 'next'

import {
  ButtonLink,
  CtaBand,
  FeatureCard,
  FeatureGrid,
  PageHero,
  Section,
  SectionHeader,
  StatBand,
} from '@/components/site'
import { Lead } from '@/components/ui/typography'
import { pageMetadata } from '@/lib/share-metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Support - Fund the Open Healthcare Commons',
  description:
    'Fund OHC Foundation to sustain CARE Core, security, documentation, release discipline, implementation ecosystem enablement, and open healthcare DPG adoption.',
  keywords:
    'fund open healthcare, OHC Foundation support, healthcare commons, CARE Core funding, digital public infrastructure sponsor',
  path: '/support',
})

const fundingSupports = [
  {
    title: 'CARE Core',
    description:
      'Shared healthcare primitives, APIs, workflows, FHIR-aligned data models and platform reliability.',
    icon: Layers3,
  },
  {
    title: 'Security and LTS',
    description:
      'Release discipline, quality assurance, vulnerability response, auditability and long-term support direction.',
    icon: ShieldCheck,
  },
  {
    title: 'Documentation and guides',
    description:
      'Implementation guides, deployment packs, technical references, training material and reusable playbooks.',
    icon: FileText,
  },
  {
    title: 'Implementation ecosystem',
    description:
      'System integrator enablement, plugin compatibility, contribution pathways and localisation support.',
    icon: Users,
  },
  {
    title: 'Assistive AI for health',
    description:
      'Human-in-the-loop documentation, voice-native forms, summarisation and safe workflow support.',
    icon: Sparkles,
  },
  {
    title: 'South-to-South reuse',
    description:
      'Deployment patterns and country-ready infrastructure that can be adapted beyond one state or programme.',
    icon: Globe2,
  },
]

const sponsorTypes = [
  {
    title: 'Visionary Sponsor',
    description:
      'Major philanthropic or institutional support for stewarding open healthcare digital public infrastructure.',
  },
  {
    title: 'Foundation Member',
    description:
      'Company, healthcare provider, implementation partner or ecosystem organisation support for long-term stewardship.',
  },
  {
    title: 'Program Sponsor',
    description:
      'Targeted support for CARE Core, security, AI documentation, palliative care, TeleICU or deployment packs.',
  },
  {
    title: 'Individual Sponsor',
    description:
      'Support from individuals who want to back open healthcare infrastructure and the OHC mission.',
  },
]

export default function Support() {
  return (
    <main>
      <PageHero
        size="page"
        align="left"
        eyebrow="Support OHC Foundation"
        title="Fund the open healthcare commons."
        lead="Help maintain the shared infrastructure, governance, security, documentation and ecosystem that make open healthcare systems possible at scale."
        actions={
          <>
            <ButtonLink href="/support/how-to-fund" size="xl">
              How to fund us
            </ButtonLink>
            <ButtonLink
              href="mailto:finance@ohc.network"
              size="xl"
              variant="outline"
            >
              Contact finance
            </ButtonLink>
            <ButtonLink href="/funding.json" size="xl" variant="ghost">
              View funding.json
            </ButtonLink>
          </>
        }
      />

      <Section spacing="compact" className="pt-0 sm:pt-0">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-5"
            eyebrow="Why fund"
            title="Funding OHC is not funding one deployment."
          />
          <div className="space-y-6 lg:col-span-7 lg:pt-10">
            <Lead>
              It funds the shared platform, governance, release practices,
              documentation, security and implementation ecosystem that make
              many deployments safer and less expensive to repeat.
            </Lead>
            <Lead>
              The foundation model lets funders support public-good
              infrastructure that governments, hospitals, NGOs and
              implementation partners can reuse without licence lock-in.
            </Lead>
          </div>
        </div>
        <StatBand
          className="mt-14"
          stats={[
            { value: '16', label: 'Live deployments on one shared core' },
            { value: '193M', label: 'People covered' },
            { value: '3,456', label: 'Facilities' },
            { value: '127', label: 'Features in CARE 3.1' },
          ]}
        />
      </Section>

      <Section tone="muted">
        <SectionHeader
          eyebrow="What support funds"
          title="The institutional work behind reusable deployments."
        />
        <FeatureGrid columns={3} className="mt-12">
          {fundingSupports.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.description}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-5"
            eyebrow="Sponsor paths"
            title="Institutional support for a public-good infrastructure layer."
            lead="Funding conversations can follow the public funding.json plans while tailoring scope, governance, reporting and compliance needs with the foundation."
          />
          <FeatureGrid columns={2} className="lg:col-span-7">
            {sponsorTypes.map((type) => (
              <FeatureCard
                key={type.title}
                icon={BadgeIndianRupee}
                title={type.title}
              >
                {type.description}
              </FeatureCard>
            ))}
          </FeatureGrid>
        </div>
      </Section>

      <Section tone="primary-dark">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-5"
            eyebrow="Start the conversation"
            title="Back the commons that health systems can own, adapt and scale."
          />
          <FeatureGrid columns={2} className="lg:col-span-7 lg:self-center">
            <FeatureCard
              icon={HeartHandshake}
              title="Grants and sponsorships"
              href="mailto:finance@ohc.network"
              linkLabel="finance@ohc.network"
            >
              Grants, sponsorships, receipts and compliance documents.
            </FeatureCard>
            <FeatureCard
              icon={Building2}
              title="Partnerships"
              href="/contact"
              linkLabel="Contact us"
            >
              Government, hospital, SI and ecosystem conversations.
            </FeatureCard>
          </FeatureGrid>
        </div>
      </Section>

      <CtaBand
        title="Ready to fund? Bank, wire and tax details are on one page."
        primary={{ href: '/support/how-to-fund', label: 'How to fund us' }}
        secondary={{ href: '/supporters', label: 'See our supporters' }}
      />
    </main>
  )
}
