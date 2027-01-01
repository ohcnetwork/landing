import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'

import { FoundationLinks } from '@/components/foundation/foundation-links'
import { Link } from '@/components/link'
import {
  ButtonLink,
  CtaBand,
  MediaHero,
  Section,
  SectionHeader,
} from '@/components/site'
import { PhotoBand } from '@/components/site/photo-band'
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
    text: 'Mission, law, money and risk.',
  },
  {
    title: 'Technical Steering Committee',
    text: 'Architecture, technical direction and release discipline.',
  },
  {
    title: 'Maintainers',
    text: 'Code review, roadmap work and mentoring contributors.',
  },
  {
    title: 'Project groups',
    text: 'CARE Core, Apps, standards, security and clinical workflows.',
  },
]

const decisions = [
  { area: 'Mission, legal, finance and risk', owner: 'Foundation Board' },
  {
    area: 'Architecture and technical roadmap',
    owner: 'Technical Steering Committee',
  },
  { area: 'Code review and release readiness', owner: 'Maintainers' },
  {
    area: 'Plugins and extensions',
    owner: 'Project groups and maintainers',
  },
  {
    area: 'Clinical workflow safety',
    owner: 'Clinicians, maintainers and product leads',
  },
  {
    area: 'Security disclosure and response',
    owner: 'Security maintainers and the foundation',
  },
]

const commitments = [
  {
    title: 'Open contribution',
    text: 'Public repositories, clear review rules and a path to maintainer.',
  },
  {
    title: 'Clear licences',
    text: 'Code is MIT licensed. Docs and guides use open content licences.',
  },
  {
    title: 'Visible releases',
    text: 'Stable releases and compatibility promises implementers can plan on.',
  },
  {
    title: 'Security reporting',
    text: 'Responsible disclosure, access controls and audit trails.',
  },
  {
    title: 'Conflicts in the open',
    text: 'Conflicts of interest and escalation paths are written down.',
  },
  {
    title: 'Clinical accountability',
    text: 'Clinical and AI changes are reviewed with clinicians, and a person signs off.',
  },
]

const linkClass =
  'group inline-flex items-center gap-1 rounded-sm text-base font-semibold text-primary hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'

export default function Governance() {
  return (
    <main>
      <MediaHero
        poster="/field/indiafoss-podium.webp"
        label="Vignesh Hari with the Maintainer of the Year award at IndiaFOSS 2026"
        position="object-[85%_20%]"
        eyebrow="Governance"
        title="Decisions made"
        accent="in the open."
        lead="No single vendor, donor, state or partner controls CARE. Here is who decides what."
        actions={
          <>
            <ButtonLink href="/about/team" size="xl">
              Board and advisors
            </ButtonLink>
            <ButtonLink
              href="/foundation/documents"
              variant="outline"
              size="xl"
            >
              Legal documents
            </ButtonLink>
          </>
        }
      />

      {/* Four layers */}
      <Section aria-labelledby="layers-title">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="Stewardship model"
              titleId="layers-title"
              title="The board looks after the institution. Engineers look after the code."
            />
            <ol className="mt-10 space-y-6">
              {layers.map((l, i) => (
                <li key={l.title} className="flex gap-5">
                  <span
                    aria-hidden="true"
                    className="font-mono text-sm/7 font-semibold text-primary"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="text-lg/7 font-semibold text-foreground">
                      {l.title}
                    </p>
                    <p className="mt-1 text-base/7 text-muted-foreground">
                      {l.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <figure className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
              <img
                src="/field/caik-minister-demo.webp"
                alt="The OHC team demonstrates Filly to P K Kunhalikutty, Kerala’s Minister for Industries and Information Technology, in Thiruvananthapuram"
                loading="lazy"
                decoding="async"
                className="block h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm/6 text-muted-foreground">
              Demonstrating Filly to Kerala’s Minister P K Kunhalikutty,
              Thiruvananthapuram, September 2026.
            </figcaption>
          </figure>
        </div>
      </Section>

      {/* Who decides what */}
      <Section tone="muted" aria-labelledby="decisions-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Who decides what"
              titleId="decisions-title"
              title="Every decision has an owner."
            />
            <div className="mt-10 aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
              <img
                src="/blog/photos/tamil-nadu-nhm-care-mtm-discussion.jpg"
                alt="The OHC team discusses CARE with Tamil Nadu’s National Health Mission"
                loading="lazy"
                decoding="async"
                className="block h-full w-full object-cover"
              />
            </div>
          </div>
          <dl className="divide-y divide-border self-center border-y border-border lg:col-span-7">
            {decisions.map((d) => (
              <div
                key={d.area}
                className="grid gap-1 py-5 sm:grid-cols-2 sm:gap-6"
              >
                <dt className="text-base/7 font-semibold text-foreground">
                  {d.area}
                </dt>
                <dd className="text-base/7 text-muted-foreground">{d.owner}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* Commitments */}
      <Section aria-labelledby="commitments-title">
        <SectionHeader
          eyebrow="Public commitments"
          titleId="commitments-title"
          title="Governance as practice, not branding."
        />
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-5">
            <img
              src="/blog/activities/indiafoss-2026/maintainer-award.jpg"
              alt="Vignesh Hari receives the Maintainer of the Year award at IndiaFOSS 2026"
              loading="lazy"
              decoding="async"
              className="col-span-2 aspect-[16/9] w-full rounded-2xl object-cover"
            />
            <img
              src="/blog/activities/abdm-sandbox-release/podium.jpg"
              alt="The revamped ABDM Sandbox is presented to integrators in New Delhi, October 2026"
              loading="lazy"
              decoding="async"
              className="aspect-square w-full rounded-2xl object-cover"
            />
            <img
              src="/blog/activities/jharkhand-manipur-2026/jnims-doctors.jpg"
              alt="Doctors at JNIMS, Imphal, with the OHC and eGovernments Foundation teams"
              loading="lazy"
              decoding="async"
              className="aspect-square w-full rounded-2xl object-cover"
            />
          </div>
          <dl className="grid content-start gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-7">
            {commitments.map((c) => (
              <div key={c.title} className="border-t border-border pt-4">
                <dt className="text-base/7 font-semibold text-foreground">
                  {c.title}
                </dt>
                <dd className="mt-1 text-sm/6 text-muted-foreground">
                  {c.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* Safety */}
      <PhotoBand
        src="/field/gh-ward-patient.webp"
        position="object-[70%_40%]"
        titleId="safety-title"
        eyebrow="Trust and safety"
        title="A nurse’s patient is on the other end of every release."
        lead="Security, release quality and clinical safety are governance work, reviewed before anything ships."
      >
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:gap-8">
          <Link href="/about/security-compliance" className={linkClass}>
            Security and compliance
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link href="/foundation/iso" className={linkClass}>
            ISO certifications
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </PhotoBand>

      <Section tone="muted" aria-labelledby="more-title">
        <SectionHeader
          eyebrow="Inside the foundation"
          titleId="more-title"
          title="More about the foundation"
        />
        <FoundationLinks current="/foundation/governance" className="mt-12" />
      </Section>

      <CtaBand
        title="Help shape how the commons is governed."
        primary={{ href: '/contact', label: 'Start a conversation' }}
        secondary={{ href: '/support', label: 'Support the foundation' }}
      />
    </main>
  )
}
