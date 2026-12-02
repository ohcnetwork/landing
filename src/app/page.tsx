import {
  ArrowRight,
  ArrowUpRight,
  Baby,
  BadgeCheck,
  Boxes,
  Building2,
  CalendarDays,
  FlaskConical,
  HeartPulse,
  Hospital,
  Monitor,
  Network,
  PawPrint,
  Scale,
  Server,
  Siren,
  Stethoscope,
} from 'lucide-react'
import type { Metadata } from 'next'

import { SupporterLogos } from '@/components/home/supporter-logos'
import { Testimonials } from '@/components/home/testimonials'
import { Link } from '@/components/link'
import {
  ButtonLink,
  CtaBand,
  DemoClip,
  DemoFeature,
  FeatureCard,
  FeatureGrid,
  PageHero,
  Section,
  SectionHeader,
  StatBand,
} from '@/components/site'
import { Badge } from '@/components/ui/badge'
import { Eyebrow, Muted, SubsectionTitle } from '@/components/ui/typography'

export const metadata: Metadata = {
  title: 'Open Healthcare Network Foundation - Open Health Infrastructure',
  description:
    'Open Healthcare Network Foundation stewards CARE, an MIT-licensed Digital Public Good: a self-hostable, FHIR-aligned EMR and hospital platform live across 16 deployments covering 193 million people.',
  keywords:
    'Open Healthcare Network Foundation, CARE, CARE 3.1, Digital Public Goods, open source health infrastructure, healthcare DPI, EMR, HMIS, FHIR R5, MIT license, ABDM, TeleICU',
  openGraph: {
    title: 'Open Healthcare Network Foundation - Open Health Infrastructure',
    description:
      'The neutral foundation stewarding CARE, open digital public infrastructure for healthcare. CARE 3.1 Matcha is out now.',
    images: [
      {
        url: '/og/ohc-landing-cover.png',
        width: 1920,
        height: 1080,
        alt: 'Open Healthcare Network Foundation',
      },
    ],
  },
  twitter: {
    title: 'Open Healthcare Network Foundation - Open Health Infrastructure',
    description:
      'CARE is the flagship open-source Digital Public Good stewarded by OHC Foundation. CARE 3.1 Matcha is out now.',
    images: ['/og/ohc-landing-cover.png'],
  },
}

const release = '/releases/care-matcha'
const keynote = 'https://decks.ohc.network/core/care-3-1-keynote/'

const trust = [
  'Verified Digital Public Good',
  'MIT licensed',
  'FHIR-aligned',
  'Self-hostable',
]

const stats = [
  { value: '193M', label: 'People covered by live deployments' },
  { value: '16', label: 'Live deployments' },
  { value: '3,456', label: 'Facilities running CARE' },
  { value: '4.7M', label: 'Patient-care records' },
]

const solutions = [
  {
    href: '/solutions/hospital-management',
    title: 'Hospital Management',
    text: 'Registration to discharge in one record: admissions, beds, orders, pharmacy and billing.',
    icon: Hospital,
  },
  {
    href: '/solutions/emergency-critical-care',
    title: 'Emergency & Critical Care',
    text: 'Triage, resuscitation and ICU workflows on workspaces built for the bedside.',
    icon: Siren,
  },
  {
    href: '/solutions/teleicu',
    title: 'TeleICU',
    text: 'Hub-and-spoke critical care with remote rounds, live bedside cameras and monitors.',
    icon: Monitor,
  },
  {
    href: '/solutions/mother-child-health',
    title: 'Mother & Child Health',
    text: 'Antenatal care, growth charts, milestones and immunization schedules from policy.',
    icon: Baby,
  },
  {
    href: '/solutions/palliative-care',
    title: 'Palliative Care',
    text: 'Home-based care across the community, with longitudinal records and follow-up.',
    icon: HeartPulse,
  },
  {
    href: '/solutions/specialty-clinics',
    title: 'Specialty Clinics',
    text: 'Dental, vision and specialty workspaces, with charts that plug into any form.',
    icon: Stethoscope,
  },
  {
    href: '/solutions/care-clinics',
    title: 'CARE Clinics',
    text: 'Free, open-source clinic software that runs on your own computer, on Mac and Windows.',
    icon: Building2,
  },
  {
    href: '/solutions/diagnostics-pharmacy',
    title: 'Diagnostics & Pharmacy',
    text: 'Batch specimen collection, multiple reports per order and FEFO dispensing.',
    icon: FlaskConical,
  },
  {
    href: '/solutions/care-janwar',
    title: 'Care Janwar',
    text: 'Veterinary and animal health on the same open core, for facilities and field programs.',
    icon: PawPrint,
  },
]

