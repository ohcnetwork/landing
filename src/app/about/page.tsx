import {
  BadgeCheck,
  BookOpen,
  GitBranch,
  Landmark,
  Layers,
  LockKeyhole,
  Puzzle,
  Scale,
  ShieldCheck,
  Stethoscope,
  Users,
  Wallet,
} from 'lucide-react'
import type { Metadata } from 'next'

import { RowList } from '@/components/company'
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
import { Lead, Muted } from '@/components/ui/typography'
import { field } from '@/lib/field-media'
import { pageMetadata } from '@/lib/share-metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Foundation - Mission and Stewardship',
  description:
    'Open Healthcare Network Foundation is the neutral steward of CARE and related open healthcare Digital Public Goods, now live for 193 million people across 16 deployments.',
  keywords:
    'Open Healthcare Network Foundation, open healthcare foundation, healthcare commons, CARE stewardship, digital public infrastructure',
  path: '/about',
})

const principles = [
  {
    title: 'Open by default',
    description:
      'MIT-licensed software, open standards, open APIs and public contribution pathways.',
    icon: GitBranch,
  },
  {
    title: 'Neutral stewardship',
    description:
      'A shared home where governments, hospitals, vendors, NGOs, funders and contributors can collaborate.',
    icon: Scale,
  },
  {
    title: 'Standards-first',
    description:
      'FHIR, SNOMED CT, LOINC, UCUM, ICD-10, ABDM alignment, terminology bindings and interoperable APIs.',
    icon: BadgeCheck,
  },
  {
    title: 'Long-term trust',
    description:
      'Release discipline, security, documentation, quality assurance and implementation ecosystem enablement.',
    icon: ShieldCheck,
  },
]

const stewardship = [
  {
    title: 'CARE Core and common healthcare primitives',
    icon: Layers,
  },
  { title: 'CARE Apps and implementation patterns', icon: Puzzle },
  { title: 'Standards and terminology alignment', icon: BadgeCheck },
  { title: 'Security, quality and release processes', icon: LockKeyhole },
  {
    title: 'Developer, clinician and implementation communities',
    icon: Stethoscope,
  },
  {
    title: 'Documentation, funding and ecosystem sustainability',
    icon: Wallet,
  },
]

const institution = [
  {
    title: 'Board oversight',
    text: 'Mission, fiduciary, legal, financial and strategic stewardship.',
    icon: Landmark,
  },
  {
    title: 'Technical governance',
    text: 'Maintainers and technical committees guide architecture, releases and contribution processes.',
    icon: Users,
  },
  {
    title: 'Security posture',
    text: 'Security reporting, access-control expectations and accountable release practices.',
    icon: LockKeyhole,
  },
  {
    title: 'Open licence',
    text: 'MIT-licensed code and open documentation patterns keep the commons reusable.',
    icon: BookOpen,
  },
]

export default function About() {
  return (
    <main>
      <FieldHero
        scenes={[
          field.imphal,
          field.bhutan,
          field.office,
          field.response,
          field.oxygen,
        ]}
      >
        <SectionHeader
          size="page"
          eyebrow="Open Healthcare Network Foundation"
          title="A shared home for open healthcare software"
          lead="Clinicians, engineers and public health teams build CARE together. The Open Healthcare Network Foundation keeps the code open and coordinates releases, documentation and security reviews."
          actions={
            <>
              <ButtonLink href="/foundation/governance" size="xl">
                Governance model
              </ButtonLink>
              <ButtonLink href="/support" size="xl" variant="outline">
                Support the foundation
              </ButtonLink>
            </>
          }
        />
      </FieldHero>

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-5"
            eyebrow="Mission"
            title="Steward open, standards-based digital public infrastructure for healthcare."
          />
          <div className="space-y-6 lg:col-span-7 lg:pt-10">
            <Lead>
              The foundation maintains CARE and related open-source building
              blocks that help governments, hospitals, NGOs and implementation
              partners deploy interoperable, self-hostable health systems
              without vendor lock-in.
            </Lead>
            <Lead>
              CARE is the flagship platform and proof point. The
              foundation&apos;s broader role is to protect the commons around
              it: governance, standards, releases, documentation, security,
              contributor pathways and ecosystem participation.
            </Lead>
          </div>
        </div>
        <StatBand
          className="mt-16"
          stats={[
            {
              value: '193M',
              label: 'People covered by live deployments',
            },
            { value: '16', label: 'Live CARE deployments' },
            { value: '3,456', label: 'Facilities on CARE' },
            { value: '1,491', label: 'Contributors over six years' },
          ]}
        />
        <Muted className="mt-4">
          Sources:{' '}
          <a
            href="https://metrics.ohc.network"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            metrics.ohc.network
          </a>{' '}
          and contributors.ohc.network, 3 December 2026.
        </Muted>
      </Section>

      <Section tone="muted">
        <SectionHeader
          eyebrow="Why a foundation"
          title="Public-good infrastructure needs an institution, not only a repo."
          lead="Open healthcare systems must be trusted by governments, clinicians, hospitals, system integrators and funders. That trust comes from visible governance, clear contribution rules, reliable releases, security processes and a neutral home where adoption does not mean dependency on a single vendor."
        />
        <FeatureGrid columns={4} className="mt-12">
          {principles.map((item) => (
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
            eyebrow="What we steward"
            title="A healthcare commons that can be owned locally and reused globally."
            lead="OHC's work spans product, governance and ecosystem layers. CARE Core provides the common operating layer. CARE Apps and deployment patterns adapt it to hospitals, public health programmes, national rails, TeleICU, palliative care and assistive AI documentation."
            actions={
              <ButtonLink href="/releases/care-matcha" variant="outline">
                See what&apos;s new in CARE 3.1
              </ButtonLink>
            }
          />
          <RowList className="lg:col-span-7" rows={stewardship} />
        </div>
      </Section>

      <Section tone="primary-dark">
        <SectionHeader
          eyebrow="Institutional trust"
          title="OHC Foundation separates stewardship from vendor control."
          lead="A board for the institution, maintainers for the platform, and published processes for security and releases."
        />
        <FeatureGrid columns={4} className="mt-12">
          {institution.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/about/team" variant="outline">
            Board &amp; advisors
          </ButtonLink>
          <ButtonLink href="/foundation/documents" variant="outline">
            Foundation documents
          </ButtonLink>
        </div>
      </Section>

      <CtaBand
        eyebrow="Build the commons"
        title="Help steward open healthcare infrastructure for the long term."
        lead="Governments can deploy, institutions can support, implementation partners can localise, and contributors can strengthen the shared core."
        primary={{ href: '/support', label: 'Support the commons' }}
        secondary={{ href: '/contact', label: 'Start a conversation' }}
      />
    </main>
  )
}
