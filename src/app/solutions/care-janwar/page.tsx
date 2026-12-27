import {
  Activity,
  BrainCircuit,
  Building2,
  ChartNoAxesCombined,
  ClipboardList,
  CreditCard,
  FlaskConical,
  MapPinned,
  PackageCheck,
  PawPrint,
  Stethoscope,
  Syringe,
  Tractor,
  Truck,
  Warehouse,
} from 'lucide-react'
import type { Metadata } from 'next'

import {
  ButtonLink,
  CtaBand,
  DemoFeature,
  FeatureCard,
  FeatureGrid,
  PageHero,
  Section,
  SectionHeader,
} from '@/components/site'
import {
  siteOpenGraph,
  siteShareImage,
  siteTwitter,
} from '@/lib/share-metadata'
import {
  CheckList,
  ChipList,
  FaqSection,
  freeFaq,
  JsonLd,
  RelatedSolutions,
  solutionJsonLd,
  WorkflowSteps,
} from '../_components/blocks'

export const metadata: Metadata = {
  title: 'CARE Janwar - Free Open Source Veterinary and Animal Health EMR',
  description:
    'CARE Janwar is free, open-source veterinary EMR software, a CARE Core blueprint for veterinary clinics, public animal-health programs, field visits, vaccination, diagnostics, pharmacy, inventory, billing, dashboards and AI-ready animal health records.',
  keywords: [
    'CARE Janwar',
    'open source veterinary EMR',
    'animal health software',
    'veterinary clinic software',
    'public animal health platform',
    'livestock health software',
    'veterinary hospital management system',
    'animal vaccination software',
    'One Health digital platform',
    'open source animal health EMR',
    'free veterinary software',
    'free veterinary EMR',
    'veterinary practice management software',
  ],
  alternates: {
    canonical: '/solutions/care-janwar',
  },
  openGraph: {
    ...siteOpenGraph,
    title: 'CARE Janwar - Open Source Animal Health Infrastructure',
    description:
      'A CARE blueprint for veterinary clinics, public animal-health programs, field visits, vaccination, diagnostics, pharmacy and dashboards.',
    url: '/solutions/care-janwar',
    images: [siteShareImage],
  },
  twitter: {
    ...siteTwitter,
    title: 'CARE Janwar - Open Source Animal Health Infrastructure',
    description:
      'Veterinary and public animal-health workflows built on CARE Core.',
    images: [siteShareImage.url],
  },
}

const heroPills = [
  'Veterinary EMR',
  'Field visits',
  'Vaccination',
  'Diagnostics',
  'Pharmacy',
  'Programme dashboards',
]

const subjectModel = [
  'Animal record',
  'Owner or keeper',
  'Species',
  'Breed',
  'Age and sex',
  'Facility',
  'Encounter',
  'Vaccination',
  'Medication',
  'Lab result',
  'Field visit',
  'Follow-up',
]

const useCases = [
  {
    icon: Building2,
    title: 'Veterinary clinics',
    text: 'Registration, consultations, prescriptions, vaccination, billing, follow-up and pharmacy workflows.',
  },
  {
    icon: Warehouse,
    title: 'Public animal hospitals',
    text: 'Facility operations, OPD load, pharmacy, diagnostics, reports, user roles and programme oversight.',
  },
  {
    icon: Truck,
    title: 'Mobile and field teams',
    text: 'Field visits, location context, offline-friendly direction, vaccination camps and follow-up lists.',
  },
  {
    icon: Tractor,
    title: 'Animal-health programmes',
    text: 'Vaccination campaigns, disease surveillance direction, welfare workflows, labs and district dashboards.',
  },
]

