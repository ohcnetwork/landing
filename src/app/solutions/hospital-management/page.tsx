import {
  BadgeCheck,
  Bed,
  ClipboardList,
  CreditCard,
  FlaskConical,
  HeartPulse,
  LockKeyhole,
  PackageCheck,
  Route,
  Siren,
  Stethoscope,
  Users,
  Wallet,
} from 'lucide-react'
import type { Metadata } from 'next'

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
import { siteOpenGraph, siteTwitter } from '@/lib/share-metadata'
import {
  ChipList,
  FactGrid,
  FaqSection,
  freeFaq,
  JsonLd,
  ProblemGrid,
  RelatedSolutions,
  solutionJsonLd,
  WorkflowSteps,
} from '../_components/blocks'

export const metadata: Metadata = {
  title: 'CARE HMIS - Free Open Source Hospital Management System (HIS/EMR)',
  description:
    'CARE HMIS is a free, open-source, FHIR-aligned hospital management information system (HMIS) and EMR for one-screen admission, a live bed board, configurable encounter workspaces, diagnostics, pharmacy, billing and printouts. Live in Kerala, Karnataka, Jharkhand, Assam and Manipur.',
  keywords: [
    'CARE HMIS',
    'open source HIS',
    'open source HMIS',
    'hospital information system',
    'hospital management information system',
    'bed management software',
    'open source EMR',
    'FHIR hospital system',
    'hospital pharmacy and billing',
    'AI-ready hospital information system',
    'free hospital management software',
    'free HMIS',
    'open source hospital management system',
    'hospital management system for government hospitals',
    'free EMR for hospitals',
    'open source EHR',
    'HMIS for medical colleges',
    'district hospital software',
    'Digital Public Good HMIS',
  ],
  alternates: {
    canonical: '/solutions/hospital-management',
  },
  openGraph: {
    ...siteOpenGraph,
    title: 'CARE HMIS - Open Source Hospital Information System',
    description:
      'Admission to discharge in one record: bed board, encounter workspaces, diagnostics, pharmacy, billing and printouts on CARE 3.1.',
    url: '/solutions/hospital-management',
    images: [
      {
        url: '/screenshots/hmis-encounter-overview.jpeg',
        width: 1280,
        height: 714,
        alt: 'CARE HMIS encounter overview screen',
      },
    ],
  },
  twitter: {
    ...siteTwitter,
    title: 'CARE HMIS - Open Source Hospital Information System',
    description:
      'Open-source HIS/HMIS: one-screen admission, live bed board, workspaces, labs, pharmacy, billing and printouts.',
    images: ['/screenshots/hmis-encounter-overview.jpeg'],
  },
}

const problems = [
  {
    title: 'Discrete fragments',
    text: 'Registration, labs, medications, discharge and billing live as separate events instead of one care story.',
  },
  {
    title: 'Disconnected workflows',
    text: 'Orders, results, prescriptions, stock and dispensing move through silos with no single operational flow.',
  },
  {
    title: 'Digital paper',
    text: 'Forms were digitised without redesigning the work around them, so software becomes one more burden.',
  },
  {
    title: 'Lost revenue',
    text: 'Unbilled services, missed charges and manual invoicing leave money on the table every day.',
  },
]

const flows = [
  {
    icon: Route,
    title: 'Patient flow',
    text: 'Registration, appointments, OPD, emergency, admission, ICU, discharge and follow-up.',
  },
  {
    icon: ClipboardList,
    title: 'Information flow',
    text: 'Encounters, orders, results, forms, decisions and longitudinal clinical context.',
  },
  {
    icon: Wallet,
    title: 'Revenue flow',
    text: 'Charges, invoices, scheme coverage, payments and reconciliation as care is delivered.',
  },
]

const departments = [
  {
    icon: Users,
    title: 'Front desk',
    text: 'Registration, patient search (⌘K from anywhere), appointments, token queues and visit creation.',
  },
  {
    icon: Stethoscope,
    title: 'OPD and clinics',
    text: 'Schedule-driven encounters, consultations, prescriptions, investigations, referrals and summaries.',
  },
  {
    icon: Siren,
    title: 'Emergency',
    text: 'Emergency encounters, safety alerts, STAT orders, observation and handover.',
  },
  {
    icon: Bed,
    title: 'Inpatient wards',
    text: 'One-screen admission, bed board, ward-round workspaces, nursing updates, transfers and discharge.',
  },
  {
    icon: HeartPulse,
    title: 'ICU and critical care',
    text: 'TeleICU workspace with the live bedside camera, intake and output balance, and remote review.',
  },
  {
    icon: FlaskConical,
    title: 'Laboratory and imaging',
    text: 'Order from a test tree, batch specimen collection, several reports per order, LOINC and UCUM.',
  },
  {
    icon: PackageCheck,
    title: 'Pharmacy and stores',
    text: 'Dispensing with first-expiry-first-out batches, stock, supply deliveries and audit trails.',
  },
  {
    icon: CreditCard,
    title: 'Billing and accounts',
    text: 'Charge items, invoices, payments, scheme coverage and one-step pharmacy billing.',
  },
  {
    icon: LockKeyhole,
    title: 'Administration',
    text: 'Facilities, departments, roles, access control, admin two-factor sign-in and audit logs.',
  },
]

