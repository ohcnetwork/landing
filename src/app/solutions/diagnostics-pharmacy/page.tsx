import {
  Boxes,
  CalendarClock,
  CreditCard,
  FileStack,
  FlaskConical,
  ListTree,
  Pill,
  Printer,
  TestTubes,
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
} from '@/components/site'
import {
  siteOpenGraph,
  siteShareImage,
  siteTwitter,
} from '@/lib/share-metadata'
import {
  ChipList,
  FaqSection,
  freeFaq,
  JsonLd,
  ProblemGrid,
  RelatedSolutions,
  solutionJsonLd,
  WorkflowSteps,
} from '../_components/blocks'

const title =
  'CARE Diagnostics & Pharmacy - Free Open Source LIS and Pharmacy Software'
const description =
  'Run labs and pharmacies on CARE, free and open-source: batch specimen collection, ordering from a test tree, multiple diagnostic reports per order, rebuilt medications with first-expiry-first-out dispensing, inventory, one-step pharmacy billing and Typst PDF printouts.'

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'open source LIS',
    'laboratory information system',
    'specimen collection software',
    'diagnostic reports',
    'open source pharmacy software',
    'FEFO dispensing',
    'pharmacy inventory software',
    'hospital pharmacy billing',
    'PDF lab reports',
    'CARE diagnostics',
    'free lab software',
    'free LIS',
    'free pharmacy software',
    'open source laboratory software',
    'lab management system',
    'pharmacy management system',
  ],
  alternates: {
    canonical: '/solutions/diagnostics-pharmacy',
  },
  openGraph: {
    ...siteOpenGraph,
    title,
    description:
      'Batch specimen collection, multi-report orders and FEFO dispensing, billed in one step, on CARE 3.1.',
    url: '/solutions/diagnostics-pharmacy',
    images: [siteShareImage],
  },
  twitter: {
    ...siteTwitter,
    title,
    description:
      'Labs, pharmacy, inventory, billing and printouts on the same open-source CARE record.',
    images: ['/og/ohc-landing-cover.png'],
  },
}

const problems = [
  {
    title: 'One sample at a time',
    text: 'Lab staff open each request, label each tube and record each collection separately, while the queue grows.',
  },
  {
    title: 'Panels that do not fit',
    text: 'Multi-part studies and panels need several reports, but systems allow one per order and staff improvise.',
  },
  {
    title: 'Stock that expires',
    text: 'When dispensing picks any batch, older stock expires on the shelf and wastage climbs.',
  },
  {
    title: 'Too many screens to bill',
    text: 'Dispense, invoice and payment live in different places, so pharmacy checkout is slow and charges get missed.',
  },
]

const workflow = [
  {
    title: 'Order',
    text: 'The clinician ticks a panel from the test tree or prescribes from the encounter.',
  },
  {
    title: 'Collect',
    text: 'The lab collects specimens for several requests in one batch sheet.',
  },
  {
    title: 'Report',
    text: 'Results go into one or more diagnostic reports per order, with review steps.',
  },
  {
    title: 'Dispense',
    text: 'The pharmacy dispenses with the earliest-expiring batch selected automatically.',
  },
  {
    title: 'Bill',
    text: 'Billing issues the invoice and opens payment collection in one step.',
  },
  {
    title: 'Print',
    text: 'Reports, prescriptions, invoices and receipts print as clean PDFs from templates.',
  },
]