const workflowSteps = [
  {
    title: 'Register',
    text: 'Create animal, owner or keeper, facility and location context.',
  },
  {
    title: 'Triage',
    text: 'Capture reason for visit, species-specific observations and risk flags.',
  },
  {
    title: 'Examine',
    text: 'Record clinical notes, vitals, findings, diagnosis and care advice.',
  },
  {
    title: 'Order',
    text: 'Request lab tests, imaging direction, procedures, medications or referrals.',
  },
  {
    title: 'Vaccinate',
    text: 'Track vaccination schedules, doses, batch details and reminders.',
  },
  {
    title: 'Dispense',
    text: 'Connect prescriptions to pharmacy, inventory and audit trails.',
  },
  {
    title: 'Follow up',
    text: 'Schedule review, field visit, referral or programme-level action.',
  },
  {
    title: 'Report',
    text: 'See clinical activity, stock, vaccination coverage and programme signals.',
  },
]

const capabilities = [
  {
    icon: PawPrint,
    title: 'Animal and owner records',
    text: 'Longitudinal animal records linked to owners, keepers, facilities, locations, identifiers and visit history.',
  },
  {
    icon: Stethoscope,
    title: 'Veterinary encounters',
    text: 'Outpatient, inpatient, observation, field-visit and follow-up workflows with configurable clinical forms.',
  },
  {
    icon: Syringe,
    title: 'Vaccination workflows',
    text: 'Vaccination schedules, dose records, batch details, reminders, campaign reporting and coverage dashboards.',
  },
  {
    icon: FlaskConical,
    title: 'Diagnostics and lab',
    text: 'Lab orders, sample tracking direction, diagnostic reports, results review and structured observations.',
  },
  {
    icon: PackageCheck,
    title: 'Pharmacy and inventory',
    text: 'Medication requests, dispensing, substitutions, stock alerts, procurement, expiry review and movement logs.',
  },
  {
    icon: CreditCard,
    title: 'Billing and accounts',
    text: 'Service charges, invoices, receipts, payment capture, scheme direction and daily financial reports.',
  },
  {
    icon: MapPinned,
    title: 'Field and mobile care',
    text: 'Mobile-first workflows for farm visits, field clinics, outbreak follow-up, community camps and remote areas.',
  },
  {
    icon: ChartNoAxesCombined,
    title: 'Programme dashboards',
    text: 'Track visits, disease categories, vaccination, stock, lab activity, geographic coverage and operational load.',
  },
]

const careCoreBenefits = [
  'Adapted from CARE Core primitives',
  'Open-source and MIT-licensed',
  'Configurable forms and terminology',
  'Self-hostable for public-sector ownership',
  'Role-based access and audit trails',
  'Extensible with pharmacy, lab, billing, dashboards and AI plugins',
]

const implementationSteps = [
  {
    title: 'Model the care setting',
    text: 'Define clinic, hospital, field, programme, vaccination, lab, pharmacy and reporting workflows.',
  },
  {
    title: 'Configure records and forms',
    text: 'Set animal attributes, species and breed fields, encounter templates, vaccination forms and follow-up logic.',
  },
  {
    title: 'Launch the core loop',
    text: 'Start with registration, encounter, prescription, vaccination, billing, reports and stock movement.',
  },
  {
    title: 'Scale by programme',
    text: 'Extend into field visits, campaign dashboards, diagnostics, procurement, surveillance direction and AI support.',
  },
]

const aiCapabilities = [
  {
    icon: ClipboardList,
    title: 'Field-note drafts',
    text: 'Convert field observations and spoken notes into structured draft records for review.',
  },
  {
    icon: BrainCircuit,
    title: 'Record summaries',
    text: 'Summarise animal history, vaccinations, treatments, pending follow-ups and recent diagnostics.',
  },
  {
    icon: Activity,
    title: 'Programme signals',
    text: 'Help programme teams scan patterns, missing fields, overdue follow-ups, stock gaps and unusual activity.',
  },
]

const outcomeGroups = [
  {
    title: 'Care continuity',
    text: 'Repeat visits, follow-up completion, vaccination reminders.',
  },
  {
    title: 'Programme coverage',
    text: 'Field visits, campaign coverage, geography, facility activity.',
  },
  {
    title: 'Operations',
    text: 'Stock levels, expiry, billing, lab turnaround, staff workload.',
  },
  {
    title: 'Data quality',
    text: 'Complete records, coded fields, duplicate reduction, dashboard usage.',
  },
]

