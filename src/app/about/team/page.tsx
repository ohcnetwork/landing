import {
  BadgeCheck,
  GitPullRequest,
  Landmark,
  Scale,
  Users,
} from 'lucide-react'
import type { Metadata } from 'next'

import { PeopleGrid, RowList, type Person } from '@/components/company'
import {
  ButtonLink,
  CtaBand,
  PageHero,
  Section,
  SectionHeader,
} from '@/components/site'
import leadershipData from '@/data/leadership.json'
import { pageMetadata } from '@/lib/share-metadata'

export const metadata: Metadata = pageMetadata({
  title:
    'Board, Advisors, and Maintainers - Open Healthcare Network Foundation',
  description:
    'Foundation board, advisory board, governance layers, and maintainers stewarding OHC Foundation and CARE.',
  keywords:
    'OHC foundation board, OHC advisory board, Open Healthcare Network governance, CARE maintainers, OHC leadership',
  path: '/about/team',
})

const board = leadershipData.foundationBoard as Person[]
const advisors = leadershipData.advisoryBoard as Person[]
const maintainerRoles = leadershipData.maintainerRoles as string[]

const governanceLayers = [
  {
    title: 'Foundation Board',
    text: 'Mission, fiduciary oversight, risk, funding, legal accountability and long-term institutional stewardship.',
    icon: Landmark,
  },
  {
    title: 'Advisory Board',
    text: 'Independent guidance from public infrastructure, health systems, philanthropy, technology and open-source leaders.',
    icon: Scale,
  },
  {
    title: 'Foundation Team',
    text: 'Product, engineering, AI, community, partnerships and operating leadership for OHC Foundation.',
    icon: Users,
  },
  {
    title: 'Maintainers',
    text: 'Architecture, code review, release discipline, security, documentation and contributor pathways.',
    icon: GitPullRequest,
  },
]

export default function Team() {
  return (
    <main>
      <PageHero
        size="page"
        align="left"
        eyebrow="Leadership and governance"
        title="A full institution around CARE Core."
        lead="OHC Foundation is a durable home for open healthcare infrastructure: board stewardship, independent advisors, foundation operators, and maintainers close to the code and to field deployments."
        actions={
          <>
            <ButtonLink href="/foundation/governance" size="xl">
              Governance model
            </ButtonLink>
            <ButtonLink
              href="/about/team/foundation"
              size="xl"
              variant="outline"
            >
              Foundation team
            </ButtonLink>
          </>
        }
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-5"
            eyebrow="Governance map"
            title="Board, advisors, team and maintainers have different jobs."
            lead="The board safeguards the institution. Advisors sharpen direction. The foundation team runs the roadmap. Maintainers protect technical quality."
          />
          <RowList className="lg:col-span-7" rows={governanceLayers} />
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="board-title">
        <SectionHeader
          titleId="board-title"
          eyebrow="Foundation Board"
          title="Board stewardship for a neutral healthcare commons."
          lead="The foundation board provides institutional oversight for mission, fiduciary responsibility, partnerships and long-term trust."
        />
        <PeopleGrid className="mt-12" people={board} />
      </Section>

      <Section aria-labelledby="advisors-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-7"
            titleId="advisors-title"
            eyebrow="Advisory Board"
            title="Independent guidance for public-good infrastructure."
            lead="The advisory board will grow as OHC adds leaders from digital public infrastructure, healthcare, philanthropy, standards and open source."
          />
          <PeopleGrid
            className="min-[480px]:grid-cols-1 lg:col-span-5 lg:grid-cols-1"
            people={advisors}
            columns={2}
            size="lg"
          />
        </div>
      </Section>

      <Section tone="primary-dark">
        <SectionHeader
          eyebrow="Maintainers and contributors"
          title="The wider technical community stays central."
          lead="The public roster will grow as maintainer, clinical and project committee roles are confirmed."
          actions={
            <ButtonLink
              href="https://contributors.ohc.network"
              external
              variant="outline"
            >
              Meet 1,491 contributors
            </ButtonLink>
          }
        />
        <ul
          role="list"
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {maintainerRoles.map((role) => (
            <li
              key={role}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 text-base/6 font-semibold text-foreground"
            >
              <BadgeCheck
                className="size-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              {role}
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        title="Open healthcare infrastructure needs visible stewardship."
        lead="The roster will expand as the foundation formalises more board, advisory, maintainer, clinical and operating roles."
        primary={{
          href: '/foundation/governance',
          label: 'Read the governance model',
        }}
        secondary={{ href: '/support', label: 'Support the foundation' }}
      />
    </main>
  )
}
