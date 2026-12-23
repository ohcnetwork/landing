import {
  ArrowUpRight,
  BedDouble,
  Boxes,
  CalendarClock,
  ClipboardList,
  CreditCard,
  Database,
  FileBarChart,
  FlaskConical,
  LayoutDashboard,
  Pill,
  Plug,
  Printer,
  Settings2,
} from 'lucide-react'
import type { Metadata } from 'next'

import {
  ButtonLink,
  careStat,
  CtaBand,
  DemoClip,
  DemoFeature,
  FeatureCard,
  FeatureGrid,
  LiveStatsDate,
  PageHero,
  Section,
  SectionHeader,
  StatBand,
} from '@/components/site'
import { Muted } from '@/components/ui/typography'
import { siteOpenGraph, siteTwitter } from '@/lib/share-metadata'
import { headline } from '@/lib/stats'
import { ChipList, DemoTile, DemoTileGrid, JsonLd } from '../_components'

const title = 'CARE Core - The Open Clinical and Operational Platform'
const description =
  'CARE Core is the open, MIT-licensed, FHIR-aligned platform behind CARE: admission and bed board, encounters, Questionnaire Studio, Workspace Studio, diagnostics, medications and pharmacy, scheduling, billing, printing and accessibility, in one self-hostable system.'
const experience = 'https://experience.ohc.network/'

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'CARE Core',
    'open source EMR',
    'open source HMIS',
    'open source HIS',
    'hospital management system',
    'bed board',
    'patient admission',
    'Questionnaire Studio',
    'Workspace Studio',
    'FHIR healthcare platform',
    'Digital Public Good healthcare',
    'MIT licensed healthcare software',
    'self-hostable healthcare infrastructure',
    'CARE 3.1',
  ],
  alternates: {
    canonical: '/product/care-core',
  },
  openGraph: {
    ...siteOpenGraph,
    title,
    description:
      'Encounters, admission and beds, forms that act, workspaces per department, diagnostics, pharmacy, scheduling, billing and printing on one open, standards-aligned core.',
    url: '/product/care-core',
    images: [
      {
        url: '/releases/care-matcha/admission.jpg',
        width: 1280,
        height: 720,
        alt: 'Admitting a patient on one screen in CARE',
      },
    ],
  },
  twitter: {
    ...siteTwitter,
    title,
    description:
      'The open clinical and operational platform for hospitals, clinics and public health programs.',
    images: ['/releases/care-matcha/admission.jpg'],
  },
}

const modules = [
  {
    title: 'Encounters & beds',
    text: 'One-screen admission, a live bed board, full-screen encounters, referrals and ⌘K search.',
    icon: BedDouble,
    href: '#clinical',
  },
  {
    title: 'Forms',
    text: 'Questionnaire Studio, rules that run on submit, drafts, amendments and templates.',
    icon: ClipboardList,
    href: '#forms',
  },
  {
    title: 'Workspaces',
    text: 'Compose each department’s encounter screen from clinical widgets, without code.',
    icon: LayoutDashboard,
    href: '#workspaces',
  },
  {
    title: 'Diagnostics',
    text: 'Order from a test tree, collect specimens in a batch, attach many reports per order.',
    icon: FlaskConical,
    href: '#operations',
  },
  {
    title: 'Medications & pharmacy',
    text: 'Prescribe, administer and dispense with FEFO batch selection and one-step billing.',
    icon: Pill,
    href: '#operations',
  },
  {
    title: 'Scheduling',
    text: 'Schedules, slots, tokens and appointments that open the right encounter and form.',
    icon: CalendarClock,
    href: '#operations',
  },
  {
    title: 'Billing & accounts',
    text: 'Accounts, charge items, invoices and payments tied to the care that was given.',
    icon: CreditCard,
    href: '#operations',
  },
  {
    title: 'Printing & reports',
    text: 'Typst-powered PDFs from your own print templates, and reports for any patient or account.',
    icon: Printer,
    href: '#operations',
  },
]

const architecture = [
  {
    title: 'A stable shared core',
    text: 'Patients, facilities, users, encounters, observations, orders, forms, tasks, roles and audit trails live in one reusable foundation.',
    icon: Database,
  },
  {
    title: 'Configured, not forked',
    text: 'Questionnaires, value sets, workspaces, print templates and runtime settings shape each deployment without a new codebase.',
    icon: Settings2,
  },
  {
    title: 'Extended by plugins',
    text: 'Apps add question types, widgets, AI, video, analytics and national integrations, installed at runtime from the App Store.',
    icon: Plug,
  },
]

