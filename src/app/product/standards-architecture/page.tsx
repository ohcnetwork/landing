import {
  Activity,
  Braces,
  BrainCircuit,
  DatabaseZap,
  FileJson2,
  FileLock2,
  Gauge,
  KeyRound,
  Languages,
  LockKeyhole,
  LogOut,
  Network,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'
import type { Metadata } from 'next'

import {
  ButtonLink,
  careStat,
  CtaBand,
  FeatureCard,
  FeatureGrid,
  LiveStatsDate,
  PageHero,
  Section,
  SectionHeader,
  StatBand,
} from '@/components/site'
import { Muted } from '@/components/ui/typography'
import { siteOpenGraph, siteShareImage } from '@/lib/share-metadata'
import { CheckList, ChipList } from '../_components'

export const metadata: Metadata = {
  title: 'Standards & Architecture - CARE Platform',
  description:
    'CARE is built on a FHIR-aligned data model with SNOMED CT, LOINC, UCUM, ICD-10 and ABDM alignment, open APIs, runtime configuration, plugins and security by default. Open source under MIT and self-hostable.',
  keywords:
    'CARE standards architecture, FHIR, FHIR R5, SNOMED CT, LOINC, UCUM, ICD-10, ABDM, open healthcare APIs, terminology services, self-hosted EMR, MIT licensed',
  alternates: {
    canonical: '/product/standards-architecture',
  },
  openGraph: {
    ...siteOpenGraph,
    title: 'Standards & Architecture - CARE Platform',
    description:
      'A FHIR-aligned, open source, self-hostable core: deploy once, configure anywhere, secure by default.',
    url: '/product/standards-architecture',
    images: [siteShareImage],
  },
}

const fhirMap = [
  ['Patients & identifiers', 'Patient'],
  ['Encounters & care teams', 'Encounter'],
  ['Vitals & observations', 'Observation'],
  ['Symptoms & diagnoses', 'Condition'],
  ['Procedures', 'Procedure'],
  ['Forms & answers', 'Questionnaire · QuestionnaireResponse'],
  ['Coded answers', 'ValueSet'],
  ['Prescriptions & dispensing', 'MedicationRequest · MedicationDispense'],
  ['Lab & imaging orders', 'ServiceRequest · Specimen · DiagnosticReport'],
  ['Vaccines', 'Immunization'],
  ['Safety alerts', 'DetectedIssue'],
  ['Schedules & appointments', 'Schedule · Slot · Appointment'],
  ['Billing', 'Account · ChargeItem · Invoice'],
  ['Wards & beds', 'Location'],
]

const standards = [
  {
    name: 'FHIR R5',
    description:
      'FHIR-aligned resources and APIs for modern health data exchange and workflow modelling.',
  },
  {
    name: 'SNOMED CT',
    description:
      'Clinical terminology for structured observations, findings, procedures and concepts.',
  },
  {
    name: 'LOINC',
    description:
      'Laboratory and observation coding for diagnostic and measurement workflows.',
  },
  {
    name: 'UCUM',
    description:
      'Standard units for measurements, vitals, labs and quantitative observations.',
  },
  {
    name: 'ICD-10',
    description:
      'Classification support for diagnosis grouping, reporting and program analytics.',
  },
  {
    name: 'ABDM',
    description:
      'India digital health alignment through CARE Apps and integration patterns.',
  },
]

const architecture: { title: string; description: string; icon: LucideIcon }[] =
  [
    {
      title: 'Configurable forms',
      description:
        'Questionnaires map operational workflows to structured clinical data, versioned and scoped to an instance, facility or department.',
      icon: FileJson2,
    },
    {
      title: 'Terminology bindings',
      description:
        'Value sets, bring-your-own terminology and shared terminology services align local workflows with standards.',
      icon: Languages,
    },
    {
      title: 'Open APIs',
      description:
        'API-first, so hospitals, governments and partners integrate without closed vendor gates.',
      icon: Braces,
    },
    {
      title: 'Plugin extensibility',
      description:
        'Apps extend CARE for national rails, TeleICU, AI, labs, pharmacy, billing and analytics, installed at runtime.',
      icon: Network,
    },
  ]

const security: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Two-factor admin',
    description: 'The admin site asks for a second factor.',
    icon: KeyRound,
  },
  {
    title: 'Sessions end cleanly',
    description: 'Tokens are revoked the moment a user signs out.',
    icon: LogOut,
  },
  {
    title: 'Rate limits',
    description: 'Repeated attempts are slowed down at the door.',
    icon: Gauge,
  },
  {
    title: 'Prometheus metrics',
    description:
      'Operators watch the health of every deployment with standard tooling.',
    icon: Activity,
  },
  {
    title: 'Private error reports',
    description: 'Error reports never carry request bodies off the server.',
    icon: FileLock2,
  },
  {
    title: 'Roles and audit trails',
    description:
      'Role-based access on every record, and an audit trail of who did what.',
    icon: LockKeyhole,
  },
]