const capabilities = [
  {
    icon: ListTree,
    title: 'Order from a test tree',
    text: 'Browse lab and imaging tests as a category tree and tick several at once; see and cancel pending orders.',
  },
  {
    icon: TestTubes,
    title: 'Batch specimen collection',
    text: 'Collect specimens for several requests in one sheet, review them and their charge items in place.',
  },
  {
    icon: FileStack,
    title: 'Multiple reports per order',
    text: 'Create, review and print several diagnostic reports on one service request, with observations and attachments.',
  },
  {
    icon: FlaskConical,
    title: 'Standard results',
    text: 'Observations with LOINC codes and UCUM units, returned to the patient timeline.',
  },
  {
    icon: Pill,
    title: 'Rebuilt medications',
    text: 'Prescriptions, administration and dispensing in clear tabs; re-prescribe from history.',
  },
  {
    icon: CalendarClock,
    title: 'FEFO dispensing',
    text: 'The dispense drawer lists inventory first-expiry-first-out and selects the right batch.',
  },
  {
    icon: Boxes,
    title: 'Inventory and supply',
    text: 'Stock by location, supply delivery entry, product knowledge tags and alternate-name search.',
  },
  {
    icon: CreditCard,
    title: 'One-step pharmacy billing',
    text: 'Billing creates and issues the invoice and opens payment, with a status banner on the dispense order.',
  },
  {
    icon: Printer,
    title: 'PDF printouts',
    text: 'Typst-powered reports, invoices, receipts and prescriptions; print templates and batch printing.',
  },
]

const faqs = [
  freeFaq(
    'CARE Diagnostics & Pharmacy',
    'laboratory (LIS) and pharmacy software',
  ),
  {
    question: 'Can CARE run a standalone lab or pharmacy?',
    answer:
      'CARE’s diagnostics and pharmacy are built around locations inside a facility: a lab or pharmacy location receives service requests and prescriptions from encounters. They run on the same record as the rest of the facility, so results and dispenses return to the patient’s timeline.',
  },
  {
    question: 'What is FEFO dispensing?',
    answer:
      'First-expiry-first-out. When a pharmacist dispenses a prescription, CARE lists the available inventory ordered by expiry date and pre-selects the earliest-expiring batch, which cuts wastage from expired stock and saves clicks.',
  },
  {
    question: 'How do multiple reports per order work?',
    answer:
      'Lab and imaging staff can create, review and print several diagnostic reports on one service request, each with its own observations and attachments, so panels and multi-part studies need no workarounds.',
  },
  {
    question: 'What can be printed?',
    answer:
      'Invoices, charge items, payment receipts, appointment slips, medication administration, diagnostic reports and questionnaire responses are generated as PDFs from Typst templates with embedded fonts. Facilities configure print templates, and several reports or prescriptions can be printed at once.',
  },
]

