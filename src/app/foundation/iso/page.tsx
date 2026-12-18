import { BadgeCheck, FileText } from 'lucide-react'
import type { Metadata } from 'next'

import { docUrl, RowList } from '@/components/company'
import {
  ButtonLink,
  CtaBand,
  PageHero,
  Section,
  SectionHeader,
} from '@/components/site'
import { Badge } from '@/components/ui/badge'
import { pageMetadata } from '@/lib/share-metadata'

export const metadata: Metadata = pageMetadata({
  title: 'ISO Certifications - Open Healthcare Network Foundation',
  description:
    'ISO 27001:2022, ISO 82304-1:2016, and ISO 82304-2:2021 certifications held by Open Healthcare Network Foundation.',
  keywords:
    'OHC ISO certification, ISO 27001, ISO 82304, health software safety, information security, open healthcare',
  path: '/foundation/iso',
})

const isoCertifications = [
  {
    standard: 'ISO 27001:2022',
    title: 'Information Security Management System',
    description:
      'International standard for information security management. Certifies that OHC Foundation has established, implemented and maintains a robust ISMS covering risk management, access control, incident response, asset management and continuous improvement of information security practices.',
    scope:
      'Applies to the management of information assets across the foundation and the CARE platform, including source code, deployment infrastructure and patient data handling practices.',
    file: 'ISO 27001_2022.pdf',
  },
  {
    standard: 'ISO 82304-1:2016',
    title: 'Health Software — General Requirements for Product Safety',
    description:
      'Establishes requirements for the safety of health software products, covering design, development, testing, maintenance and lifecycle management. Ensures CARE meets internationally recognised product safety standards for healthcare applications.',
    scope:
      'Covers CARE Core and related health software components used in clinical, hospital and community care settings.',
    file: 'ISO 82304-1_2016.pdf',
  },
  {
    standard: 'ISO 82304-2:2021',
    title: 'Health and Wellness Apps — Quality and Reliability',
    description:
      'Provides guidance for the validation and reusability of health and wellness apps, addressing quality, safety, performance, usability and data handling. Supports trustworthy deployment of health software across diverse care environments.',
    scope:
      'Applicable to CARE-based apps and wellness-oriented modules deployed in community and home-care programmes.',
    file: 'ISO 82304-2_2021.pdf',
  },
]

const whyCertified = [
  {
    title: 'Healthcare deployments require trust',
    text: 'Hospitals, governments and public health programmes need assurance that the software they adopt meets internationally recognised safety and security standards.',
  },
  {
    title: 'Patient data demands rigour',
    text: 'ISO 27001 confirms that information security is a managed, audited and continuously improved discipline within the foundation.',
  },
  {
    title: 'Health software safety is non-negotiable',
    text: 'ISO 82304 confirms that CARE is developed and maintained with documented processes for safety-critical health software, reducing clinical and operational risk for implementers.',
  },
]

export default function IsoPage() {
  return (
    <main>
      <PageHero
        size="page"
        align="left"
        eyebrow="Open Healthcare Network Foundation"
        title="ISO certifications."
        lead="OHC Foundation holds ISO certifications in information security management and health software safety, independently verifying that CARE meets international standards for clinical and institutional deployment."
        actions={
          <>
            <ButtonLink
              href="/foundation/documents"
              size="xl"
              variant="outline"
            >
              All foundation documents
            </ButtonLink>
          </>
        }
      />

      <Section spacing="compact" className="pt-0 sm:pt-0">
        <ol role="list" className="space-y-6">
          {isoCertifications.map((cert) => (
            <li
              key={cert.standard}
              className="rounded-xl border border-border bg-card p-6 shadow-xs sm:p-8"
            >
              <article className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="font-mono text-sm/6 font-semibold text-primary">
                      {cert.standard}
                    </p>
                    <Badge variant="success" size="sm" dot>
                      Certified
                    </Badge>
                  </div>
                  <h2 className="mt-2 text-xl/7 font-semibold tracking-tight text-foreground sm:text-2xl/8">
                    {cert.title}
                  </h2>
                  <p className="mt-4 text-base/7 text-pretty text-muted-foreground">
                    {cert.description}
                  </p>
                </div>
                <div className="flex flex-col gap-5 lg:col-span-4">
                  <div className="rounded-lg bg-muted p-4">
                    <p className="text-sm/6 font-semibold text-foreground">
                      Scope
                    </p>
                    <p className="mt-1 text-sm/6 text-muted-foreground">
                      {cert.scope}
                    </p>
                  </div>
                  <ButtonLink
                    href={docUrl(cert.file)}
                    external
                    variant="outline"
                    className="self-start"
                    aria-label={`View ${cert.standard} certificate (PDF)`}
                  >
                    <FileText aria-hidden="true" />
                    View certificate
                  </ButtonLink>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-5"
            eyebrow="Why certification matters"
            title="Independent verification for healthcare-grade software."
          />
          <RowList
            className="lg:col-span-7"
            rows={whyCertified.map((point) => ({
              ...point,
              icon: BadgeCheck,
            }))}
          />
        </div>
      </Section>

      <CtaBand
        title="See how CARE is secured in practice."
        lead="Role-based access, audit trails, admin two-factor login, token revocation and private error reports."
        primary={{
          href: '/about/security-compliance',
          label: 'Security & compliance',
        }}
        secondary={{ href: '/contact', label: 'Talk to us' }}
      />
    </main>
  )
}