const openness = [
  {
    title: 'FHIR-aligned by design',
    text: 'Re-architected on FHIR in CARE 3.0, with SNOMED CT, LOINC, UCUM and ICD-10 bindings and ABDM support.',
    icon: Network,
    href: '/product/standards-architecture',
  },
  {
    title: 'Self-host anywhere',
    text: 'Run CARE on your own servers, in your own country, under your own policies. Your data stays yours.',
    icon: Server,
    href: '/developers',
  },
  {
    title: 'MIT licensed, verified DPG',
    text: 'Free to use, adapt and redistribute. Listed in the Digital Public Goods registry. No licence fees, no lock-in.',
    icon: Scale,
    href: '/foundation/governance',
  },
  {
    title: 'Extend with plugins',
    text: 'Install apps at runtime from the App Store, or build your own questionnaire types, workspaces and integrations.',
    icon: Boxes,
    href: '/build-on-care',
  },
]

const standards = ['FHIR R5', 'SNOMED CT', 'LOINC', 'UCUM', 'ICD-10', 'ABDM']

const agenda = [
  'Clinical care',
  'Forms that act',
  'Workspaces',
  'Operations',
  'Plugins',
  'CARE AI',
]

const releaseNumbers = [
  { value: '127', label: 'features' },
  { value: '115', label: 'fixes' },
  { value: '487', label: 'commits' },
  { value: '35+', label: 'contributors' },
]

function ReleaseChip() {
  return (
    <Link
      href={release}
      className="group inline-flex max-w-full items-center gap-2 rounded-full border border-primary-200 bg-card py-1 pr-3 pl-1 text-sm/6 font-medium text-foreground shadow-xs transition-colors hover:border-primary-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
    >
      <Badge solid size="sm">
        New
      </Badge>
      <span className="truncate">CARE 3.1 Matcha is here</span>
      <ArrowRight
        className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </Link>
  )
}

