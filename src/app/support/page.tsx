import type { Metadata } from 'next'

import {
  ButtonLink,
  CtaBand,
  MediaHero,
  PhotoBand,
  PhotoCards,
  Section,
  SectionHeader,
  StatBand,
  TextPoints,
} from '@/components/site'
import { pageMetadata } from '@/lib/share-metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Support - Fund the Open Healthcare Commons',
  description:
    'Fund OHC Foundation to sustain CARE Core, security, documentation, release discipline, implementation ecosystem enablement, and open healthcare DPG adoption.',
  keywords:
    'fund open healthcare, OHC Foundation support, healthcare commons, CARE Core funding, digital public infrastructure sponsor',
  path: '/support',
})

const today = '/home/today'

const fundingSupports = [
  {
    src: `${today}/engineers.webp`,
    alt: 'The CARE engineering team standing together outside their office',
    title: 'CARE Core',
    text: 'The shared platform every deployment runs on.',
    position: 'object-[50%_20%]',
  },
  {
    src: `${today}/registration.webp`,
    alt: 'A registration clerk enters a patient’s details at a hospital desk',
    title: 'Security and long-term support',
    text: 'Releases, audits and vulnerability response.',
  },
  {
    src: '/blog/activities/care-live-in-bhutan/demonstration.jpg',
    alt: 'Health workers in Bhutan gather around a laptop for a demonstration of CARE',
    title: 'Guides and training',
    text: 'Playbooks that make the next deployment cheaper.',
  },
  {
    src: `${today}/ramgarh-ai-scribe.webp`,
    alt: 'A health worker uses a tablet beside a patient',
    title: 'Assistive AI',
    text: 'AI that drafts and leaves the clinician in charge.',
  },
  {
    src: '/blog/activities/care-live-in-bhutan/cover.jpg',
    alt: 'Health workers in Bhutan stand together on a hillside',
    title: 'Reuse beyond India',
    text: 'Patterns other countries can adopt, as Bhutan is piloting now.',
  },
]

const sponsorTypes = [
  {
    title: 'Visionary Sponsor',
    text: 'Major philanthropic or institutional support.',
  },
  {
    title: 'Foundation Member',
    text: 'Companies, providers and partners backing stewardship.',
  },
  {
    title: 'Program Sponsor',
    text: 'Targeted support for one area, such as TeleICU or AI.',
  },
  {
    title: 'Individual Sponsor',
    text: 'People who want to back open health software.',
  },
]

export default function Support() {
  return (
    <main>
      <MediaHero
        poster={`${today}/family.webp`}
        label="Three generations of a family sitting together outside their home"
        eyebrow="Support the foundation"
        title="Fund the software"
        accent="behind their care."
        lead="One gift strengthens every deployment at once, for every family it serves."
        actions={
          <>
            <ButtonLink href="/support/how-to-fund" size="xl">
              How to fund us
            </ButtonLink>
            <ButtonLink
              href="mailto:finance@ohc.network"
              variant="outline"
              size="xl"
            >
              Contact finance
            </ButtonLink>
          </>
        }
      />

      <Section aria-labelledby="why-title">
        <SectionHeader
          eyebrow="Why fund"
          titleId="why-title"
          title="Not one deployment. The core all of them share."
        />
        <StatBand
          className="mt-12"
          stats={[
            {
              value: '193M',
              label: 'People covered',
              detail: 'in the eight states that run CARE state-wide',
            },
            {
              value: '20,833',
              label: 'Users',
              detail: 'nurses, doctors and staff with a CARE account',
            },
            {
              value: '3,457',
              label: 'Facilities',
              detail: 'from medical colleges to primary health centres',
            },
            {
              value: '4.9M',
              label: 'Patient care recorded',
              detail: 'visits, admissions and ICU stays logged in CARE',
            },
          ]}
        />
      </Section>

      <Section tone="muted" aria-labelledby="funds-title">
        <SectionHeader
          eyebrow="What support funds"
          titleId="funds-title"
          title="The work behind every deployment."
        />
        <PhotoCards className="mt-12" columns={5} cards={fundingSupports} />
      </Section>

      <Section aria-labelledby="paths-title">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="Sponsor paths"
              titleId="paths-title"
              title="Ways to give."
              actions={
                <ButtonLink href="/funding.json" variant="outline">
                  View funding.json
                </ButtonLink>
              }
            />
            <TextPoints className="mt-10" items={sponsorTypes} />
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted lg:col-span-6">
            <img
              src="/blog/activities/care-clinic-launch/launch.jpg"
              alt="The CARE Clinic launch on stage at IMA House, Kochi"
              loading="lazy"
              decoding="async"
              className="block h-full w-full object-cover"
            />
          </div>
        </div>
      </Section>

      <PhotoBand
        src={`${today}/staff-nurse.webp`}
        position="object-[70%_30%]"
        titleId="talk-title"
        eyebrow="Start the conversation"
        title="Back the commons health systems can own."
        lead="Grants, sponsorships and receipts: finance@ohc.network. Governments, hospitals and partners: the contact page."
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="mailto:finance@ohc.network" size="lg">
            Email finance
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline" size="lg">
            Contact us
          </ButtonLink>
        </div>
      </PhotoBand>

      <CtaBand
        title="Ready to fund? Bank, wire and tax details are on one page."
        primary={{ href: '/support/how-to-fund', label: 'How to fund us' }}
        secondary={{ href: '/supporters', label: 'See our supporters' }}
      />
    </main>
  )
}