const encounterClasses = [
  'Outpatient',
  'Emergency',
  'Inpatient',
  'Observation',
  'Home health',
  'Virtual care',
]

const standards = [
  'FHIR R5-aligned resources',
  'SNOMED CT',
  'LOINC',
  'UCUM',
  'ICD-10',
  'Bring your own terminology',
]

const extensions = [
  'ABDM M1, M2, M3 and identity workflows',
  'TeleICU camera and bedside devices',
  'Care Scribe and Filly voice documentation',
  'Token displays for TVs and counters',
  'Labs, PACS and device integrations',
  'HCX claims, messaging and analytics',
]

const implementation = [
  {
    title: 'Master data',
    text: 'Facilities, departments, wards, beds, services, staff, roles, tariffs and drug catalogues.',
  },
  {
    title: 'Workflow mapping',
    text: 'OPD, emergency, IPD, pharmacy, lab, billing and discharge flows aligned to local practice.',
  },
  {
    title: 'Forms and workspaces',
    text: 'Department forms in Questionnaire Studio and encounter screens in Workspace Studio.',
  },
  {
    title: 'Integrations',
    text: 'ABDM, devices, lab systems, accounting tools, messaging, analytics and partner plugins.',
  },
  {
    title: 'Security model',
    text: 'Role-based access, audit trails, hosting choices, data ownership, backup and operational controls.',
  },
  {
    title: 'Adoption plan',
    text: 'Training, phased rollout, support desk, reporting cadence, feedback loops and release upgrades.',
  },
]

const faqs = [
  freeFaq('CARE HMIS', 'hospital management (HMIS and EMR) software'),
  {
    question: 'What is CARE HMIS?',
    answer:
      'CARE HMIS is an open-source Hospital Information System and Hospital Management Information System built on CARE Core. It connects clinical records, hospital operations, billing, reporting, integrations and AI-ready workflows on one standards-based platform.',
  },
  {
    question: 'Is CARE HMIS an EMR or a full HIS?',
    answer:
      'CARE HMIS includes EMR capabilities, but it is broader than an electronic medical record. It supports patient registration, OPD, emergency, inpatient care, labs, pharmacy, inventory, billing, reporting, access control, integrations and deployment workflows.',
  },
  {
    question: 'What did CARE 3.1 add for hospitals?',
    answer:
      'CARE 3.1 added one-screen admission, a live bed board, Workspace Studio for department-specific encounter screens, full-screen encounters, detected issues (drug and allergy safety alerts), referrals, batch specimen collection, several reports per order, rebuilt medications with first-expiry-first-out dispensing, one-step pharmacy billing and Typst PDF printouts.',
  },
  {
    question: 'Can CARE HMIS be self-hosted?',
    answer:
      'Yes. CARE is designed for self-hosted, cloud, hybrid and on-premise deployment models, so hospitals and governments can own their infrastructure and avoid software licence lock-in.',
  },
  {
    question: 'Which hospital departments can CARE HMIS support?',
    answer:
      'CARE HMIS can support front desk, OPD, emergency, inpatient wards, ICU and TeleICU workflows, laboratory, pharmacy, inventory, billing, administration, analytics and patient-facing workflows.',
  },
  {
    question: 'How does CARE HMIS support interoperability?',
    answer:
      'CARE HMIS is standards-first, with FHIR R5-aligned resources, open APIs, terminology support for SNOMED CT, LOINC, UCUM and ICD-10, and plugin-based integrations for national rails, devices, labs, claims, messaging and analytics.',
  },
  {
    question: 'How is AI used in CARE HMIS?',
    answer:
      'AI is assistive and human-in-the-loop. CARE HMIS can support voice fill, documentation drafts, document understanding, summaries and decision-support workflows on top of structured clinical data and audit-aware processes.',
  },
]