const deployment = [
  'Self-hosted',
  'Government cloud',
  'Hospital VPC',
  'Hybrid deployments',
  'Cloud-agnostic infrastructure',
  'Mobile-first workflows',
]

export default function StandardsArchitecture() {
  return (
    <main>
      <PageHero
        eyebrow="Standards & architecture"
        title="Standards-first by design, not integration as an afterthought."
        lead="CARE is a FHIR-aligned, open source core: configurable forms, terminology bindings, open APIs, runtime configuration, plugins, sovereign hosting and structured data that AI can work from."
        actions={
          <>
            <ButtonLink href="/product/care-core" size="xl">
              Explore CARE Core
            </ButtonLink>
            <ButtonLink
              href="/about/security-compliance"
              variant="outline"
              size="xl"
            >
              Security & compliance
            </ButtonLink>
          </>
        }
      >
        <ChipList
          align="center"
          items={['FHIR R5', 'SNOMED CT', 'LOINC', 'UCUM', 'ICD-10', 'ABDM']}
        />
      </PageHero>

      <Section aria-labelledby="fhir-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              titleId="fhir-title"
              eyebrow="Data model"
              title="A FHIR-aligned record, from the ground up."
              lead="CARE 3.0 re-architected the platform around FHIR resources. Every workflow in CARE writes to the same structured, standards-shaped record, so data captured at the bedside can be exchanged, analysed and reused without a translation project."
            />
            <CheckList
              className="mt-8"
              items={[
                'One shared record for every module and plugin',
                'Coded answers bound to value sets',
                'Amended answers keep the original on record',
              ]}
            />
          </div>
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
              <table className="w-full text-left text-sm/6 sm:text-base/7">
                <caption className="sr-only">
                  How CARE concepts map to FHIR resources
                </caption>
                <thead className="bg-soft-background">
                  <tr>
                    <th
                      scope="col"
                      className="px-4 py-3 font-semibold text-foreground sm:px-6"
                    >
                      In CARE
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 font-semibold text-foreground sm:px-6"
                    >
                      FHIR resource
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {fhirMap.map(([concept, resource]) => (
                    <tr key={concept}>
                      <th
                        scope="row"
                        className="px-4 py-3 align-top font-medium text-foreground sm:px-6"
                      >
                        {concept}
                      </th>
                      <td className="px-4 py-3 align-top font-mono text-xs/6 break-words text-primary-800 sm:px-6 sm:text-sm/7">
                        {resource}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="standards-title">
        <SectionHeader
          titleId="standards-title"
          eyebrow="Standards layer"
          title="CARE speaks the language of modern health systems."
        />
        <FeatureGrid columns={3} className="mt-12">
          {standards.map((standard) => (
            <FeatureCard
              key={standard.name}
              icon={DatabaseZap}
              title={standard.name}
            >
              {standard.description}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section aria-labelledby="architecture-title">
        <SectionHeader
          titleId="architecture-title"
          eyebrow="Architecture principles"
          title="Modular workflows on a shared clinical data foundation."
          lead="CARE doesn’t treat interoperability as a later integration project. Structured resources, configurable forms, terminology and APIs let deployments adapt locally while preserving data reuse."
        />
        <FeatureGrid columns={4} className="mt-12">
          {architecture.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.description}
            </FeatureCard>
          ))}
        </FeatureGrid>
        <div className="mt-12 grid gap-4 sm:gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-soft-background p-6 sm:p-8">
            <h3 className="text-base/7 font-semibold text-foreground sm:text-lg/7">
              Backend
            </h3>
            <ChipList
              className="mt-4"
              items={[
                'Django',
                'Django REST Framework',
                'Celery',
                'PostgreSQL',
                'Redis',
                'Object storage',
              ]}
            />
          </div>
          <div className="rounded-2xl border border-border bg-soft-background p-6 sm:p-8">
            <h3 className="text-base/7 font-semibold text-foreground sm:text-lg/7">
              Frontend
            </h3>
            <ChipList
              className="mt-4"
              items={[
                'React',
                'TypeScript',
                'Vite',
                'Module federation plugins',
                'Type-checked routing',
              ]}
            />
          </div>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="deploy-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-6"
            titleId="deploy-title"
            eyebrow="Deploy once, configure anywhere"
            title="Health systems should own their infrastructure and data."
            lead="CARE is self-hostable and cloud-agnostic. Governments and institutions run it in their own infrastructure, integrate it with national systems, and keep local control over data and operations."
          />
          <div className="space-y-6 lg:col-span-6">
            <CheckList
              items={[
                'One build serves every state: settings load at runtime',
                'Plugins are installed and configured at runtime from the App Store',
                'Plugins can add slots and hide or replace core links per deployment',
                'Forms, value sets, workspaces and print templates are configuration, not code',
              ]}
            />
            <ChipList items={deployment} />
          </div>
        </div>
      </Section>

      <Section tone="primary-dark" aria-labelledby="security-title">
        <SectionHeader
          titleId="security-title"
          eyebrow="Secure by default"
          title="Security that ships with the platform."
          lead="CARE 3.1 tightened the defaults every deployment gets, from sign-in to error reporting."
          actions={
            <ButtonLink href="/about/security-compliance" variant="outline">
              Security & compliance
            </ButtonLink>
          }
        />
        <FeatureGrid columns={3} className="mt-12">
          {security.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.description}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section aria-labelledby="ai-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-6"
            titleId="ai-title"
            eyebrow="AI-readiness"
            title="AI works best on a structured, traceable, interoperable record."
            lead="OHC frames AI as assistive and human-in-the-loop. CARE can support voice-filled forms, documentation drafts, summaries and document understanding because workflows are connected to structured data and audit trails."
            actions={
              <ButtonLink href="/product/care-ai" variant="outline">
                Explore CARE AI
              </ButtonLink>
            }
          />
          <FeatureGrid columns={2} className="self-center lg:col-span-6">
            <FeatureCard icon={BrainCircuit} title="AI drafts, flagged">
              Generated content is a draft until a person accepts it.
            </FeatureCard>
            <FeatureCard icon={ShieldCheck} title="Auditability">
              Who generated, edited and saved what, on the record.
            </FeatureCard>
            <FeatureCard icon={KeyRound} title="Role-based access">
              AI sees only what the user’s role allows.
            </FeatureCard>
            <FeatureCard icon={DatabaseZap} title="Structured clinical data">
              Coded, unit-aware data AI can read and write back.
            </FeatureCard>
          </FeatureGrid>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="open-title">
        <SectionHeader
          titleId="open-title"
          eyebrow="Open source"
          title="MIT licensed. Built in the open."
          lead="CARE is a verified Digital Public Good. Anyone can read, run, modify and redistribute it, and every change is reviewed in public."
          actions={
            <>
              <ButtonLink href="https://github.com/ohcnetwork/care_fe" external>
                CARE on GitHub
              </ButtonLink>
              <ButtonLink href="/developers" variant="outline">
                Developer docs
              </ButtonLink>
            </>
          }
        />
        <StatBand
          className="mt-12"
          stats={[
            { value: 'MIT', label: 'Open source licence' },
            { value: '1,491', label: 'Contributors over six years' },
            careStat('deployments', { detail: undefined }),
            careStat('people', { detail: undefined }),
          ]}
        />
        <Muted className="mt-6">
          Sources: contributors.ohc.network (3 December 2026) and
          metrics.ohc.network (<LiveStatsDate />
          ).
        </Muted>
      </Section>

      <CtaBand
        title="Build on an open, standards-aligned core."
        lead="Talk to us about deploying CARE in your infrastructure, or start building a plugin today."
        primary={{ href: '/contact', label: 'Talk to us' }}
        secondary={{ href: '/build-on-care', label: 'Build on CARE' }}
      />
    </main>
  )
}