export default function DiagnosticsPharmacy() {
  return (
    <main>
      <JsonLd
        data={solutionJsonLd({
          keywords: metadata.keywords,
          category: 'Laboratory and Pharmacy Information System',
          name: 'CARE Diagnostics & Pharmacy',
          path: '/solutions/diagnostics-pharmacy',
          description,
          features: [
            'Ordering from a lab and imaging test tree',
            'Batch specimen collection',
            'Multiple diagnostic reports per service request',
            'First-expiry-first-out dispensing',
            'Inventory and supply delivery',
            'One-step pharmacy billing and payment',
            'Typst PDF printouts and print templates',
          ],
        })}
      />

      <PageHero
        eyebrow="Diagnostics & Pharmacy"
        title="Faster labs. Leaner pharmacies. One record."
        lead="CARE collects specimens in batches, holds several reports per order, dispenses the earliest-expiring stock first and bills in one step, with results and medicines flowing back to the patient’s encounter."
        actions={
          <>
            <ButtonLink href="/contact" size="xl">
              Talk to us
            </ButtonLink>
            <ButtonLink
              href="/solutions/hospital-management"
              variant="outline"
              size="xl"
            >
              Hospital management
            </ButtonLink>
          </>
        }
        media={
          <DemoClip
            slug="diagnostics"
            label="Batch specimen collection in CARE: scan, label and collect specimens for many tests at once"
            priority
          />
        }
      />

      <Section tone="muted" aria-labelledby="problem-title">
        <SectionHeader
          eyebrow="The problem"
          title="Service departments drown in clicks"
          lead="Labs and pharmacies handle the highest volume in a hospital. Every extra screen per sample or per dispense multiplies across the day."
          titleId="problem-title"
        />
        <ProblemGrid items={problems} className="mt-12" />
      </Section>

      <Section aria-labelledby="how-title">
        <SectionHeader
          eyebrow="How CARE solves it"
          title="Redesigned in CARE 3.1, end to end"
          lead="Each of these is a real screen in CARE 3.1, recorded on a demo facility."
          titleId="how-title"
        />
        <div className="mt-16 space-y-20 sm:space-y-28">
          <DemoFeature
            eyebrow="Specimen collection"
            title="Collect for many tests in one batch"
            clip="diagnostics"
            clipLabel="Batch specimen collection on the CARE service request page"
            points={[
              'Scan, label and collect in one batch sheet',
              'Review collected specimens and charge items in place',
              'Jump back to the encounter with View encounter',
            ]}
          >
            The rebuilt service request page lets lab staff collect and report
            faster, with fewer clicks per sample.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Reports"
            title="Several reports on one order"
            clip="printouts"
            clipLabel="Printing several diagnostic reports as PDFs in CARE"
            points={[
              'Create and review multiple reports per service request',
              'Observations and attachments on each report',
              'Print several reports at once as clean PDFs',
            ]}
          >
            Panels and multi-part imaging studies are reported the way they are
            performed, then printed from your own templates.
          </DemoFeature>
          <DemoFeature
            eyebrow="Medications"
            title="Dispense the right batch, automatically"
            clip="medications"
            clipLabel="Dispensing a prescription with the earliest-expiring batch selected in CARE"
            points={[
              'Prescriptions, administration and dispensing in clear tabs',
              'First-expiry-first-out batch pre-selected',
              'Billing issues the invoice and opens payment in one step',
            ]}
          >
            Less expired stock on the shelf, fewer clicks per dispense and a
            faster pharmacy checkout.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Safety"
            title="Alerts before the medicine leaves the counter"
            clip="detected-issues"
            clipLabel="Detected drug and allergy issues linked to a prescription in CARE"
            points={[
              'Drug, allergy and interaction issues on the encounter',
              'Shown as alerts on the affected medication',
              'Mitigations and resolution recorded',
            ]}
          >
            Pharmacists see the same detected issues as the prescriber, next to
            the order they concern.
          </DemoFeature>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="workflow-title">
        <SectionHeader
          eyebrow="Workflow"
          title="From order to printout"
          titleId="workflow-title"
        />
        <WorkflowSteps steps={workflow} className="mt-12" />
      </Section>

      <Section aria-labelledby="capabilities-title">
        <SectionHeader
          eyebrow="Capabilities"
          title="What labs and pharmacies get"
          titleId="capabilities-title"
        />
        <FeatureGrid columns={3} className="mt-12">
          {capabilities.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
        <div className="mt-10">
          <p className="text-sm/6 font-semibold text-foreground">
            Printable as PDF
          </p>
          <ChipList
            className="mt-3"
            label="Printable documents"
            items={[
              'Diagnostic reports',
              'Prescriptions',
              'Invoices',
              'Payment receipts',
              'Charge items',
              'Appointment slips',
              'Medication administration',
              'Questionnaire responses',
            ]}
          />
        </div>
      </Section>

      <FaqSection faqs={faqs} tone="muted" />

      <RelatedSolutions
        tone="default"
        slugs={[
          'hospital-management',
          'emergency-critical-care',
          'care-clinics',
        ]}
      />

      <CtaBand
        title="Give your labs and pharmacies their time back"
        lead="Talk to us about configuring service requests, specimen templates, inventory and print templates for your facilities."
        primary={{ href: '/contact', label: 'Talk to us' }}
        secondary={{
          href: '/releases/care-matcha#operations',
          label: 'See CARE 3.1 operations',
        }}
      />
    </main>
  )
}
