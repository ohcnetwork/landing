import type { Metadata } from 'next'

import { Link } from '@/components/link'
import {
  CareLinks,
  ClipRail,
  ClipTabs,
  LiveStatStrip,
  ScreenScene,
} from '@/components/product'
import {
  ButtonLink,
  CtaBand,
  MediaHero,
  PhotoBand,
  Section,
  SectionHeader,
  TextPoints,
} from '@/components/site'
import { siteOpenGraph, siteTwitter } from '@/lib/share-metadata'
import { ChipList, JsonLd } from '../_components'

const title = 'CARE Core - The Open Clinical and Operational Platform'
const description =
  'CARE Core is the open, MIT-licensed, FHIR-aligned platform behind CARE: admission and bed board, encounters, Questionnaire Studio, Workspace Studio, diagnostics, medications and pharmacy, scheduling, billing, printing and accessibility, in one self-hostable system.'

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

const workspaces = [
  {
    slug: 'ws-wardround',
    name: 'Ward round',
    label: 'A ward round workspace in CARE',
    text: 'Vitals trends, fluid balance, medicines due and the forms still to fill.',
  },
  {
    slug: 'ws-opd',
    name: 'Outpatients',
    label: 'An outpatient consultation workspace in CARE',
    text: 'Summary, symptoms, diagnoses and prescriptions where the doctor looks first.',
  },
  {
    slug: 'ws-emergency',
    name: 'Emergency',
    label: 'An emergency department workspace in CARE',
    text: 'Allergies and safety alerts first, then vitals, STAT orders and the working diagnosis.',
  },
  {
    slug: 'ws-teleicu',
    name: 'TeleICU',
    label: 'A TeleICU workspace with a live bedside camera and monitor in CARE',
    text: 'A live bedside camera with the monitor one click away, for a specialist hundreds of kilometres away.',
  },
  {
    slug: 'ws-specialty',
    name: 'Mother & child',
    label: 'A mother and child clinic workspace with growth charts in CARE',
    text: 'Birth details, growth charts, milestones, feeding and every vaccine dose.',
  },
  {
    slug: 'workspace-studio',
    name: 'Build your own',
    label:
      'Adding a vitals widget to an encounter workspace in Workspace Studio',
    text: 'Workspace Studio: admins drag clinical widgets into a screen for any role or department. No code.',
  },
]

const details = [
  {
    slug: 'cmdk-search',
    label: 'Opening global patient search with Command K in CARE',
    title: 'Find anyone, from anywhere',
    text: '⌘K search by name, phone or identifier.',
  },
  {
    slug: 'medications',
    label: 'The rebuilt medication tabs on a CARE encounter',
    title: 'Prescribe, give, dispense',
    text: 'Expiry-first batches and billing in one step.',
  },
  {
    slug: 'referrals',
    label: 'Creating a referral to another facility in CARE',
    title: 'Referrals',
    text: 'Hand a patient on, with the record attached.',
  },
  {
    slug: 'immunizations',
    label: 'A patient immunization schedule with due and overdue doses in CARE',
    title: 'Immunizations',
    text: 'Due and overdue doses for every child.',
  },
  {
    slug: 'questionnaire-studio',
    label:
      'Building a clinical form in Questionnaire Studio with a live preview',
    title: 'Build forms without code',
    text: 'Questionnaire Studio, with a live preview.',
  },
  {
    slug: 'form-templates',
    label: 'Inserting a saved text template into a form field in CARE',
    title: 'Templates',
    text: 'The note you write daily, in one keystroke.',
  },
  {
    slug: 'printouts',
    label: 'Printing a PDF invoice from a print template in CARE',
    title: 'Printouts',
    text: 'Slips, prescriptions and invoices from your own templates.',
  },
  {
    slug: 'appearance',
    label:
      'Switching to a colour-blind-friendly palette and larger text in CARE',
    title: 'Accessible by default',
    text: 'Larger text, high contrast, colour-blind palettes.',
  },
]

