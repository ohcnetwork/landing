import { ShieldCheck } from 'lucide-react'
import type { Metadata } from 'next'

import {
  DetailList,
  DocumentGrid,
  type FoundationDocument,
} from '@/components/company'
import { ButtonLink, PageHero, Section, SectionHeader } from '@/components/site'
import { pageMetadata } from '@/lib/share-metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Foundation Documents - Open Healthcare Network Foundation',
  description:
    'Legal registration, compliance, and certification documents for Open Healthcare Network Foundation, including COI, MOA, AOA, PAN, GST, 80G, 12A, and ISO certificates.',
  keywords:
    'OHC Foundation documents, certificate of incorporation, MOA, AOA, PAN, GST, 80G, 12A, Section 8, MSME, Darpan',
  path: '/foundation/documents',
})

const registrationDetails = [
  { label: 'Entity name', value: 'Open Healthcare Network Foundation' },
  { label: 'Entity type', value: 'Section 8 Company (Non-Profit)' },
  { label: 'Date of incorporation', value: '2 December 2025' },
  { label: 'Corporate Identity Number (CIN)', value: 'U88100KL2025NPL098818' },
  {
    label: 'Registered address',
    value:
      '1st Floor, C M Complex, Kalavath Road, Palarivattom, Kochi, Ernakulam, Kerala, India – 682025',
  },
  { label: '80G Certificate', value: 'AAECO9546JF20261' },
  { label: '12A Certificate', value: 'AAECO9546JE20251' },
  { label: 'GST Number', value: '32AAECO9546J1Z5' },
  { label: 'PAN Number', value: 'AAECO9546J' },
]

const incorporationDocs: FoundationDocument[] = [
  {
    title: 'Certificate of Incorporation',
    description:
      'Official certificate issued by the Ministry of Corporate Affairs confirming registration as a Section 8 company.',
    file: 'COI OHC Foundation.pdf',
  },
  {
    title: 'Memorandum of Association (MOA)',
    description:
      "Defines the foundation's objects, scope, purpose and the limits within which it may operate.",
    file: 'MOA.pdf',
  },
  {
    title: 'Articles of Association (AOA)',
    description:
      "Governs the foundation's internal management, meeting rules, officer roles and operational procedures.",
    file: 'AOA.pdf',
  },
  {
    title: 'Section 8 License',
    description:
      'License granted under Section 8 of the Companies Act, 2013, confirming non-profit status and purpose.',
    file: 'Section 8 License.pdf',
  },
]

const taxDocs: FoundationDocument[] = [
  {
    title: 'PAN Card',
    description:
      'Permanent Account Number issued by the Income Tax Department of India.',
    file: 'PAN OHC.pdf',
  },
  {
    title: 'TAN Certificate',
    description:
      'Tax Deduction and Collection Account Number for compliance with TDS obligations.',
    file: 'TAN OHC.pdf',
  },
  {
    title: 'GST Certificate',
    description:
      'Goods and Services Tax registration certificate issued by the GST Council.',
    file: 'GST Certificate.pdf',
  },
  {
    title: 'LUT (GST) 2026–27',
    description:
      'Letter of Undertaking filed under GST for zero-rated supply of services without payment of integrated tax.',
    file: 'LUT GST 2026-27.pdf',
  },
  {
    title: '12A Provisional Registration (Form 10AC)',
    description:
      'Income tax exemption registration for non-profit organisations under Section 12A of the Income Tax Act, 1961.',
    file: 'Form 10AC 12A registration.pdf',
  },
  {
    title: '80G Provisional Registration (Form 10AC)',
    description:
      'Certificate enabling donors to claim tax deductions on contributions to the foundation under Section 80G.',
    file: 'Form 10AC 80G registration.pdf',
  },
  {
    title: 'MSME Certificate',
    description:
      'Udyam registration under the Micro, Small and Medium Enterprises Development Act.',
    file: 'MSME Certificate.pdf',
  },
]

const otherDocs: FoundationDocument[] = [
  {
    title: 'NGO Darpan Registration',
    description:
      'Registration with the NGO Darpan portal, a NITI Aayog initiative for transparency in non-profit organisations.',
    file: 'Darpan.pdf',
  },
  {
    title: 'Spree Registration',
    description: 'Spree portal registration document.',
    file: 'Spree Registration.pdf',
  },
]

const sections = [
  { id: 'registration', label: 'Registration details' },
  { id: 'incorporation', label: 'Incorporation' },
  { id: 'tax', label: 'Tax & compliance' },
  { id: 'other', label: 'Other registrations' },
  { id: 'iso', label: 'ISO certifications' },
]

export default function FoundationDocumentsPage() {
  return (
    <main>
      <PageHero
        size="page"
        align="left"
        eyebrow="Open Healthcare Network Foundation"
        title="Foundation documents."
        lead="Legal, compliance and certification documents for Open Healthcare Network Foundation, for funders, partners and implementation organisations."
      >
        <nav aria-label="On this page">
          <ul role="list" className="flex flex-wrap gap-2">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="inline-flex rounded-full border border-border bg-card px-3 py-1 text-sm/6 font-medium text-muted-foreground transition-colors hover:border-primary-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <Section id="registration" spacing="compact" className="pt-0 sm:pt-0">
        <SectionHeader
          eyebrow="Registration details"
          title="Key identifiers at a glance."
        />
        <DetailList className="mt-10" items={registrationDetails} />
      </Section>

      <Section id="incorporation" tone="muted">
        <SectionHeader
          eyebrow="Incorporation & constitution"
          title="Foundational legal documents."
        />
        <div className="mt-10">
          <DocumentGrid docs={incorporationDocs} columns={4} />
        </div>
      </Section>

      <Section id="tax">
        <SectionHeader
          eyebrow="Tax & compliance"
          title="Tax registration and statutory compliance."
          lead={
            <>
              Donations to OHC Foundation are eligible for 80G tax deduction.
              For donation receipts, write to{' '}
              <a
                href="mailto:finance@ohc.network"
                className="font-medium text-primary underline underline-offset-4"
              >
                finance@ohc.network
              </a>
              .
            </>
          }
        />
        <div className="mt-10">
          <DocumentGrid docs={taxDocs} columns={4} />
        </div>
      </Section>

      <Section id="other" tone="muted">
        <SectionHeader
          eyebrow="Other registrations"
          title="Portal and programme registrations."
        />
        <div className="mt-10">
          <DocumentGrid docs={otherDocs} columns={4} />
        </div>
      </Section>

      <Section id="iso">
        <div className="tone-primary-dark grid gap-8 rounded-3xl bg-background p-6 text-foreground sm:p-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 text-primary">
              <ShieldCheck className="size-5" aria-hidden="true" />
              <p className="text-sm/6 font-semibold">ISO certifications</p>
            </div>
            <h2 className="mt-3 text-2xl/8 font-semibold tracking-tight text-balance sm:text-3xl/10">
              Certified for information security and health software safety.
            </h2>
            <p className="mt-4 text-base/7 text-muted-foreground">
              OHC Foundation holds ISO 27001:2022, ISO 82304-1:2016 and ISO
              82304-2:2021 certifications covering information security
              management and health software safety requirements.
            </p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <ButtonLink href="/foundation/iso" size="lg">
              View ISO certifications
            </ButtonLink>
          </div>
        </div>
      </Section>
    </main>
  )
}
