import dayjs from 'dayjs'
import {
  ArrowRight,
  Baby,
  BadgeCheck,
  Blocks,
  Boxes,
  BrainCircuit,
  Building2,
  ClipboardList,
  Code2,
  FileText,
  FlaskConical,
  HeartPulse,
  Hospital,
  Landmark,
  Layers3,
  Monitor,
  Network,
  PawPrint,
  Scale,
  Server,
  Siren,
  Stethoscope,
  Wallet,
  Workflow,
} from 'lucide-react'
import type { Metadata } from 'next'

import { HeroReel } from '@/components/home/hero-reel'
import { SupporterLogos } from '@/components/home/supporter-logos'
import { Testimonials } from '@/components/home/testimonials'
import { Link } from '@/components/link'
import {
  ButtonLink,
  CtaBand,
  FeatureCard,
  FeatureGrid,
  MediaFrame,
  PageHero,
  Section,
  SectionHeader,
  StatBand,
} from '@/components/site'
import { Badge } from '@/components/ui/badge'
import { Muted } from '@/components/ui/typography'
import { YouTubeVideo } from '@/components/youtube-video'
import { getFeaturedPosts } from '@/lib/blog'
import {
  siteOpenGraph,
  siteShareImage,
  siteTwitter,
} from '@/lib/share-metadata'

export const metadata: Metadata = {
  title: 'Open Healthcare Network Foundation - Open Health Infrastructure',
  description:
    'Open Healthcare Network Foundation stewards CARE, an MIT-licensed Digital Public Good: a self-hostable, FHIR-aligned EMR and hospital platform live across 16 deployments covering 193 million people.',
  keywords:
    'Open Healthcare Network Foundation, CARE, CARE 3.1, Digital Public Goods, open source health infrastructure, healthcare DPI, EMR, HMIS, FHIR R5, MIT license, ABDM, TeleICU',
  alternates: { canonical: '/' },
  openGraph: {
    ...siteOpenGraph,
    url: '/',
    title: 'Open Healthcare Network Foundation - Open Health Infrastructure',
    description:
      'The neutral foundation stewarding CARE, open digital public infrastructure for healthcare. CARE 3.1 Matcha is out now.',
    images: [siteShareImage],
  },
  twitter: {
    ...siteTwitter,
    title: 'Open Healthcare Network Foundation - Open Health Infrastructure',
    description:
      'CARE is the flagship open-source Digital Public Good stewarded by OHC Foundation. CARE 3.1 Matcha is out now.',
    images: ['/og/ohc-landing-cover.png'],
  },
}

const release = '/releases/care-matcha'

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
    href: '/apps',
  },
]

const standards = ['FHIR R5', 'SNOMED CT', 'LOINC', 'UCUM', 'ICD-10', 'ABDM']

const foundationLayer = [
  {
    title: 'Core platform',
    text: 'Stable primitives, APIs, forms, access control, audit trails, reports and extensibility.',
  },
  {
    title: 'Standards',
    text: 'FHIR-aligned modelling, terminology bindings, ABDM patterns and implementation guides.',
  },
  {
    title: 'Quality and security',
    text: 'Release discipline, vulnerability handling, testing expectations and documentation quality.',
  },
  {
    title: 'Ecosystem',
    text: 'Developer community, clinical review, implementation partners and public-good funding paths.',
  },
  {
    title: 'AI readiness',
    text: 'Assistive, human-reviewed documentation and summarisation on structured clinical data.',
  },
]

const coreModules = [
  {
    title: 'Longitudinal patient records',
    text: 'One record per patient across facilities, encounters and years of care.',
    icon: FileText,
  },
  {
    title: 'Every kind of encounter',
    text: 'Outpatient, inpatient, emergency, observation and home visits.',
    icon: Stethoscope,
  },
  {
    title: 'Forms, notes and orders',
    text: 'Configurable clinical forms, notes, orders and prescriptions.',
    icon: ClipboardList,
  },
  {
    title: 'Labs, pharmacy and billing',
    text: 'Diagnostics, pharmacy, inventory, radiology and billing on the same record.',
    icon: FlaskConical,
  },
  {
    title: 'Care coordination',
    text: 'Tasks, referrals, care plans, bed management and dashboards.',
    icon: Workflow,
  },
  {
    title: 'Open APIs and apps',
    text: 'ABDM, TeleICU, AI documentation and plugins, all on open APIs.',
    icon: Blocks,
  },
]

const compounding = [
  {
    title: 'Software leverage',
    text: 'Each reusable module, form and integration reduces the cost of the next public health deployment.',
    icon: Layers3,
  },
  {
    title: 'Open distribution',
    text: 'Governments, hospitals, implementers, clinicians and developers can adopt without vendor permission.',
    icon: Network,
  },
  {
    title: 'Data foundation for AI',
    text: 'Assistive AI becomes safer when it sits on structured, interoperable, auditable health data.',
    icon: BrainCircuit,
  },
  {
    title: 'Governance moat',
    text: 'The foundation turns open source into infrastructure institutions can trust for long-term operations.',
    icon: Landmark,
  },
]

