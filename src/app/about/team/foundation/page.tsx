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
import { PhotoBand } from '@/components/site/photo-band'
import leadershipData from '@/data/leadership.json'
import { pageMetadata } from '@/lib/share-metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Foundation Team - Open Healthcare Network Foundation',
  description:
    'The foundation team operating OHC Foundation, CARE Core, open healthcare infrastructure, AI, product, engineering, partnerships, and ecosystem enablement.',
  keywords:
    'OHC foundation team, Open Healthcare Network CEO, Open Healthcare Network CTO, CARE team',
  path: '/about/team/foundation',
})

const foundationTeam = leadershipData.foundationTeam as Person[]

const field = [
  {
    src: '/field/jnims-opd-hall.webp',
    alt: 'Patients queue at the outpatient registration windows at JNIMS, Imphal',
    caption: 'In the outpatient department',
    meta: 'JNIMS, Imphal',
  },
  {
    src: '/field/ramgarh-records-room.webp',
    alt: 'The OHC team and hospital staff gathered around a computer in Ramgarh',
    caption: 'With hospital staff',
    meta: 'Ramgarh, Jharkhand',
  },
  {
    src: '/field/hsc-health-worker.webp',
    alt: 'A health worker checks a woman’s blood pressure at a health sub-centre in Ramgarh',
    caption: 'With health workers',
    meta: 'Ramgarh, Jharkhand',
  },
  {
    src: '/field/jnims-hub-session.webp',
    alt: 'Clinicians and the OHC team at a working session in the JNIMS hub room, with CARE on the screens',
    caption: 'A workshop for clinicians',
    meta: 'Imphal',
    wide: true,
  },
  {
    src: '/field/civil-surgeon-meeting.webp',
    alt: 'The OHC team meets district health officials at the Civil Surgeon’s office in Ramgarh',
    caption: 'With district health officials',
    meta: 'Ramgarh, Jharkhand',
    wide: true,
  },
  {
    src: '/blog/activities/care-3-1-matcha/less-clicking-more-caring.jpg',
    alt: 'The OHC team presents CARE to doctors at JNIMS, under a slide that reads “Less clicking. More caring.”',
    caption: 'Presenting CARE',
    meta: 'JNIMS, Imphal',
    position: 'object-[50%_22%]',
    wide: true,
  },
]

const areas = [
  {
    title: 'Product and AI',
    text: 'Roadmap, clinical workflows and assistive AI.',
  },
  {
    title: 'Engineering',
    text: 'CARE Core, APIs, plugins and quality.',
  },
  {
    title: 'Operations',
    text: 'Governance, documentation, funding and reporting.',
  },
  {
    title: 'Ecosystem',
    text: 'Partners, hospitals, governments and contributors.',
  },
]

export default function FoundationTeam() {
  return (
    <main>
      <MediaHero
        poster="/field/team-celebration.webp"
        label="The OHC team together at its year-end celebration, December 2026"
        position="object-[55%_40%]"
        aside
        eyebrow="Foundation team"
        title="The team"
        accent="behind CARE."
        lead="Engineers, designers and operators who build CARE, and spend their days with the nurses and doctors who use it."
        actions={
          <>
            <ButtonLink href="/careers" size="xl">
              Join us
            </ButtonLink>
            <ButtonLink href="/about/team" variant="outline" size="xl">
              Board and advisors
            </ButtonLink>
          </>
        }
      />

      <Section aria-labelledby="leads-title">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Leadership"
              titleId="leads-title"
              title="Accountable for what ships, and who it serves."
            />
            <dl className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {areas.map((a) => (
                <div key={a.title} className="border-t border-border pt-4">
                  <dt className="text-base/7 font-semibold text-foreground">
                    {a.title}
                  </dt>
                  <dd className="mt-1 text-sm/6 text-muted-foreground">
                    {a.text}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <PortraitGrid
            className="md:grid-cols-2 lg:col-span-7 lg:grid-cols-2"
            people={foundationTeam}
          />
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="field-title">
        <SectionHeader
          eyebrow="Out in the field"
          titleId="field-title"
          title="Most of the roadmap starts on a hospital floor."
        />
        <PhotoMosaic className="mt-12" tiles={field} />
      </Section>

      <PhotoBand
        src="/field/dev-meetup.webp"
        position="object-[80%_60%]"
        titleId="community-title"
        eyebrow="Beyond the team"
        title="A small team, and 1,491 contributors."
        lead="Developers from around the world fix bugs and build features in the open, alongside the foundation."
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/developers" size="lg">
            Contribute
          </ButtonLink>
          <ButtonLink
            href="https://contributors.ohc.network"
            external
            variant="outline"
            size="lg"
          >
            See the contributors
          </ButtonLink>
        </div>
      </PhotoBand>

      <Section aria-labelledby="more-title">
        <SectionHeader
          eyebrow="Inside the foundation"
          titleId="more-title"
          title="More about the foundation"
        />
        <FoundationLinks current="/about/team/foundation" className="mt-12" />
      </Section>

      <CtaBand
        eyebrow="Work with us"
        title="Build health software that a whole country can own."
        primary={{ href: '/careers', label: 'Open roles' }}
        secondary={{ href: '/contact', label: 'Contact the team' }}
      />
    </main>
  )
}