export default function CareCore() {
  return (
    <main>
      <JsonLd data={structuredData} />

      <MediaHero
        sources={[
          { src: '/product/core/reel-960.mp4', media: '(max-width: 1024px)' },
          { src: '/product/core/reel.mp4' },
        ]}
        poster="/product/core/reel.webp"
        position="object-[70%_40%]"
        label="CARE in use at Sadar Hospital, Ramgarh: registration, a nurse with a tablet at the bedside, the lab, a health centre, a palliative care home visit and a TeleICU hub"
        eyebrow="CARE Core · 3.1"
        title="One record,"
        accent="counter to bedside."
        lead="The open-source HMIS and EMR that registration clerks, nurses, lab technicians and doctors use all day, in district hospitals, health centres and patients’ homes."
        actions={
          <>
            <ButtonLink href="/releases/care-matcha" size="xl">
              See CARE 3.1
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="xl">
              Bring CARE to your hospital
            </ButtonLink>
          </>
        }
      >
        <CareLinks current="/product/care-core" />
      </MediaHero>

      <Section spacing="compact" aria-label="CARE today">
        <LiveStatStrip
          stats={[
            {
              path: 'totals.users',
              format: 'int',
              label: 'Health workers on CARE',
            },
            { path: 'totals.facilities', format: 'int', label: 'Facilities' },
            { path: 'totals.patients', label: 'Patients' },
            { path: 'totals.encounters', label: 'Patient care recorded' },
          ]}
        />
      </Section>

      <Section aria-labelledby="day-title">
        <SectionHeader
          titleId="day-title"
          eyebrow="A day on CARE"
          title="Where the work happens, and the screen that does it."
        />
        <div className="mt-16 space-y-24 sm:mt-20 sm:space-y-32">
          <ScreenScene
            eyebrow="Registration and admission"
            title="Registered at the counter. Admitted in one form."
            photo={{
              src: '/field/ramgarh-registration-desk.webp',
              alt: 'A registration clerk at the counter of Sadar Hospital, Ramgarh, with CARE on screen',
            }}
            place="Sadar Hospital, Ramgarh, Jharkhand"
            clip={{
              slug: 'admission',
              label:
                'Admitting a patient in CARE: choosing a bed, care team and billing account on one screen',
            }}
          >
            An ABHA scan fills in the patient. Bed, care team and billing
            account are chosen on the same screen.
          </ScreenScene>
          <ScreenScene
            reverse
            eyebrow="Wards"
            title="Every bed, on one live board."
            photo={{
              src: '/home/today/staff-nurse.webp',
              alt: 'A nurse in scrubs on a hospital ward, holding a folder',
              position: 'object-[50%_30%]',
            }}
            place="Ward nurse, Sadar Hospital, Ramgarh"
            clip={{
              slug: 'bed-board',
              label:
                'The CARE bed board showing occupied, vacant and reserved beds in a ward',
            }}
          >
            Occupied, vacant and reserved beds at a glance, and a free bed
            booked in two clicks.
          </ScreenScene>
          <ScreenScene
            eyebrow="Forms that act"
            title="Fill a form. It does the follow-up."
            photo={{
              src: '/field/hsc-health-worker.webp',
              alt: 'A health worker recording a visit with a patient at a health sub-centre',
            }}
            place="Health sub-centre, Jharkhand"
            clip={{
              slug: 'questionnaire-actions',
              label:
                'A form submission in CARE raising encounter priority and tagging the patient',
            }}
            points={[
              'SpO2 below 92%: marked urgent',
              'HbA1c 6.5% or more: tagged “Diabetes”',
              'High fall risk: a reminder for the team',
            ]}
            link={{ href: '#details', label: 'Build your own forms' }}
          />
          <ScreenScene
            reverse
            eyebrow="Laboratory"
            title="Many tests, one batch of samples."
            photo={{
              src: '/field/ramgarh-haematology.webp',
              alt: 'A technician at a haematology analyser in the hospital laboratory',
            }}
            place="Laboratory, Sadar Hospital, Ramgarh"
            clip={{
              slug: 'diagnostics',
              label:
                'Scanning and collecting specimens for several lab tests in one batch in CARE',
            }}
          >
            Scan, label and collect together. Results land back on the patient’s
            timeline.
          </ScreenScene>
          <ScreenScene
            eyebrow="Consultation"
            title="The safety alert sits beside the prescription."
            photo={{
              src: '/field/gh-consultation.webp',
              alt: 'A doctor in consultation with a patient',
            }}
            place="District hospital, Northeast India"
            clip={{
              slug: 'detected-issues',
              label:
                'A detected drug interaction shown as an alert on a prescription in CARE',
            }}
          >
            Drug, allergy and interaction issues show on the order they concern,
            not in another tab.
          </ScreenScene>
          <ScreenScene
            reverse
            eyebrow="Outpatients"
            title="An appointment that opens the right visit."
            photo={{
              src: '/field/ramgarh-abha-counter.webp',
              alt: 'Patients at the ABHA card and token counter of Sadar Hospital, Ramgarh',
            }}
            place="ABHA and token counter, Sadar Hospital, Ramgarh"
            clip={{
              slug: 'schedule-encounter',
              label: 'An appointment opening a pre-filled encounter in CARE',
            }}
          >
            The token carries the department, the care team and the form to
            open, so the doctor starts where the patient is.
          </ScreenScene>
        </div>
      </Section>

      <Section tone="ink" id="workspaces" aria-labelledby="workspaces-title">
        <SectionHeader
          align="center"
          titleId="workspaces-title"
          eyebrow="Workspace Studio"
          title="Same patient. A screen for every bedside."
        />
        <ClipTabs tabs={workspaces} className="mt-12" />
      </Section>

      <Section tone="muted" id="details" aria-labelledby="details-title">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-7"
            titleId="details-title"
            eyebrow="Built with the people who use it"
            title="Small things that save a shift."
          />
          <p className="text-base/7 text-pretty text-muted-foreground lg:col-span-5 lg:text-lg/8">
            Nurses, doctors and clerks ask for these on ward visits and in the{' '}
            <Link
              href="/blog/series/clinical-meet"
              className="font-medium text-foreground underline decoration-border underline-offset-4 hover:text-primary"
            >
              Clinical Call
            </Link>
            . The next release ships them.
          </p>
        </div>
        <ClipRail clips={details} columns={4} className="mt-12" />
      </Section>

      <PhotoBand
        src="/field/office-whiteboard.webp"
        position="object-[60%_40%]"
        titleId="core-title"
        eyebrow="Under the hood"
        title="One open core. Configured, never forked."
        lead="Every hospital and programme shapes CARE with its own forms, workspaces and print templates, and extends it with apps. The core stays shared, so every fix reaches everyone."
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/product/standards-architecture">
            Standards & architecture
          </ButtonLink>
          <ButtonLink href="/product/apps-integrations" variant="outline">
            Apps & integrations
          </ButtonLink>
        </div>
      </PhotoBand>

      <Section aria-labelledby="open-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-5"
            titleId="open-title"
            eyebrow="Open by design"
            title="Owned by the health system that runs it."
          />
          <div className="lg:col-span-7">
            <TextPoints
              items={[
                {
                  title: 'Verified Digital Public Good',
                  text: 'MIT licensed. No licence fees, no lock-in.',
                },
                {
                  title: 'FHIR-aligned',
                  text: 'Standard data models and open APIs.',
                },
                {
                  title: 'Self-hosted',
                  text: 'On a state data centre, a cloud, or one machine.',
                },
                {
                  title: 'Stewarded by a foundation',
                  text: 'Releases, security and a neutral home for every partner.',
                },
              ]}
            />
            <p className="mt-10 text-sm/6 font-semibold text-foreground">
              Shared by every deployment
            </p>
            <ChipList className="mt-3" items={primitives} />
          </div>
        </div>
      </Section>

      <CtaBand
        eyebrow="CARE 3.1"
        title="127 new features. See every one."
        lead="The CARE 3.1 release page walks through admission, forms, workspaces, operations, plugins and AI, with a demo of each."
        primary={{ href: '/releases/care-matcha', label: 'Explore CARE 3.1' }}
        secondary={{ href: '/contact', label: 'Bring CARE to your hospital' }}
      />
    </main>
  )
}