const audiences = [
  {
    title: 'Governments',
    text: 'Own, adapt and scale health infrastructure locally.',
    href: '/contact',
    icon: Landmark,
  },
  {
    title: 'Funders',
    text: 'Back the shared core, not one-off software delivery.',
    href: '/support',
    icon: Wallet,
  },
  {
    title: 'Hospitals',
    text: 'Deploy practical HMIS and EMR workflows without licence lock-in.',
    href: '/solutions/hospital-management',
    icon: Hospital,
  },
  {
    title: 'Implementation partners',
    text: 'Localise CARE and contribute improvements back.',
    href: '/ecosystem/implementation-partners',
    icon: Building2,
  },
  {
    title: 'Developers',
    text: 'Build open-source healthcare infrastructure used in the field.',
    href: '/developers',
    icon: Code2,
  },
  {
    title: 'Clinicians',
    text: 'Shape workflows, forms, safety and AI documentation behaviour.',
    href: '/ecosystem/clinicians',
    icon: Stethoscope,
  },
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
  const posts = getFeaturedPosts(3)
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
        media={<HeroReel />}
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

      {/* 3. Foundation layer */}
      <Section aria-labelledby="foundation-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-5"
            eyebrow="Foundation layer"
            titleId="foundation-title"
            title="The institution around the healthcare OS"
            lead="Health systems do not adopt source code alone. They need governance, releases, documentation, security and an ecosystem that keeps the shared core dependable over years."
            actions={
              <ButtonLink
                href="/foundation/governance"
                variant="outline"
                size="lg"
              >
                Governance
              </ButtonLink>
            }
          />
          <ol className="divide-y divide-border border-y border-border lg:col-span-7">
            {foundationLayer.map((item, index) => (
              <li
                key={item.title}
                className="grid gap-2 py-5 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-8"
              >
                <h3 className="flex items-center gap-3 text-base/7 font-semibold text-foreground">
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {item.title}
                </h3>
                <p className="text-base/7 text-pretty text-muted-foreground">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* 4. CARE Core */}
      <Section tone="ink" aria-labelledby="core-title">
        <SectionHeader
          align="center"
          eyebrow="CARE Core"
          titleId="core-title"
          title="One open core. Many real workflows."
          lead="CARE Core provides the common primitives every health system needs. Apps extend it for national rails, HMIS, TeleICU, palliative care, AI documentation, pharmacy, billing and analytics."
        />
        <FeatureGrid columns={3} className="mt-12">
          {coreModules.map((m) => (
            <FeatureCard key={m.title} icon={m.icon} title={m.title}>
              {m.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/product/care-core" size="lg">
            Explore CARE Core
          </ButtonLink>
          <ButtonLink
            href="/product/apps-integrations"
            variant="outline"
            size="lg"
          >
            Apps & integrations
          </ButtonLink>
        </div>
      </Section>

      {/* 5. Solutions */}
      <Section aria-labelledby="solutions-title">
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

      {/* 6. Open & interoperable */}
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

      {/* 7. Why this can scale */}
      <Section aria-labelledby="scale-title">
        <SectionHeader
          eyebrow="Why this can scale"
          titleId="scale-title"
          title="A nonprofit with product leverage"
          lead="Each implementation makes the infrastructure better, each partner expands distribution, and each funded release makes the next adoption cheaper."
        />
        <FeatureGrid columns={4} className="mt-12">
          {compounding.map((c) => (
            <FeatureCard key={c.title} icon={c.icon} title={c.title}>
              {c.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      {/* 8. GitHub story */}
      <Section tone="muted" aria-labelledby="github-title">
        <SectionHeader
          align="center"
          eyebrow="Built in the open"
          titleId="github-title"
          title="Open-source collaboration, shown through the work"
          lead="Clinicians, engineers and institutions building healthcare infrastructure together, in public, on GitHub."
        />
        <div className="mx-auto mt-12 max-w-5xl">
          <MediaFrame elevated>
            <YouTubeVideo
              videoId="-wxIzaqvkQA"
              title="Open Healthcare Network: the GitHub story"
              className="rounded-xl"
            />
          </MediaFrame>
        </div>
      </Section>

      {/* 9. Recognition */}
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

      {/* 10. Blog */}
      {posts.length > 0 && (
        <Section tone="muted" aria-labelledby="blog-title">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="Blog"
              titleId="blog-title"
              title="Notes for builders of public-good health infrastructure"
            />
            <ButtonLink
              href="/blog"
              variant="outline"
              size="lg"
              className="shrink-0 self-start lg:self-auto"
            >
              Read the blog
            </ButtonLink>
          </div>
          <FeatureGrid columns={3} className="mt-12">
            {posts.map((post) => (
              <FeatureCard
                key={post.slug}
                title={post.title}
                href={`/blog/${post.slug}`}
                linkLabel="Read"
              >
                <time
                  dateTime={post.publishedAt}
                  className="block text-sm/6 font-medium text-foreground"
                >
                  {dayjs(post.publishedAt).format('D MMM YYYY')}
                </time>
                {post.excerpt}
              </FeatureCard>
            ))}
          </FeatureGrid>
        </Section>
      )}

      {/* 11. Who works with OHC */}
      <Section aria-labelledby="paths-title">
        <SectionHeader
          eyebrow="Work with OHC"
          titleId="paths-title"
          title="One foundation, many ways in"
          lead="Governments deploy, funders support, implementation partners localise, developers contribute and clinicians shape the workflows."
        />
        <FeatureGrid columns={3} className="mt-12">
          {audiences.map((a) => (
            <FeatureCard
              key={a.title}
              icon={a.icon}
              title={a.title}
              href={a.href}
            >
              {a.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      {/* 12. CTA */}
      <CtaBand
        title="Build the open healthcare commons"
        lead="Help the foundation maintain the shared core, governance, security, documentation and ecosystem that let health systems run modern software without vendor lock-in."
        primary={{ href: '/support', label: 'Fund the commons' }}
        secondary={{ href: '/contact', label: 'Start a conversation' }}
      />
    </main>
  )
}