const primitives = [
  'Patients & identifiers',
  'Facilities & departments',
  'Users, roles & permissions',
  'Encounters',
  'Observations & vitals',
  'Conditions & procedures',
  'Questionnaires & value sets',
  'Service requests & specimens',
  'Diagnostic reports',
  'Medication requests & dispense',
  'Schedules, slots & tokens',
  'Accounts, invoices & payments',
  'Locations & beds',
  'Inventory & supply',
  'Tags, tasks & referrals',
  'Audit trails',
]

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'CARE Core',
  applicationCategory: 'HealthApplication',
  operatingSystem: 'Web',
  url: 'https://ohc.network/product/care-core',
  description,
  license: 'https://opensource.org/license/mit/',
  softwareVersion: '3.1',
  publisher: {
    '@type': 'Organization',
    name: 'Open Healthcare Network Foundation',
    url: 'https://ohc.network',
  },
  featureList: [
    'One-screen patient admission and live bed board',
    'Full-screen encounters, referrals, immunizations and detected issues',
    'Questionnaire Studio, Questionnaire Actions, drafts, amend and form templates',
    'Workspace Studio for role- and department-specific encounter screens',
    'Diagnostics with batch specimen collection and multiple reports per order',
    'Medications, administration and FEFO dispensing',
    'Schedule-driven encounters, billing, Typst printouts and print templates',
    'Appearance and accessibility settings for every user',
  ],
}

