import type { Metadata } from 'next'

import { FoundationLinks } from '@/components/foundation/foundation-links'
import {
  ButtonLink,
  CtaBand,
  MediaHero,
  PhotoMosaic,
  Section,
  SectionHeader,
  StatBand,
} from '@/components/site'
import { Muted } from '@/components/ui/typography'
import { pageMetadata } from '@/lib/share-metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Foundation - Mission and Stewardship',
  description:
    'Open Healthcare Network Foundation is the neutral, non-profit home of CARE, open-source health software used by 20,833 health workers in states home to 193 million people.',
  keywords:
    'Open Healthcare Network Foundation, open healthcare foundation, healthcare commons, CARE stewardship, digital public infrastructure',
  path: '/about',
})

// Same totals and date as the home page (metrics.ohc.network).
const stats = [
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
]

const serves = [
  {
    src: '/field/ramgarh-opd-entrance.webp',
    alt: 'The outpatient entrance at Sadar Hospital, Ramgarh',
    caption: 'District hospitals',
    meta: 'Sadar Hospital, Ramgarh',
    position: 'object-[50%_30%]',
  },
  {
    src: '/field/arike-van.webp',
    alt: 'An Arike Palliative Home Care car parked outside a patient’s home',
    caption: 'Home care',
    meta: 'Arike, Kerala',
  },
  {
    src: '/field/phc-arogya-mandir.webp',
    alt: 'The team arrives at an Ayushman Arogya Mandir health sub-centre in Ramgarh',
    caption: 'Primary health centres',
    meta: 'Jharkhand',
  },
  {
    src: '/field/jnims-campus.webp',
    alt: 'Patients arriving at JNIMS, a medical college hospital in Imphal',
    caption: 'Medical colleges',
    meta: 'JNIMS, Imphal',
    wide: true,
  },
  {
    src: '/field/gh-icu-beds.webp',
    alt: 'Patients in an intensive care unit, with a monitor at each bed',
    caption: 'Critical care',
    meta: 'District ICU, Northeast India',
    wide: true,
  },
  {
    src: '/blog/activities/care-live-in-bhutan/cover.jpg',
    alt: 'Health workers in Bhutan stand together on a hillside',
    caption: 'A national home care pilot',
    meta: 'Bhutan, since August 2026',
    wide: true,
  },
]

const promises = [
  {
    title: 'Open by default',
    text: 'MIT licensed, built in public, with open APIs.',
  },
  {
    title: 'Owned by those who run it',
    text: 'Governments self-host it and keep their data.',
  },
  {
    title: 'Standards first',
    text: 'FHIR, SNOMED CT, LOINC and ABDM alignment.',
  },
  {
    title: 'Here for the long run',
    text: 'Releases, security and documentation that outlast any one project.',
  },
]

export default function About() {
  return (
    <main>
      <MediaHero
        sources={[
          {
            src: '/foundation/reel/reel-960.mp4',
            media: '(max-width: 1024px)',
          },
          { src: '/foundation/reel/reel.mp4' },
        ]}
        poster="/foundation/reel/reel.webp"
        label="Doctors at the CARE Review at JNIMS Imphal, the registration counter at Sadar Hospital Ramgarh, health workers at an urban primary health centre, the TeleICU hub in Ranchi, an Arike palliative care car on a home visit, the outpatient hall at JNIMS and a health worker recording a visit on a tablet"
        eyebrow="Open Healthcare Network Foundation"
        title="Health software,"
        accent="held in common."
        lead="A non-profit home for CARE, so the nurses, doctors and governments who rely on it never depend on a single vendor."
        actions={
          <>
            <ButtonLink href="/foundation/governance" size="xl">
              How we are governed
            </ButtonLink>
            <ButtonLink href="/support" variant="outline" size="xl">
              Support the foundation
            </ButtonLink>
          </>
        }
      />

      {/* Mission */}
      <Section aria-labelledby="mission-title">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <figure className="lg:col-span-7">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
              <img
                src={'/field/gh-home-visit.webp'}
                alt="A patient and her son at home, in the GitHub film on OHC"
                loading="lazy"
                decoding="async"
                className="block h-full w-full object-cover"
              />
            </div>
          </figure>
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Our mission"
              titleId="mission-title"
              title="Good care for every family, on software their own health system owns."
              lead="The foundation looks after CARE and the open building blocks around it, so any government, hospital or NGO can run them, change them and keep them."
            />
          </div>
        </div>
      </Section>

      {/* Where CARE runs */}
      <Section tone="muted" aria-labelledby="serves-title">
        <SectionHeader
          eyebrow="Who the commons serves"
          titleId="serves-title"
          title="From the ICU to the front door"
        />
        <PhotoMosaic className="mt-12" tiles={serves} />
      </Section>

      {/* Numbers */}
      <Section tone="ink" aria-labelledby="numbers-title">
        <SectionHeader
          eyebrow="CARE today"
          titleId="numbers-title"
          title="Used every day, across India and beyond"
        />
        <StatBand className="mt-12" stats={stats} />
        <Muted className="mt-4">
          Source:{' '}
          <a
            href="https://metrics.ohc.network"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            metrics.ohc.network
          </a>
          , 21 December 2026.
        </Muted>
      </Section>

      {/* Why a foundation */}
      <Section aria-labelledby="why-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Why a foundation"
              titleId="why-title"
              title="Public infrastructure needs a neutral home, not only a repo."
            />
            <dl className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {promises.map((p) => (
                <div key={p.title} className="border-t border-border pt-4">
                  <dt className="text-base/7 font-semibold text-foreground">
                    {p.title}
                  </dt>
                  <dd className="mt-1 text-sm/6 text-muted-foreground">
                    {p.text}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7">
            <img
              src="/field/gh-specialist-think.webp"
              alt="A TeleICU specialist listens in during a review"
              loading="lazy"
              decoding="async"
              className="col-span-2 aspect-[16/9] w-full rounded-2xl object-cover"
            />
            <img
              src="/field/gh-dev-laptop2.webp"
              alt="A CARE engineer at work on his laptop"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
            <img
              src="/field/review-group.webp"
              alt="Doctors from JNIMS and the OHC team together after the CARE Review in Imphal"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </Section>

      {/* The rest of the foundation */}
      <Section tone="muted" aria-labelledby="more-title">
        <SectionHeader
          eyebrow="Inside the foundation"
          titleId="more-title"
          title="How it is run, and by whom"
        />
        <FoundationLinks current="/about" className="mt-12" />
      </Section>

      <CtaBand
        eyebrow="Build the commons"
        title="Help keep open health software free for everyone."
        primary={{ href: '/support', label: 'Support the commons' }}
        secondary={{ href: '/contact', label: 'Start a conversation' }}
      />
    </main>
  )
}
