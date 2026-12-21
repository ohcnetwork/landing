import type { Metadata } from 'next'

import {
  DetailList,
  DocumentGrid,
  type FoundationDocument,
} from '@/components/company'
import { FoundationLinks } from '@/components/foundation/foundation-links'
import { PhotoBand } from '@/components/foundation/photo-band'
import {
  ButtonLink,
  MediaHero,
  Section,
  SectionHeader,
} from '@/components/site'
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
      <MediaHero
        poster="/home/today/arike-coordinator.webp"
        label="A social worker takes a call at her desk and writes down the details"
        position="object-[30%_40%]"
        eyebrow="Open Healthcare Network Foundation"
        title="Foundation"
        accent="documents."
        lead="Registration, tax and certification papers, for funders, partners and implementers."
      >
        <nav aria-label="On this page" className="mt-10">
          <ul role="list" className="flex flex-wrap gap-2">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="inline-flex rounded-full bg-background/50 px-4 py-1.5 text-sm/6 font-medium text-foreground ring-1 ring-strong-border backdrop-blur transition-colors hover:bg-background/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </MediaHero>

      <Section id="registration" className="scroll-mt-16">
        <SectionHeader
          eyebrow="Registration details"
          title="Key identifiers at a glance."
        />
        <DetailList className="mt-10" items={registrationDetails} />
      </Section>

      <Section className="scroll-mt-16" id="incorporation" tone="muted">
        <SectionHeader
          eyebrow="Incorporation & constitution"
          title="Foundational legal documents."
        />
        <div className="mt-10">
          <DocumentGrid docs={incorporationDocs} columns={4} />
        </div>
      </Section>

      <Section className="scroll-mt-16" id="tax">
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

      <Section className="scroll-mt-16" id="other" tone="muted">
        <SectionHeader
          eyebrow="Other registrations"
          title="Portal and programme registrations."
        />
        <div className="mt-10">
          <DocumentGrid docs={otherDocs} columns={4} />
        </div>
      </Section>

      <PhotoBand
        src="/home/today/bedside-doctor.webp"
        position="object-[60%_30%]"
        id="iso"
        titleId="iso-title"
        eyebrow="ISO certifications"
        title="Certified for information security and health software safety."
        lead="ISO 27001:2022, ISO 82304-1:2016 and ISO 82304-2:2021."
        className="scroll-mt-16"
      >
        <div className="mt-8">
          <ButtonLink href="/foundation/iso" size="lg">
            View ISO certifications
          </ButtonLink>
        </div>
      </PhotoBand>

      <Section aria-labelledby="more-title">
        <SectionHeader
          eyebrow="Inside the foundation"
          titleId="more-title"
          title="More about the foundation"
        />
        <FoundationLinks current="/foundation/documents" className="mt-12" />
      </Section>
    </main>
  )
}
