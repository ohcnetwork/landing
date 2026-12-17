import { BrainCircuit, ClipboardCheck, Code2, Handshake } from 'lucide-react'
import type { Metadata } from 'next'

import { PeopleGrid, type Person } from '@/components/company'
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

import leadershipData from '@/data/leadership.json'

export const metadata: Metadata = pageMetadata({
  title: 'Foundation Team - Open Healthcare Network Foundation',
  description:
    'The foundation team operating OHC Foundation, CARE Core, open healthcare infrastructure, AI, product, engineering, partnerships, and ecosystem enablement.',
  keywords:
    'OHC foundation team, Open Healthcare Network CEO, Open Healthcare Network CTO, CARE team',
  path: '/about/team/foundation',
})

const foundationTeam = leadershipData.foundationTeam as Person[]

const operatingAreas = [
  {
    title: 'Product and AI',
    text: 'Roadmap, workflow strategy, assistive AI direction and product quality for healthcare users.',
    icon: BrainCircuit,
  },
  {
    title: 'Architecture and engineering',
    text: 'CARE Core, APIs, plugins, implementation quality and platform maintainability.',
    icon: Code2,
  },
  {
    title: 'Foundation operations',
    text: 'Governance support, documentation, fundraising readiness, reporting and institutional systems.',
    icon: ClipboardCheck,
  },
  {
    title: 'Ecosystem enablement',
    text: 'Implementation partners, hospitals, governments, funders, clinicians and open-source contributors.',
    icon: Handshake,
  },
]

export default function FoundationTeam() {
  return (
    <main>
      <PageHero
        size="page"
        align="left"
        eyebrow="Foundation team"
        title="The operators building the institution."
        lead="The foundation team roster starts with the CEO and CTO, and will grow as product, engineering, AI, partnerships, documentation, community and operations roles are published."
        actions={
          <>
            <ButtonLink href="/about/team" size="xl">
              Board and advisors
            </ButtonLink>
            <ButtonLink href="/careers" size="xl" variant="outline">
              Open roles
            </ButtonLink>
          </>
        }
      />

      <Section aria-labelledby="team-title">
        <SectionHeader
          titleId="team-title"
          eyebrow="Current team"
          title="Foundation operating leads."
          lead="Accountable for the institution behind CARE: what ships, how it is governed, and who it serves."
        />
        <PeopleGrid
          className="mt-12 max-w-4xl"
          people={foundationTeam}
          columns={2}
          size="lg"
        />
      </Section>

      <Section tone="muted">
        <SectionHeader
          eyebrow="Operating model"
          title="A small foundation team with high leverage."
          lead="The foundation team exists to make CARE reusable, governable and fundable beyond any one deployment."
        />
        <FeatureGrid columns={4} className="mt-12">
          {operatingAreas.map((area) => (
            <FeatureCard key={area.title} icon={area.icon} title={area.title}>
              {area.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <CtaBand
        eyebrow="Public roster"
        title="Leadership should be visible, current and deliberate."
        lead="A public roster helps governments, funders, hospitals and contributors see who is accountable for the institution behind CARE."
        primary={{ href: '/foundation/governance', label: 'Governance model' }}
        secondary={{ href: '/contact', label: 'Contact the team' }}
      />
    </main>
  )
}