const faqs = [
  freeFaq('CARE Janwar', 'veterinary and animal health software'),
  {
    question: 'What is CARE Janwar?',
    answer:
      'CARE Janwar is a CARE Core blueprint for veterinary and public animal-health workflows. It adapts CARE concepts such as records, encounters, forms, orders, pharmacy, inventory, billing, reports, access control and dashboards for animal health settings.',
  },
  {
    question: 'Is CARE Janwar a separate platform?',
    answer:
      'It is best treated as a solution built on CARE Core, not a disconnected product. The deployment can use veterinary-specific records, forms, terminology, reports and workflows while continuing to strengthen the shared CARE architecture.',
  },
  {
    question: 'Can it support public animal-health programs?',
    answer:
      'Yes. The blueprint can support vaccination campaigns, field visits, public animal hospitals, lab workflows, pharmacy and inventory, district dashboards and programme reporting when localised for a specific programme.',
  },
  {
    question: 'Does this replace veterinary judgment?',
    answer:
      'No. CARE Janwar records and coordinates workflows. AI, where used, should remain assistive, reviewed, role-governed and audit-aware.',
  },
]

export default function CareJanwar() {
  return (
    <main>
      <JsonLd
        data={solutionJsonLd({
          keywords: metadata.keywords,
          category: 'Veterinary EMR',
          name: 'CARE Janwar',
          path: '/solutions/care-janwar',
          description:
            'CARE Janwar is an open-source animal health and veterinary EMR blueprint for clinics, field visits, vaccination, diagnostics, pharmacy, billing, inventory and dashboards.',
          features: [
            'Animal and owner records',
            'Veterinary encounters and field visits',
            'Vaccination schedules and campaign workflows',
            'Diagnostics, pharmacy, inventory and billing',
            'Programme dashboards and reporting',
            'AI-ready structured animal-health records',
          ],
        })}
      />

      <PageHero
        eyebrow="CARE Janwar"
        title="Open infrastructure for animal health care"
        lead="CARE Janwar adapts CARE Core for veterinary clinics, public animal-health programmes, field visits, vaccination, diagnostics, pharmacy, billing, inventory and programme dashboards."
        actions={
          <>
            <ButtonLink href="/contact" size="xl">
              Discuss animal-health workflows
            </ButtonLink>
            <ButtonLink href="/product/care-core" variant="outline" size="xl">
              Explore CARE Core
            </ButtonLink>
          </>
        }
      >
        <ChipList
          items={heroPills}
          label="CARE Janwar capabilities"
          className="justify-center"
        />
      </PageHero>

      <Section tone="muted" aria-labelledby="why-title">
        <SectionHeader
          eyebrow="Why CARE Janwar"
          title="Animal health needs records, workflows, stock and programme visibility"
          lead="Veterinary care is more than a visit note. It involves owners, keepers, locations, species, vaccination schedules, medicines, lab results, field teams, public programmes and operational reporting. CARE Janwar packages those workflows on the same open foundation."
          titleId="why-title"
        />
        <FeatureGrid columns={4} className="mt-12">
          {useCases.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section aria-labelledby="record-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="The veterinary record"
              title="One record for the animal, the keeper and the programme"
              lead="Records, encounters, vaccination, pharmacy, labs, billing, field visits and dashboards stay connected."
              titleId="record-title"
            />
          </div>
          <div className="lg:col-span-7">
            <ChipList items={subjectModel} label="Record model" />
          </div>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="blocks-title">
        <SectionHeader
          eyebrow="CARE 3.1 building blocks"
          title="Platform features Janwar can reuse"
          lead="These clips show CARE 3.1 on a human-health demo facility. A Janwar deployment configures the same building blocks with veterinary forms, species fields and vaccine schedules."
          titleId="blocks-title"
        />
        <div className="mt-16 space-y-20 sm:space-y-28">
          <DemoFeature
            eyebrow="Vaccination"
            title="Policies become schedules"
            clip="immunizations"
            clipLabel="Applying an immunization policy and recording doses in CARE"
            points={[
              'Define schedules as policies with doses and day offsets',
              'Due and overdue doses tracked per record',
              'Record doses given, historical or not given with a reason',
            ]}
          >
            The same immunization engine that schedules childhood vaccines can
            hold a livestock vaccination calendar.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Forms"
            title="Species-specific forms without code"
            clip="questionnaire-studio"
            clipLabel="Designing a form visually in CARE Questionnaire Studio"
            points={[
              'Drag questions, set conditions, preview live',
              'Forms for facilities, locations and devices too',
              'Rules on submit tag records and set priority',
            ]}
          >
            Programme teams build triage, examination and field-visit forms in
            Questionnaire Studio and version them over time.
          </DemoFeature>
        </div>
      </Section>

      <Section tone="primary-dark" aria-labelledby="workflow-title">
        <SectionHeader
          eyebrow="Animal-health workflow"
          title="From registration to field follow-up"
          lead="CARE Janwar connects clinic visits, vaccination, diagnostics, pharmacy, field teams and dashboards through one longitudinal record."
          titleId="workflow-title"
        />
        <WorkflowSteps steps={workflowSteps} className="mt-12" />
      </Section>

      <Section aria-labelledby="capabilities-title">
        <SectionHeader
          eyebrow="Capabilities"
          title="The building blocks for veterinary and public animal-health programmes"
          lead="CARE Janwar adapts the CARE operating model for clinical records, field workflows, vaccination, diagnostics, pharmacy, inventory, billing and dashboards."
          titleId="capabilities-title"
        />
        <FeatureGrid columns={4} className="mt-12">
          {capabilities.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section tone="muted" aria-labelledby="core-title">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeader
            eyebrow="Built on CARE Core"
            title="A specialised workflow should not need a separate foundation"
            lead="CARE Janwar is a solution blueprint on the same open core: records, encounters, forms, users, roles, orders, tasks, reports, APIs, audit trails and plugin-based extensions."
            titleId="core-title"
          />
          <CheckList
            items={careCoreBenefits}
            columns={1}
            className="self-center"
          />
        </div>
      </Section>

      <Section aria-labelledby="implementation-title">
        <SectionHeader
          eyebrow="Implementation model"
          title="Start with the care record. Expand into the public-health layer."
          lead="Animal-health deployments can begin with clinic workflows and extend into field teams, vaccination campaigns, labs, inventory and programme dashboards."
          titleId="implementation-title"
        />
        <WorkflowSteps steps={implementationSteps} className="mt-12" />
      </Section>

      <Section tone="muted" aria-labelledby="ai-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="AI-ready animal health"
              title="AI should assist field and clinical teams, with review"
              lead="Structured animal-health data makes assistive workflows possible: field-note drafting, summaries, missing-field prompts, stock review and programme monitoring."
              titleId="ai-title"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1">
            {aiCapabilities.map((item) => (
              <FeatureCard key={item.title} icon={item.icon} title={item.title}>
                {item.text}
              </FeatureCard>
            ))}
          </div>
        </div>
      </Section>

      <Section aria-labelledby="outcomes-title">
        <SectionHeader
          eyebrow="Outcomes to measure"
          title="Measure care continuity and public-health visibility"
          titleId="outcomes-title"
        />
        <FeatureGrid columns={4} className="mt-12">
          {outcomeGroups.map((item) => (
            <FeatureCard key={item.title} title={item.title}>
              {item.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <FaqSection faqs={faqs} tone="muted" />

      <RelatedSolutions
        tone="default"
        slugs={['care-clinics', 'diagnostics-pharmacy', 'mother-child-health']}
      />

      <CtaBand
        title="Build animal-health workflows on the same open foundation"
        lead="CARE Janwar gives implementation partners and public programmes a starting point for veterinary records, field workflows, vaccination, diagnostics, pharmacy, inventory, billing and programme visibility."
        primary={{ href: '/contact', label: 'Start a workflow conversation' }}
        secondary={{ href: '/product/care-core', label: 'Explore CARE Core' }}
      />
    </main>
  )
}
