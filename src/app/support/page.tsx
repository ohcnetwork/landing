import type { Metadata } from 'next'

import {
  ButtonLink,
  careStat,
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

const fundingSupports = [
  {
    src: '/field/office-care-matcha.webp',
    alt: 'An engineer at his desk, with CARE Matcha on the screen behind him',
    title: 'CARE Core',
    text: 'The shared platform every deployment runs on.',
    position: 'object-[50%_20%]',
  },
  {
    src: '/field/ramgarh-registration-desk.webp',
    alt: 'A registration clerk enters a patient’s details while the patient waits at the window',
    title: 'Security and long-term support',
    text: 'Releases, audits and vulnerability response.',
  },
  {
    src: '/field/bhutan-session.webp',
    alt: 'The OHC team runs a session on CARE around a long table in Bhutan',
    title: 'Guides and training',
    text: 'Playbooks that make the next deployment cheaper.',
  },
  {
    src: '/field/arike-voice-notes.webp',
    alt: 'A palliative care nurse records a visit by voice with Medispeak in CARE',
    title: 'Assistive AI',
    text: 'AI that drafts and leaves the clinician in charge.',
  },
  {
    src: '/field/bhutan-hillside.webp',
    alt: 'The OHC team with colleagues in Bhutan, on a hillside above the valley',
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
        poster={'/field/gh-phek-hospital.webp'}
        label="District Hospital Phek, in the hills of Nagaland"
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
            careStat('people'),
            careStat('users'),
            careStat('facilities'),
            careStat('encounters'),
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
              src="/blog/activities/jharkhand-manipur-2026/jnims-doctors.jpg"
              alt="Doctors at JNIMS, Imphal, with the OHC and eGovernments Foundation teams, December 2026"
              loading="lazy"
              decoding="async"
              className="block h-full w-full object-cover"
            />
          </div>
        </div>
      </Section>

      <PhotoBand
        src={'/field/gh-nurse-desk.webp'}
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