export default function Home() {
  return (
    <main>
      {/* 1. Hero */}
      <PageHero
        eyebrow={<ReleaseChip />}
        title="Open digital public infrastructure for healthcare"
        lead="Open Healthcare Network Foundation stewards CARE, the open-source EMR and hospital platform that governments, hospitals and clinics run themselves, from the front desk to the ICU."
        actions={
          <>
            <ButtonLink href="/product/care-core" size="xl">
              Explore CARE
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="xl">
              Partner with us
            </ButtonLink>
          </>
        }
        media={
          <DemoClip
            slug="ws-teleicu"
            label="A TeleICU workspace in CARE 3.1, with the live bedside camera and patient monitor beside the clinical record"
            priority
          />
        }
      >
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm/6 font-medium text-muted-foreground">
          {trust.map((item) => (
            <li key={item} className="inline-flex items-center gap-1.5">
              <BadgeCheck
                className="size-4 text-primary"
                strokeWidth={2}
                aria-hidden="true"
              />
              {item}
            </li>
          ))}
        </ul>
      </PageHero>

      {/* 2. Proof */}
      <Section tone="muted" aria-labelledby="proof-title">
        <SectionHeader
          eyebrow="In the field"
          titleId="proof-title"
          title="Health systems already run on CARE"
          lead="Live deployments run CARE every day, and the numbers behind them are published openly."
        />
        <StatBand className="mt-12" stats={stats} />
        <Muted className="mt-4 text-sm/6 sm:text-sm/6">
          Source:{' '}
          <a
            href="https://metrics.ohc.network"
            className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
          >
            metrics.ohc.network
          </a>
          , 3 December 2026.{' '}
          <Link
            href="/impact"
            className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
          >
            See our impact
          </Link>
        </Muted>
        <div className="mt-16 border-t border-border pt-10">
          <p className="text-center text-sm/6 font-semibold text-muted-foreground">
            Supported by institutions that back open infrastructure
          </p>
          <SupporterLogos className="mt-8" />
        </div>
      </Section>

      {/* 3. What CARE does */}
      <Section aria-labelledby="care-title">
        <SectionHeader
          eyebrow="What CARE does"
          titleId="care-title"
          title="One open platform for the whole patient journey"
          lead="Admit a patient, chart at the bedside, act on what the forms capture and let AI do the typing. Every screen below ships in CARE 3.1."
        />
        <div className="mt-16 space-y-20 sm:mt-20 sm:space-y-28">
          <DemoFeature
            eyebrow="Admissions & beds"
            title="Admit on one screen. See every bed at a glance."
            clip="admission"
            clipLabel="Admitting a patient in CARE: bed, care team and account on one form"
            points={[
              'Bed, care team and account opened in a single form',
              'A live bed board for every ward: occupied, vacant and reserved',
              'Press ⌘K anywhere to jump straight to a patient',
            ]}
            link={{
              href: '/solutions/hospital-management',
              label: 'Hospital management',
            }}
          >
            The front desk and the ward share one record, so a patient is
            admitted, bedded and visible to the team in seconds.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Forms that act"
            title="Forms that do something when you submit them"
            clip="questionnaire-actions"
            clipLabel="A questionnaire in CARE setting encounter priority and tagging the patient on submit"
            points={[
              'Build any form in Questionnaire Studio, no code needed',
              'Rules on submit: set priority, show a message, tag the patient',
              'Drafts, amendments and reusable templates',
            ]}
            link={{ href: '/product/care-core', label: 'Explore CARE Core' }}
          >
            Clinical teams design their own forms, and the answers drive the
            next step of care instead of sitting in a record.
          </DemoFeature>
          <DemoFeature
            eyebrow="Workspaces"
            title="Every department gets the screen it needs"
            clip="workspace-studio"
            clipLabel="Composing an encounter workspace from widgets in Workspace Studio"
            points={[
              'Compose encounter screens from widgets, per role or department',
              'Ready-made workspaces for OPD, ward rounds, emergency and TeleICU',
              'Full-screen encounters built for the bedside',
            ]}
            link={{
              href: '/solutions/emergency-critical-care',
              label: 'Emergency & critical care',
            }}
          >
            Workspace Studio turns one platform into an emergency board, an ICU
            station or a mother and child clinic.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="CARE AI"
            title="AI that fills the form, with a clinician in charge"
            clip="filly"
            clipLabel="Filly, the CARE AI scribe, filling a consultation form from a conversation"
            points={[
              'Filly, an AI scribe that fills consultation forms',
              'AI Vision reads lab reports and documents into fields',
              'Every suggestion is reviewed before it is saved',
            ]}
            link={{ href: '/product/care-ai', label: 'Explore CARE AI' }}
          >
            Assistive AI works on structured, auditable data and leaves every
            clinical decision with the care team.
          </DemoFeature>
        </div>
      </Section>

      {/* 4. Solutions */}
      <Section tone="muted" aria-labelledby="solutions-title">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Solutions"
            titleId="solutions-title"
            title="Built for every kind of care"
            lead="One core, packaged into workflows for hospitals, critical care, clinics, community programs and more."
          />
          <ButtonLink
            href="/solutions"
            variant="outline"
            size="lg"
            className="shrink-0 self-start lg:self-auto"
          >
            All solutions
          </ButtonLink>
        </div>
        <FeatureGrid columns={3} className="mt-12">
          {solutions.map((s) => (
            <FeatureCard
              key={s.href}
              icon={s.icon}
              title={s.title}
              href={s.href}
              linkLabel="Explore"
            >
              {s.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      {/* 5. Open & interoperable */}
      <Section tone="primary-dark" aria-labelledby="open-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Open by design"
              titleId="open-title"
              title="Infrastructure you own, not software you rent"
              lead="CARE is stewarded by a neutral foundation with open governance, so health systems can adopt it, adapt it and keep running it for decades."
              actions={
                <ButtonLink href="/build-on-care" size="lg">
                  Build on CARE
                </ButtonLink>
              }
            />
            <ul
              aria-label="Standards CARE supports"
              className="mt-10 flex flex-wrap gap-2"
            >
              {standards.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-border px-3 py-1 text-sm/6 font-medium text-foreground"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <FeatureGrid columns={2} className="lg:col-span-7">
            {openness.map((o) => (
              <FeatureCard
                key={o.title}
                icon={o.icon}
                title={o.title}
                href={o.href}
              >
                {o.text}
              </FeatureCard>
            ))}
          </FeatureGrid>
        </div>
      </Section>

      {/* 6. Recognition */}
      <Section aria-labelledby="voices-title">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Recognition"
            titleId="voices-title"
            title="Recognised by people who build infrastructure"
          />
          <Link
            href="/network"
            className="group inline-flex shrink-0 items-center gap-1 rounded-sm text-sm font-semibold text-primary hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:text-base"
          >
            Meet the network
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
        <Testimonials className="mt-12" />
      </Section>

      {/* 7. Latest release */}
      <Section tone="muted" aria-labelledby="release-title">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs lg:col-span-7">
            <div className="border-b border-border bg-muted p-1.5 sm:p-2">
              <DemoClip
                slug="bed-board"
                label="The CARE 3.1 bed board showing occupied, vacant and reserved beds across wards"
              />
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <Eyebrow>Latest release · CARE 3.1</Eyebrow>
              <SubsectionTitle
                as="h2"
                id="release-title"
                className="mt-2 sm:text-3xl/10"
              >
                Matcha: the biggest CARE release yet
              </SubsectionTitle>
              <p className="mt-3 text-base/7 text-pretty text-muted-foreground">
                One-screen admission, forms that act, workspaces for every
                department, a plugin App Store and CARE AI.
              </p>
              <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {releaseNumbers.map((n) => (
                  <div key={n.label} className="flex flex-col-reverse">
                    <dt className="text-sm/6 text-muted-foreground">
                      {n.label}
                    </dt>
                    <dd className="text-2xl font-bold tracking-tight text-foreground tabular-nums">
                      {n.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink href={release} size="lg">
                  See what&apos;s new
                </ButtonLink>
                <ButtonLink href="/releases" variant="outline" size="lg">
                  All releases
                </ButtonLink>
              </div>
            </div>
          </article>
          <article className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8 lg:col-span-5">
            <div>
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary-50 text-primary-800 ring-1 ring-primary-100 ring-inset">
                <CalendarDays
                  className="size-5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </div>
              <Eyebrow className="mt-6">Demo Day</Eyebrow>
              <SubsectionTitle className="mt-2">
                Watch CARE 3.1 follow one patient from the front desk to
                discharge
              </SubsectionTitle>
              <p className="mt-3 text-base/7 text-muted-foreground">
                <time dateTime="2026-12-03T15:00:00+05:30">
                  3 December 2026 · 3:00 PM IST
                </time>
                , live on Zoom, in six chapters.
              </p>
              <ol className="mt-6 divide-y divide-border border-y border-border">
                {agenda.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-center gap-4 py-3 text-sm/6 font-medium text-foreground sm:text-base/7"
                  >
                    <span className="w-6 font-mono text-xs text-muted-foreground tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col xl:flex-row">
              <ButtonLink href="/events/3.1-demo" size="lg">
                Demo Day
              </ButtonLink>
              <ButtonLink href={keynote} external variant="outline" size="lg">
                Keynote deck
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </article>
        </div>
      </Section>

      {/* 8. CTA */}
      <CtaBand
        title="Bring CARE to your health system"
        lead="Deploy it, fund the open core, or build on it. The foundation keeps the commons secure, documented and dependable."
        primary={{ href: '/contact', label: 'Partner with us' }}
        secondary={{ href: '/support', label: 'Fund the commons' }}
      />
    </main>
  )
}
