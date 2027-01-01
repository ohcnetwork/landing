import type { Metadata } from 'next'

import { type Person } from '@/components/company'
import { FoundationLinks } from '@/components/foundation/foundation-links'
import { PortraitGrid } from '@/components/foundation/portrait-grid'
import {
  ButtonLink,
  CtaBand,
  MediaHero,
  PhotoMosaic,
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

const community = [
  {
    src: '/field/office-huddle.webp',
    alt: 'Two engineers crowd around a colleague’s screen, laughing',
    caption: 'Pairing on a fix',
    meta: 'OHC office',
  },
  {
    src: '/field/office-whiteboard.webp',
    alt: 'An engineer thinks through a problem beside a whiteboard full of notes',
    caption: 'Thinking it through',
    meta: 'OHC office',
  },
  {
    src: '/field/indiafoss-podium.webp',
    alt: 'Vignesh Hari with the Maintainer of the Year award at IndiaFOSS 2026',
    caption: 'Maintainer of the Year',
    meta: 'IndiaFOSS 2026',
    position: 'object-[72%_20%]',
  },
  {
    src: '/blog/activities/dev-days-ernakulam-calicut/cover.jpg',
    alt: 'Contributors pose together at a CARE Dev Day in Kerala',
    caption: 'With contributors',
    meta: 'Dev Days, Kerala',
    position: 'object-[50%_60%]',
    wide: true,
  },
  {
    src: '/field/jnims-opd-walk.webp',
    alt: 'The OHC team walks through the outpatient department at JNIMS with hospital staff',
    caption: 'On the wards',
    meta: 'JNIMS, Imphal',
    wide: true,
  },
  {
    src: '/field/care-stall-team.webp',
    alt: 'Five of the OHC team behind the CARE stall at IndiaFOSS 2026',
    caption: 'At the CARE stall',
    meta: 'IndiaFOSS 2026',
    position: 'object-[50%_20%]',
    wide: true,
  },
]

export default function Team() {
  return (
    <main>
      <MediaHero
        poster="/field/jnims-team-outside.webp"
        label="The OHC team with clinicians outside the JNIMS administrative block in Imphal"
        eyebrow="Board and advisors"
        title="The people accountable"
        accent="for the commons."
        lead="A board for the institution, advisors for direction and maintainers for the code."
        actions={
          <>
            <ButtonLink href="#board" size="xl">
              Meet the board
            </ButtonLink>
            <ButtonLink
              href="/about/team/foundation"
              variant="outline"
              size="xl"
            >
              Foundation team
            </ButtonLink>
          </>
        }
      />

      <Section
        id="board"
        aria-labelledby="board-title"
        className="scroll-mt-16"
      >
        <SectionHeader
          titleId="board-title"
          eyebrow="Foundation Board"
          title="Mission, money and long-term trust."
        />
        <PortraitGrid className="mt-12" people={board} />
      </Section>

      <Section tone="muted" aria-labelledby="advisors-title">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeader
              titleId="advisors-title"
              eyebrow="Advisory Board"
              title="Independent guidance for public-good infrastructure."
              lead="The advisory board will grow with leaders from digital public infrastructure, health, philanthropy, standards and open source."
            />
          </div>
          <PortraitGrid
            className="md:grid-cols-2 lg:col-span-5 lg:grid-cols-2"
            people={advisors}
          />
        </div>
      </Section>

      <Section aria-labelledby="maintainers-title">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            titleId="maintainers-title"
            eyebrow="Maintainers and contributors"
            title="1,491 people have contributed to CARE."
          />
          <ButtonLink
            href="https://contributors.ohc.network"
            external
            variant="outline"
            className="shrink-0"
          >
            Meet the contributors
          </ButtonLink>
        </div>
        <PhotoMosaic className="mt-12" tiles={community} />
        <ul className="mt-10 flex flex-wrap gap-2">
          {maintainerRoles.map((role) => (
            <li
              key={role}
              className="rounded-full bg-muted px-4 py-1.5 text-sm/6 font-medium text-foreground ring-1 ring-border"
            >
              {role}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="muted" aria-labelledby="more-title">
        <SectionHeader
          eyebrow="Inside the foundation"
          titleId="more-title"
          title="More about the foundation"
        />
        <FoundationLinks current="/about/team" className="mt-12" />
      </Section>

      <CtaBand
        title="Open healthcare infrastructure needs visible stewardship."
        primary={{
          href: '/foundation/governance',
          label: 'Read the governance model',
        }}
        secondary={{ href: '/support', label: 'Support the foundation' }}
      />
    </main>
  )
}
