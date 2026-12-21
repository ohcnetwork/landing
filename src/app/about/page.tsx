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

const today = '/home/today'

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
    src: `${today}/staff-nurse.webp`,
    alt: 'A nurse in scrubs smiles on a hospital ward, holding a folder',
    caption: 'District hospitals',
    meta: 'Sadar Hospital, Ramgarh',
    position: 'object-[50%_30%]',
  },
  {
    src: `${today}/arike-home.webp`,
    alt: 'A palliative care nurse leaves for a home visit',
    caption: 'Home care',
    meta: 'Arike, Kerala',
  },
  {
    src: `${today}/ramgarh-phc.webp`,
    alt: 'A health worker checks a patient’s blood pressure at a health centre',
    caption: 'Primary health centres',
    meta: 'Jharkhand',
  },
  {
    src: `${today}/imphal-outpatients.webp`,
    alt: 'The OHC team and hospital staff talking in an outpatient department',
    caption: 'Medical colleges',
    meta: 'JNIMS, Imphal',
    wide: true,
  },
  {
    src: `${today}/teleicu-ranchi.webp`,
    alt: 'A doctor at the TeleICU hub in Ranchi',
    caption: 'Critical care',
    meta: 'TeleICU hub, Ranchi',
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
        label="The CARE engineering team, a palliative care nurse at a patient’s bedside, clinicians at JNIMS Imphal, a blood pressure check at a health centre in Jharkhand, health workers in Bhutan, a doctor at the TeleICU hub in Ranchi, a CARE Dev Day in Kerala and a family at home"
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
                src={`${today}/family.webp`}
                alt="Three generations of a family sitting together outside their home"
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
              src="/blog/activities/dev-days-ernakulam-calicut/cover.jpg"
              alt="Contributors at a CARE Dev Day in Kerala"
              loading="lazy"
              decoding="async"
              className="col-span-2 aspect-[16/9] w-full rounded-2xl object-cover"
            />
            <img
              src="/blog/activities/indiafoss-2026/care-stall.jpg"
              alt="The CARE team at their stall at IndiaFOSS 2026"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
            <img
              src="/blog/activities/care-live-in-bhutan/demonstration.jpg"
              alt="Health workers in Bhutan gather around a laptop for a demonstration of CARE"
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
