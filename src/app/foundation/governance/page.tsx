import {
  ClipboardCheck,
  FileCheck2,
  GitPullRequest,
  Landmark,
  LockKeyhole,
  Scale,
  ShieldCheck,
  Stethoscope,
  Tag,
  Users,
} from 'lucide-react'
import type { Metadata } from 'next'

import { RowList } from '@/components/company'
import {
  ButtonLink,
  CtaBand,
  FeatureCard,
  FeatureGrid,
  PageHero,
  Section,
  SectionHeader,
} from '@/components/site'
import { pageMetadata } from '@/lib/share-metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Governance - Open Healthcare Network Foundation',
  description:
    'How OHC Foundation separates fiduciary stewardship, technical direction, maintainership, contribution, security, and release governance.',
  keywords:
    'OHC governance, open source healthcare governance, technical steering committee, CARE maintainers, open healthcare foundation',
  path: '/foundation/governance',
})

const layers = [
  {
    title: 'Foundation Board',
    description:
      'Mission, legal, fiduciary, financial, fundraising, risk and long-term institutional stewardship.',
    icon: Landmark,
  },
  {
    title: 'Technical Steering Committee',
    description:
      'Architecture, technical vision, maintainership, release discipline and community process oversight.',
    icon: Scale,
  },
  {
    title: 'Project maintainers',
    description:
      'Day-to-day code review, roadmap execution, issue triage, documentation and contributor mentorship.',
    icon: GitPullRequest,
  },
  {
    title: 'Project groups',
    description:
      'Focused ownership for CARE Core, Apps, standards, security, implementation guides and clinical workflows.',
    icon: Users,
  },
]

const decisions = [
  { title: 'Mission, legal, finance, risk', text: 'Foundation Board' },
  {
    title: 'Architecture and technical roadmap',
    text: 'Technical Steering Committee',
  },
  { title: 'Code review and release readiness', text: 'Maintainers' },
  {
    title: 'Plugin compatibility and extensions',
    text: 'Project groups and maintainers',
  },
  {
    title: 'Clinical workflow safety',
    text: 'Clinicians, maintainers and product leads',
  },
  {
    title: 'Security disclosure and response',
    text: 'Security maintainers and the foundation',
  },
]

const policies = [
  {
    title: 'Open contribution',
    text: 'Contributions flow through public repositories, clear review rules and a documented maintainer path.',
    icon: GitPullRequest,
  },
  {
    title: 'Licence clarity',
    text: 'CARE code is MIT licensed. Documentation and implementation guides use open content licences where appropriate.',
    icon: FileCheck2,
  },
  {
    title: 'Release governance',
    text: 'Stable releases, compatibility expectations and long-term support direction are visible to implementers.',
    icon: Tag,
  },
  {
    title: 'Security reporting',
    text: 'Vulnerability reporting, disclosure expectations, access-control practices and auditability are foundation concerns.',
    icon: LockKeyhole,
  },
  {
    title: 'Conflict handling',
    text: 'Conflicts of interest and decision escalation paths are made explicit as the ecosystem grows.',
    icon: Scale,
  },
  {
    title: 'Clinical accountability',
    text: 'Clinical workflow and AI-related changes need review paths that respect safety, auditability and human accountability.',
    icon: Stethoscope,
  },
]

export default function Governance() {
  return (
    <main>
      <PageHero
        size="page"
        align="left"
        eyebrow="Governance"
        title="Shared infrastructure needs visible decision-making."
        lead="OHC Foundation exists so CARE is not controlled by one vendor, one donor, one state or one implementation partner. Governance separates fiduciary stewardship from technical direction while keeping maintainers close to the work."
        actions={
          <>
            <ButtonLink href="/about/team" size="xl">
              Board &amp; advisors
            </ButtonLink>
            <ButtonLink
              href="/foundation/documents"
              size="xl"
              variant="outline"
            >
              Legal documents
            </ButtonLink>
          </>
        }
      />

      <Section>
        <SectionHeader
          eyebrow="Stewardship model"
          title="Clear roles for institutional oversight and technical ownership."
        />
        <FeatureGrid columns={4} className="mt-12">
          {layers.map((layer) => (
            <FeatureCard
              key={layer.title}
              icon={layer.icon}
              title={layer.title}
            >
              {layer.description}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-5"
            eyebrow="How decisions are made"
            title="The board stewards the institution. Technical leaders steward the platform."
          />
          <div className="lg:col-span-7">
            <div className="mb-3 hidden grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-6 px-6 text-sm/6 font-medium text-muted-foreground sm:grid">
              <span>Decision area</span>
              <span>Owned by</span>
            </div>
            <RowList rows={decisions} />
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Public commitments"
          title="Governance published as operating practice, not branding."
        />
        <FeatureGrid columns={3} className="mt-12">
          {policies.map((policy) => (
            <FeatureCard
              key={policy.title}
              icon={policy.icon}
              title={policy.title}
            >
              {policy.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section tone="primary-dark">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-6"
            eyebrow="Trust and safety"
            title="Security, release quality and clinical safety are governance work."
            lead="Open healthcare infrastructure must be auditable, maintainable and safe to operate in real clinical settings. Governance connects technical review, responsible disclosure, release compatibility and human-in-the-loop AI."
            actions={
              <>
                <ButtonLink href="/about/security-compliance">
                  Security &amp; compliance
                </ButtonLink>
                <ButtonLink href="/developers" variant="outline">
                  Contribute
                </ButtonLink>
              </>
            }
          />
          <FeatureGrid columns={2} className="lg:col-span-6 lg:self-center">
            <FeatureCard icon={ShieldCheck} title="Audit trails" />
            <FeatureCard icon={LockKeyhole} title="Access controls" />
            <FeatureCard icon={ClipboardCheck} title="Release readiness" />
            <FeatureCard icon={GitPullRequest} title="Maintainer review" />
          </FeatureGrid>
        </div>
      </Section>

      <CtaBand
        title="Help shape how the commons is governed."
        lead="Governments, funders, implementation partners and contributors all have a seat in how CARE evolves."
        primary={{ href: '/contact', label: 'Start a conversation' }}
        secondary={{ href: '/support', label: 'Support the foundation' }}
      />
    </main>
  )
}