export default function CareCore() {
  return (
    <main>
      <JsonLd data={structuredData} />

      <PageHero
        eyebrow="CARE Core · now 3.1"
        title="The open platform for clinical care and hospital operations."
        lead="Admission to discharge, the lab to the pharmacy, the appointment to the invoice. CARE Core runs it on one record, with forms and screens your teams shape themselves."
        actions={
          <>
            <ButtonLink href="/releases/care-matcha" size="xl">
              See what’s new in CARE 3.1
            </ButtonLink>
            <ButtonLink href={experience} external variant="outline" size="xl">
              Try CARE 3.1
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="xl">
              Talk to us
            </ButtonLink>
          </>
        }
        media={
          <DemoClip
            slug="admission"
            label="Admitting a patient in CARE: choosing a bed, care team and billing account on one screen"
            priority
          />
        }
      >
        <ChipList
          align="center"
          items={[
            'Verified Digital Public Good',
            'MIT licensed',
            'FHIR-aligned',
            'Self-hostable',
            'API-first',
          ]}
        />
      </PageHero>

      <Section aria-labelledby="modules-title">
        <SectionHeader
          titleId="modules-title"
          eyebrow="What’s in CARE Core"
          title="Front desk to discharge, in one system."
          lead="Every module works on the same patient record, the same permissions and the same audit trail. Pick one to jump to it."
        />
        <FeatureGrid columns={4} className="mt-12">
          {modules.map((module) => (
            <FeatureCard
              key={module.title}
              icon={module.icon}
              title={module.title}
              href={module.href}
              linkLabel="See it"
            >
              {module.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section id="clinical" tone="muted" aria-labelledby="clinical-title">
        <SectionHeader
          titleId="clinical-title"
          eyebrow="Clinical care"
          title="From the front desk to the bedside."
          lead="Find any patient, admit them on one screen, and keep every bed, referral, vaccine and safety alert in view."
        />
        <div className="mt-16 space-y-20 sm:space-y-28">
          <DemoFeature
            eyebrow="Admission"
            title="Admit, assign a bed and open an account. One form."
            clip="bed-board"
            clipLabel="The CARE bed board showing occupied, vacant and reserved beds in a ward"
            points={[
              'Encounter, bed, care team and billing account chosen together',
              'A bed board with every ward and every bed, live',
              'Occupied, vacant and reserved beds at a glance; book a free bed in two clicks',
            ]}
          >
            Admission used to take several pages. In CARE it starts from the
            patient’s home and ends in the new inpatient encounter, with the bed
            already on the board.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Medication safety"
            title="Safety alerts next to the orders they concern."
            clip="detected-issues"
            clipLabel="A detected drug interaction shown as an alert on a prescription in CARE"
            points={[
              'Drug, food, allergy, interaction and reaction issues with severity',
              'Linked issues show on the affected medications and referrals',
              'Mitigations and resolution recorded on the encounter',
            ]}
          >
            Detected issues put clinical risks where decisions are made, so a
            drug interaction or allergy clash cannot hide in a different tab.
          </DemoFeature>
        </div>
        <DemoTileGrid columns={2} className="mt-20 sm:mt-28">
          <DemoTile
            slug="cmdk-search"
            label="Opening global patient search with Command K in CARE"
            title="Global search, ⌘K"
          >
            Jump to any patient from any screen, by name, phone or identifier.
          </DemoTile>
          <DemoTile
            slug="full-screen-encounter"
            label="A full-screen encounter in CARE without the app sidebar"
            title="Full-screen encounters"
          >
            The whole encounter and nothing else. Built for the bedside.
          </DemoTile>
          <DemoTile
            slug="referrals"
            label="Creating a referral to another facility in CARE"
            title="Referrals"
          >
            Hand care between facilities and teams, with shared records and the
            conversation attached.
          </DemoTile>
          <DemoTile
            slug="immunizations"
            label="A patient immunization schedule with due and overdue doses in CARE"
            title="Immunizations"
          >
            Policies become schedules. Due and overdue doses tracked for every
            patient.
          </DemoTile>
        </DemoTileGrid>
      </Section>

      <Section id="forms" aria-labelledby="forms-title">
        <SectionHeader
          titleId="forms-title"
          eyebrow="Forms"
          title="Forms that act."
          lead="Build clinical forms visually, fill them faster, and let them do the follow-up."
        />
        <div className="mt-16 space-y-20 sm:space-y-28">
          <DemoFeature
            eyebrow="Questionnaire Studio"
            title="Design clinical forms with a live preview."
            clip="questionnaire-studio"
            clipLabel="Building a clinical form in Questionnaire Studio with a live preview"
            points={[
              'Question types, conditions and layout in a visual builder',
              'Versioned forms, owned by an instance, facility or department',
              'Value sets scoped to a facility, with preferences',
            ]}
          >
            Program teams and hospitals shape their own forms, and every answer
            is still structured data on the patient record.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Questionnaire Actions"
            title="Submit a form and it does the follow-up."
            clip="questionnaire-actions"
            clipLabel="A form submission in CARE raising encounter priority and tagging the patient"
            points={[
              'SpO2 below 92%: set priority to Urgent and ask to escalate',
              'HbA1c 6.5% or higher: tag the patient “Diabetes”',
              'Fall-risk score 45 or more: tag the encounter and show a reminder',
            ]}
          >
            Rules run on submit: show a message, set encounter priority, or tag
            the patient or encounter. The form remembers the protocol so the
            care team doesn’t have to.
          </DemoFeature>
        </div>
        <DemoTileGrid className="mt-20 sm:mt-28">
          <DemoTile
            slug="drafts"
            label="A partly filled form restored from a saved draft in CARE"
            title="Drafts"
          >
            Pulled away mid-form? Your answers wait as a draft.
          </DemoTile>
          <DemoTile
            slug="amend"
            label="Amending a submitted form response in CARE"
            title="Amend"
          >
            Correct a submitted form. The original stays on record, marked as
            replaced.
          </DemoTile>
          <DemoTile
            slug="form-templates"
            label="Inserting a saved text template into a form field in CARE"
            title="Form templates"
          >
            Save the text you write every day once, insert it in a keystroke.
          </DemoTile>
          <DemoTile
            slug="form-filling"
            label="Starting a form from the last response in CARE"
            title="Copy the last response"
          >
            Start from the last answers and change only what’s new.
          </DemoTile>
          <DemoTile
            slug="forms-for-anything"
            label="Filling a form for a ward location in CARE"
            title="Forms for everything"
          >
            Fill forms for a facility, a ward or a device, not only a patient.
          </DemoTile>
          <DemoTile
            slug="procedures"
            label="Recording a structured procedure inside a CARE form"
            title="Procedures"
          >
            Structured procedure records, captured inside any form.
          </DemoTile>
        </DemoTileGrid>
      </Section>

      <Section id="workspaces" tone="muted" aria-labelledby="workspaces-title">
        <SectionHeader
          titleId="workspaces-title"
          eyebrow="Workspace Studio"
          title="One encounter, shaped for every bedside."
          lead="Admins compose the encounter screen from clinical widgets, per role and per department. Different layouts, the same patient record."
        />
        <div className="mt-16 space-y-20 sm:space-y-28">
          <DemoFeature
            title="Compose the encounter screen from widgets."
            clip="workspace-studio"
            clipLabel="Adding a vitals widget to an encounter workspace in Workspace Studio"
            points={[
              'Vitals with history charts, summaries, orders, forms and plugin widgets',
              'Live preview, per-section settings and status-based visibility',
              'Clinicians pick a workspace per encounter class',
            ]}
          >
            Every department gets a clinical screen built around how it actually
            works, without writing code.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="TeleICU"
            title="A remote ICU review on one screen."
            clip="ws-teleicu"
            clipLabel="A TeleICU workspace with a live bedside camera and monitor in CARE"
          >
            A live bedside camera with the monitor one click away, and vitals
            and alerts down both sides.
          </DemoFeature>
        </div>
        <DemoTileGrid columns={2} className="mt-20 sm:mt-28">
          <DemoTile
            slug="ws-wardround"
            label="A ward round workspace in CARE"
            title="Ward round"
          >
            Vitals trends, fluid balance, medicines due and forms to fill.
          </DemoTile>
          <DemoTile
            slug="ws-opd"
            label="An outpatient consultation workspace in CARE"
            title="OPD consultation"
          >
            Summary, symptoms, diagnoses and prescriptions where the doctor
            looks first.
          </DemoTile>
          <DemoTile
            slug="ws-emergency"
            label="An emergency department workspace in CARE"
            title="Emergency"
          >
            Allergies and safety alerts first, then vitals, STAT orders and the
            working diagnosis.
          </DemoTile>
          <DemoTile
            slug="ws-specialty"
            label="A mother and child clinic workspace with growth charts in CARE"
            title="Mother & child clinic"
          >
            Birth details, growth charts, milestones, feeding and every vaccine
            dose.
          </DemoTile>
        </DemoTileGrid>
      </Section>

      <Section id="operations" aria-labelledby="operations-title">
        <SectionHeader
          titleId="operations-title"
          eyebrow="Operations"
          title="Labs, pharmacy, scheduling, billing and printing."
          lead="Tightened end to end, from the appointment to the printout."
        />
        <div className="mt-16 space-y-20 sm:space-y-28">
          <DemoFeature
            eyebrow="Diagnostics"
            title="Collect specimens for many tests in one batch."
            clip="diagnostics"
            clipLabel="Scanning and collecting specimens for several lab tests in one batch in CARE"
            points={[
              'Order many tests from a category tree',
              'Scan, label and collect specimens together',
              'Many diagnostic reports per service request, printed at once',
            ]}
          >
            A redesigned service request page guides the lab from order to
            specimen to report, with results back on the patient’s timeline.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Medications & pharmacy"
            title="Prescribe, administer and dispense in clear tabs."
            clip="medications"
            clipLabel="The rebuilt medication tabs on a CARE encounter"
            points={[
              'Rebuilt prescription and administration tabs',
              'First-expiry-first-out batches picked automatically on dispense',
              'Bill and collect payment for medicines in one step',
            ]}
          >
            Prescriptions flow into administration, dispensing, stock and the
            invoice, so the pharmacy and the ward see the same order.
          </DemoFeature>
        </div>
        <DemoTileGrid columns={2} className="mt-20 sm:mt-28">
          <DemoTile
            slug="schedule-encounter"
            label="An appointment opening a pre-filled encounter in CARE"
            title="Schedule-driven encounters"
          >
            The appointment fills in the encounter type, department, care team
            and the form to open.
          </DemoTile>
          <DemoTile
            slug="printouts"
            label="Printing a PDF invoice from a print template in CARE"
            title="Printouts"
          >
            Crisp Typst PDFs for invoices, prescriptions, slips and reports,
            from your own templates.
          </DemoTile>
        </DemoTileGrid>
        <FeatureGrid columns={3} className="mt-16">
          <FeatureCard icon={CreditCard} title="Billing & accounts">
            Move charges and payments between accounts, filter accounts by
            encounter class, and issue invoices validated before they go out.
          </FeatureCard>
          <FeatureCard icon={Boxes} title="Inventory & supply">
            Stock follows each location’s usage, deliveries are easier to
            record, and products are searchable by alternate names.
          </FeatureCard>
          <FeatureCard icon={FileBarChart} title="Reports">
            Generate template-based reports for a patient, an encounter or a
            billing account, and view them on their own pages.
          </FeatureCard>
        </FeatureGrid>
      </Section>

      <Section tone="muted" aria-labelledby="experience-title">
        <SectionHeader
          titleId="experience-title"
          eyebrow="Experience & accessibility"
          title="A friendlier front door, for everyone."
          lead="A new sign-in, a facility overview that works for you, and appearance settings each user chooses for themselves."
        />
        <DemoTileGrid className="mt-12">
          <DemoTile
            slug="sign-in"
            label="The new CARE sign-in and landing page"
            title="A new front door"
          >
            A new sign-in, landing page and dashboard.
          </DemoTile>
          <DemoTile
            slug="facility-overview"
            label="The redesigned facility overview in CARE"
            title="Facility overview"
          >
            Your facility at a glance, with the links your team uses every day.
          </DemoTile>
          <DemoTile
            slug="appearance"
            label="Switching to a colour-blind-friendly palette and larger text in CARE"
            title="Appearance & accessibility"
          >
            Colour-blind palettes, higher contrast, larger text and reduced
            motion, saved to each user’s account.
          </DemoTile>
        </DemoTileGrid>
      </Section>

      <Section tone="primary-dark" aria-labelledby="proof-title">
        <SectionHeader
          titleId="proof-title"
          eyebrow="In use today"
          title="Running across entire regions, every day."
          lead={`Governments and hospitals run CARE for palliative care, hospital management and TeleICU: ${headline.deployments} live deployments covering ${headline.people} people.`}
        />
        <StatBand
          className="mt-12"
          stats={[
            careStat('encounters', {
              label: 'Patient-care records',
              detail: undefined,
            }),
            careStat('patients', { detail: undefined }),
            careStat('facilities', { detail: undefined }),
            careStat('users', { label: 'Care-team users', detail: undefined }),
          ]}
        />
        <Muted className="mt-6">
          Source: metrics.ohc.network, <LiveStatsDate />.
        </Muted>
      </Section>

      <Section aria-labelledby="architecture-title">
        <SectionHeader
          titleId="architecture-title"
          eyebrow="Under the hood"
          title="A kernel for healthcare workflows."
          lead="CARE Core keeps the primitives stable, so hospitals, public health programs, partners and AI tools build on the same record, permissions and APIs."
          actions={
            <>
              <ButtonLink href="/product/standards-architecture">
                Standards & architecture
              </ButtonLink>
              <ButtonLink href="/product/apps-integrations" variant="outline">
                Apps & integrations
              </ButtonLink>
            </>
          }
        />
        <FeatureGrid columns={3} className="mt-12">
          {architecture.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
        <div className="mt-12 rounded-2xl border border-border bg-soft-background p-6 sm:p-8">
          <h3 className="text-base/7 font-semibold text-foreground sm:text-lg/7">
            Shared primitives under every deployment
          </h3>
          <ChipList className="mt-4" items={primitives} />
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="stewardship-title">
        <SectionHeader
          titleId="stewardship-title"
          eyebrow="Foundation stewardship"
          title="Open healthcare infrastructure needs more than code."
          lead="OHC Foundation stewards CARE Core as durable public-good infrastructure: release discipline, security, documentation, standards alignment, implementation guidance, contributor pathways, and a neutral home for governments, hospitals, funders, developers and implementation partners."
          actions={
            <>
              <ButtonLink href="/foundation/governance">
                Governance model
              </ButtonLink>
              <ButtonLink href="/support" variant="outline">
                Fund the commons
              </ButtonLink>
            </>
          }
        />
      </Section>

      <CtaBand
        eyebrow="CARE 3.1"
        title="127 new features. See every one."
        lead="The CARE 3.1 release page walks through admission, forms, workspaces, operations, plugins and AI, with a demo of each."
        primary={{ href: '/releases/care-matcha', label: 'Explore CARE 3.1' }}
        secondary={{ href: '/contact', label: 'Bring CARE to your hospital' }}
        tertiary={{
          href: experience,
          label: 'Try CARE 3.1',
          external: true,
          icon: <ArrowUpRight className="size-4" aria-hidden="true" />,
        }}
      />
    </main>
  )
}