export default function HospitalManagement() {
  return (
    <main>
      <JsonLd
        data={solutionJsonLd({
          keywords: metadata.keywords,
          category: 'Hospital Management Information System',
          name: 'CARE HMIS',
          path: '/solutions/hospital-management',
          description:
            'CARE HMIS is an open-source Hospital Information System for connected clinical, operational, financial, reporting and AI-ready hospital workflows.',
          features: [
            'One-screen patient admission',
            'Live bed board with occupied, vacant and reserved beds',
            'Configurable encounter workspaces per department',
            'Laboratory with batch specimen collection and multiple reports per order',
            'Pharmacy with first-expiry-first-out dispensing and one-step billing',
            'Typst PDF printouts and print templates',
            'FHIR R5-aligned APIs and terminology support',
            'Plugin-based extensions for ABDM, TeleICU, scribing, devices, messaging and analytics',
          ],
        })}
      />

      <PageHero
        eyebrow="CARE HMIS"
        title="The open hospital OS for connected care"
        lead="CARE HMIS connects patient flow, information flow and revenue flow across outpatient, emergency, inpatient, labs, pharmacy, billing and reporting, on one open-source record."
        actions={
          <>
            <ButtonLink href="/contact" size="xl">
              Plan an HMIS deployment
            </ButtonLink>
            <ButtonLink href="/product/care-core" variant="outline" size="xl">
              Explore CARE Core
            </ButtonLink>
          </>
        }
        media={
          <DemoClip
            slug="admission"
            label="Admitting a patient in CARE: encounter, bed, care team and billing account on one screen"
            priority
          />
        }
      />

      <Section spacing="compact" aria-label="CARE HMIS at a glance">
        <StatBand
          stats={[
            { value: '5', label: 'States live on CARE HMIS 3.0' },
            { value: '100+', label: 'Hospitals supported' },
            { value: 'FHIR R5', label: 'Standards-first core' },
            { value: 'MIT', label: 'Open-source licence' },
          ]}
        />
      </Section>

      <Section tone="muted" aria-labelledby="problem-title">
        <SectionHeader
          eyebrow="The problem"
          title="Most hospital software digitises paper, not care"
          lead="Hospitals need more than a digital file. When every department runs its own system, the patient's story breaks at every handover."
          titleId="problem-title"
        />
        <ProblemGrid items={problems} className="mt-12" />
      </Section>

      <Section aria-labelledby="flows-title">
        <SectionHeader
          eyebrow="Hospital Information System"
          title="HIS depth with open-source ownership"
          lead="CARE HMIS combines EMR, hospital operations, revenue workflows, interoperability and AI-ready clinical data in one reusable open platform, organised around three flows."
          titleId="flows-title"
        />
        <FeatureGrid columns={3} className="mt-12">
          {flows.map((flow) => (
            <FeatureCard key={flow.title} icon={flow.icon} title={flow.title}>
              {flow.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
        <div className="mt-10">
          <p className="text-sm/6 font-semibold text-foreground">
            Every encounter class on the same record
          </p>
          <ChipList
            items={encounterClasses}
            label="Encounter classes"
            className="mt-3"
          />
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="how-title">
        <SectionHeader
          eyebrow="How CARE solves it"
          title="Admission to discharge, in CARE 3.1"
          lead="Each step below is a real screen in CARE 3.1, recorded on a demo facility."
          titleId="how-title"
        />
        <div className="mt-16 space-y-20 sm:space-y-28">
          <DemoFeature
            eyebrow="Admission"
            title="Admit a patient on one screen"
            clip="admission"
            clipLabel="One-screen admission in CARE"
            points={[
              'Encounter, bed, care team and billing account in one form',
              'Starts from the patient home, lands in the new inpatient encounter',
              'Find any patient first with ⌘K global search',
            ]}
          >
            What used to be several pages is one guided flow, so the front desk
            admits in minutes and the ward knows straight away.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Bed board"
            title="Every ward and every bed, live"
            clip="bed-board"
            clipLabel="The CARE bed board with occupied, vacant and reserved beds"
            points={[
              'Location tree beside a grid of beds',
              'Occupied, vacant and reserved at a glance',
              'Book a patient into a free bed in a couple of clicks',
            ]}
          >
            Ward staff and bed managers see occupancy without phoning round, and
            assign beds from the same screen.
          </DemoFeature>
          <DemoFeature
            eyebrow="Workspaces"
            title="An encounter screen for every department"
            clip="ws-wardround"
            clipLabel="A ward-round workspace with vitals trends, fluid balance and medicines due"
            points={[
              'Workspace Studio composes screens from clinical widgets',
              'Per role and per department, with no code',
              'Full-screen encounters built for the bedside',
            ]}
            link={{
              href: '/releases/care-matcha#workspaces',
              label: 'See all workspaces',
            }}
          >
            The ward round sees vitals trends, fluid balance, medicines due and
            forms to fill. OPD, emergency and ICU each get their own layout on
            the same record.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Diagnostics"
            title="Lab orders that keep up with the ward"
            clip="diagnostics"
            clipLabel="Batch specimen collection for several lab tests in CARE"
            points={[
              'Order a whole panel from a test tree',
              'Collect specimens for many requests in one batch',
              'Several diagnostic reports per order, printed together',
            ]}
            link={{
              href: '/solutions/diagnostics-pharmacy',
              label: 'Diagnostics and pharmacy',
            }}
          >
            Results return to the patient timeline with standard codes and
            units, so the clinician reviews them where they ordered them.
          </DemoFeature>
          <DemoFeature
            eyebrow="Pharmacy and billing"
            title="Prescribe, dispense and bill without re-entry"
            clip="medications"
            clipLabel="The rebuilt medications tabs in a CARE encounter"
            points={[
              'Prescriptions, administration and dispensing in clear tabs',
              'Earliest-expiring batch selected automatically on dispense',
              'Billing issues the invoice and opens payment in one step',
            ]}
          >
            Drug and allergy clashes surface as detected issues next to the
            prescription they concern, before anything is dispensed.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Printouts"
            title="Printouts that look the same on every printer"
            clip="printouts"
            clipLabel="Generating a PDF printout from a CARE print template"
            points={[
              'Invoices, receipts, slips, prescriptions and reports as real PDFs',
              'Print templates configured per facility',
              'Batch printing of reports and prescriptions',
            ]}
          >
            Typst-powered PDFs with embedded fonts replace browser print quirks,
            from the discharge desk to the billing counter.
          </DemoFeature>
        </div>
      </Section>

      <Section aria-labelledby="departments-title">
        <SectionHeader
          eyebrow="Department coverage"
          title="One system across the hospital"
          lead="Every department works on the same patient, encounter, order and billing record."
          titleId="departments-title"
        />
        <FeatureGrid columns={3} className="mt-12">
          {departments.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section tone="muted" aria-labelledby="standards-title">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader
              eyebrow="Standards"
              title="Interoperable by design"
              lead="Clinical data is stored as FHIR-aligned resources with standard terminologies, so it can move between systems and national rails."
              titleId="standards-title"
            />
            <ChipList items={standards} label="Standards" className="mt-8" />
          </div>
          <div>
            <h3 className="text-xl/8 font-semibold text-foreground sm:text-2xl/9">
              Extend with apps and plugins
            </h3>
            <p className="mt-3 text-base/7 text-muted-foreground">
              Install apps from the CARE App Store at runtime, without forking
              the core.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {extensions.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-border bg-card px-4 py-3 text-sm/6 text-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
            <ButtonLink
              href="/product/apps-integrations"
              variant="outline"
              className="mt-6"
            >
              Apps and integrations
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section tone="primary-dark" aria-labelledby="deployments-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Deployment proof"
              title="CARE HMIS is live across five states"
              lead="CARE HMIS 3.0 runs in Kerala, Karnataka, Jharkhand, Assam and Manipur, supporting 100+ hospitals through a reusable open-core model."
              titleId="deployments-title"
              actions={
                <ButtonLink href="/impact" variant="outline">
                  View impact
                </ButtonLink>
              }
            />
          </div>
          <FactGrid
            className="lg:col-span-7"
            icon={BadgeCheck}
            items={[
              { value: 'Kerala', label: 'Live deployment' },
              { value: 'Karnataka', label: 'Live deployment' },
              { value: 'Jharkhand', label: 'Live deployment' },
              { value: 'Assam', label: 'Live deployment' },
              { value: 'Manipur', label: 'Live deployment' },
              { value: '100+', label: 'Hospitals' },
            ]}
          />
        </div>
      </Section>

      <Section aria-labelledby="implementation-title">
        <SectionHeader
          eyebrow="Implementation"
          title="What a hospital rollout covers"
          lead="Implementation partners configure CARE to local practice, then train, support and upgrade with each release."
          titleId="implementation-title"
        />
        <WorkflowSteps steps={implementation} className="mt-12" />
      </Section>

      <FaqSection faqs={faqs} tone="muted" />

      <RelatedSolutions
        tone="default"
        slugs={['emergency-critical-care', 'teleicu', 'diagnostics-pharmacy']}
      />

      <CtaBand
        title="Intelligent hospitals need connected workflows first"
        lead="CARE HMIS gives hospitals one operating layer for clinical work, operations, revenue, analytics and carefully governed AI."
        primary={{ href: '/contact', label: 'Plan an HMIS deployment' }}
        secondary={{
          href: '/releases/care-matcha',
          label: 'See what is new in 3.1',
        }}
      />
    </main>
  )
}
