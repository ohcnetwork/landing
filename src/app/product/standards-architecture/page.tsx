import type { Metadata } from 'next'

import { CareLinks } from '@/components/product'
import {
  ButtonLink,
  CtaBand,
  MediaHero,
  PhotoBand,
  Section,
  SectionHeader,
  StoryRow,
  TextPoints,
} from '@/components/site'
import { siteOpenGraph, siteShareImage } from '@/lib/share-metadata'
import { ChipList } from '../_components'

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

const architecture = [
  {
    title: 'Configurable forms',
    description:
      'Questionnaires map operational workflows to structured clinical data, versioned and scoped to an instance, facility or department.',
  },
  {
    title: 'Terminology bindings',
    description:
      'Value sets, bring-your-own terminology and shared terminology services align local workflows with standards.',
  },
  {
    title: 'Open APIs',
    description:
      'API-first, so hospitals, governments and partners integrate without closed vendor gates.',
  },
  {
    title: 'Plugin extensibility',
    description:
      'Apps extend CARE for national rails, TeleICU, AI, labs, pharmacy, billing and analytics, installed at runtime.',
  },
]

const security = [
  {
    title: 'Two-factor admin',
    description: 'The admin site asks for a second factor.',
  },
  {
    title: 'Sessions end cleanly',
    description: 'Tokens are revoked the moment a user signs out.',
  },
  {
    title: 'Rate limits',
    description: 'Repeated attempts are slowed down at the door.',
  },
  {
    title: 'Prometheus metrics',
    description:
      'Operators watch the health of every deployment with standard tooling.',
  },
  {
    title: 'Private error reports',
    description: 'Error reports never carry request bodies off the server.',
  },
  {
    title: 'Roles and audit trails',
    description:
      'Role-based access on every record, and an audit trail of who did what.',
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
      <MediaHero
        poster="/field/gh-two-devs.webp"
        position="object-[60%_40%]"
        label="Two CARE engineers reviewing code together at the OHC office"
        eyebrow="Standards & architecture"
        title="Standards first,"
        accent="so the data can travel."
        lead="A FHIR-aligned record, coded with SNOMED CT and LOINC, on open APIs that a government can host on its own servers."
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
        <CareLinks current="/product/standards-architecture" />
      </MediaHero>

      <Section tone="muted" spacing="compact" aria-labelledby="standards-title">
        <h2 id="standards-title" className="sr-only">
          Standards CARE uses
        </h2>
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3 lg:grid-cols-6">
          {standards.map((st) => (
            <li key={st.name} className="bg-background p-5 sm:p-6">
              <p className="text-xl/7 font-bold tracking-tight text-foreground sm:text-2xl/8">
                {st.name}
              </p>
              <p className="mt-2 text-xs/5 text-pretty text-muted-foreground sm:text-sm/6">
                {st.description}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="fhir-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              titleId="fhir-title"
              eyebrow="Data model"
              title="A FHIR-aligned record, from the ground up."
              lead="CARE 3.0 re-architected the platform around FHIR resources. Every workflow in CARE writes to the same structured, standards-shaped record, so data captured at the bedside can be exchanged, analysed and reused without a translation project."
            />
            <TextPoints
              columns={2}
              className="mt-10"
              items={[
                {
                  title: 'One record',
                  text: 'Shared by every module and plugin.',
                },
                { title: 'Coded answers', text: 'Bound to value sets.' },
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

      <PhotoBand
        src="/field/gh-hub-desks.webp"
        position="object-[60%_40%]"
        titleId="deploy-title"
        eyebrow="Deploy once, configure anywhere"
        title="Your servers. Your data."
        lead="Governments run CARE in their own data centres and clouds. One build serves every state; forms, workspaces and plugins are settings, not code."
      >
        <ChipList className="mt-8" items={deployment} />
      </PhotoBand>

      <Section aria-labelledby="architecture-title">
        <SectionHeader
          titleId="architecture-title"
          eyebrow="Architecture"
          title="Modular workflows on one clinical record."
        />
        <TextPoints
          columns={4}
          className="mt-12"
          items={architecture.map((a) => ({
            title: a.title,
            text: a.description,
          }))}
        />
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          <div>
            <p className="text-sm/6 font-semibold text-foreground">Backend</p>
            <ChipList
              className="mt-3"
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
          <div>
            <p className="text-sm/6 font-semibold text-foreground">Frontend</p>
            <ChipList
              className="mt-3"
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

      <Section tone="muted" aria-labelledby="security-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-4"
            titleId="security-title"
            eyebrow="Secure by default"
            title="Security that ships with every deployment."
            actions={
              <ButtonLink href="/about/security-compliance" variant="outline">
                Security & compliance
              </ButtonLink>
            }
          />
          <TextPoints
            className="lg:col-span-8"
            items={security.map((x) => ({
              title: x.title,
              text: x.description,
            }))}
          />
        </div>
      </Section>

      <Section aria-labelledby="ready-title">
        <h2 id="ready-title" className="sr-only">
          Ready for AI, built in the open
        </h2>
        <div className="space-y-24 sm:space-y-32">
          <StoryRow
            eyebrow="AI-ready"
            title="AI works best on a coded, traceable record."
            media={{
              kind: 'image',
              src: '/field/ai-scribe-alt.webp',
              alt: 'Conditions captured by the CARE AI scribe, each with its SNOMED CT code',
            }}
            link={{ href: '/product/care-ai', label: 'Explore CARE AI' }}
          >
            The AI scribe writes conditions with their SNOMED CT codes. A person
            accepts each draft, and the audit trail keeps who changed what.
          </StoryRow>
          <StoryRow
            reverse
            eyebrow="Open source"
            title="MIT licensed. Built in the open."
            media={{
              kind: 'image',
              src: '/field/office-huddle.webp',
              alt: 'CARE engineers gathered around a laptop at the OHC office',
            }}
            link={{
              href: 'https://github.com/ohcnetwork/care_fe',
              label: 'CARE on GitHub',
              external: true,
            }}
          >
            A verified Digital Public Good, with 1,491 contributors over six
            years (contributors.ohc.network, 3 December 2026). Every change is
            reviewed in public.
          </StoryRow>
        </div>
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
