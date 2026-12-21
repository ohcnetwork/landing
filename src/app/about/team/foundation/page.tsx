import type { Metadata } from 'next'

import { type Person } from '@/components/company'
import { FoundationLinks } from '@/components/foundation/foundation-links'
import { PhotoBand } from '@/components/foundation/photo-band'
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
    src: '/home/today/imphal-outpatients.webp',
    alt: 'The OHC team and hospital staff talking in an outpatient department',
    caption: 'In the outpatient department',
    meta: 'JNIMS, Imphal',
  },
  {
    src: '/home/today/ramgarh-visit.webp',
    alt: 'The OHC team and hospital staff gathered around a laptop in Ramgarh',
    caption: 'With hospital staff',
    meta: 'Ramgarh, Jharkhand',
  },
  {
    src: '/blog/activities/care-live-in-bhutan/demonstration.jpg',
    alt: 'Health workers in Bhutan gather around a laptop for a demonstration of CARE',
    caption: 'Training health workers',
    meta: 'Bhutan',
  },
  {
    src: '/home/today/jnims-imphal.webp',
    alt: 'Clinicians at a session on AI in clinical workflows, with CARE on the screen',
    caption: 'A workshop for clinicians',
    meta: 'Imphal',
    wide: true,
  },
  {
    src: '/blog/photos/tamil-nadu-health-minister-nhm-team.jpg',
    alt: 'The OHC team with Tamil Nadu Health Minister Dr. K G Arunraj and the NHM Tamil Nadu team',
    caption: 'With Tamil Nadu’s health ministry',
    meta: 'Tamil Nadu, July 2026',
    wide: true,
  },
  {
    src: '/blog/activities/care-clinic-launch/launch.jpg',
    alt: 'The CARE Clinic launch on stage at IMA House, with CARE on the big screen',
    caption: 'Launching CARE Clinic',
    meta: 'Kochi',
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
        poster="/home/today/engineers.webp"
        label="The CARE engineering team, about twenty people, standing together and smiling outside their office"
        position="object-[50%_25%]"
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
        src="/blog/activities/dev-days-ernakulam-calicut/cover.jpg"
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
