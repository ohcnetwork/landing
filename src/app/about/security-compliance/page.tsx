import { ClipboardList } from 'lucide-react'
import type { Metadata } from 'next'

import { FoundationLinks } from '@/components/foundation/foundation-links'
import {
  ButtonLink,
  CtaBand,
  DemoFeature,
  MediaHero,
  Section,
  SectionHeader,
} from '@/components/site'
import { PhotoBand } from '@/components/site/photo-band'
import { Badge } from '@/components/ui/badge'
import { pageMetadata } from '@/lib/share-metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Security & Compliance — CARE Platform',
  description:
    'CARE is built for standards-based interoperability, role-based access, auditability and sovereign hosting. CARE 3.1 adds admin two-factor login, token revocation, rate limits, Prometheus metrics and private error reports.',
  keywords:
    'healthcare security open source, FHIR compliance, RBAC healthcare, sovereign cloud, two-factor authentication, ISO 27001',
  path: '/about/security-compliance',
})

const standards = [
  { name: 'FHIR R5', detail: 'Fast Healthcare Interoperability Resources' },
  { name: 'SNOMED CT', detail: 'Clinical terminology' },
  { name: 'LOINC', detail: 'Laboratory and observation codes' },
  { name: 'UCUM', detail: 'Units of measure' },
  { name: 'ICD-10', detail: 'Diagnosis codes' },
  { name: 'BYOT', detail: 'Bring your own terminology server' },
]

const secureByDefault = [
  'Two-factor login (TOTP) for admins',
  'Tokens revoked on the server at sign-out',
  'Rate-limited sign-in against password guessing',
  'Prometheus metrics for health and load',
  'Error reports that leave out clinical data',
]

const accessControls = [
  'National, state, district and facility hierarchy',
  'Role-based access at every level',
  'Detailed audit trails for every action',
  'Dashboards for system health and security events',
]

const aiGuardrails = [
  'Role-based access controls',
  'Audit trails for AI interactions',
  'Clear draft and review states',
  'Human accountability for clinical decisions',
]

export default function SecurityCompliance() {
  return (
    <main>
      <MediaHero
        poster="/field/ramgarh-registration-queue.webp"
        label="Patients queue at the registration counter of Sadar Hospital, Ramgarh"
        position="object-[60%_40%]"
        eyebrow="Security and compliance"
        title="Patient data,"
        accent="kept safe."
        lead="Standards, access control and audit trails by design, on servers the health system owns."
        actions={
          <>
            <ButtonLink href="/foundation/iso" size="xl">
              ISO certifications
            </ButtonLink>
            <ButtonLink
              href="/releases/care-matcha"
              variant="outline"
              size="xl"
            >
              What&apos;s new in CARE 3.1
            </ButtonLink>
          </>
        }
      />

      <Section>
        <div className="space-y-20 sm:space-y-28">
          <DemoFeature
            eyebrow={
              <span className="inline-flex items-center gap-2">
                New in CARE 3.1
                <Badge variant="primary" size="sm">
                  Secure by default
                </Badge>
              </span>
            }
            title="Hardened sign-in, sessions and monitoring."
            clip="sign-in"
            clipLabel="The new CARE sign-in and landing page"
            points={secureByDefault}
          >
            Five backend changes that close common gaps in hospital deployments.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Access and audit"
            title="Every change stays on the record."
            clip="amend"
            clipLabel="Amending a submitted form response in CARE"
            points={accessControls}
          >
            Role-based access at every level, from the state down to a single
            ward.
          </DemoFeature>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeader
          eyebrow="Standards"
          title="Built on global healthcare standards."
        />
        <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-border ring-1 ring-border sm:grid-cols-3 lg:grid-cols-6">
          {standards.map((item) => (
            <div
              key={item.name}
              className="flex flex-col-reverse gap-1 bg-card p-5 sm:p-6"
            >
              <dt className="text-sm/5 text-muted-foreground">{item.detail}</dt>
              <dd className="text-xl font-bold tracking-tight text-foreground">
                {item.name}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <PhotoBand
        src="/home/photos/phc-front-1600.webp"
        position="object-[50%_60%]"
        titleId="sovereign-title"
        eyebrow="Sovereign infrastructure"
        title="Your servers. Your data. No licence fees."
        lead="Run CARE in your own data centre, government cloud or VPC. The MIT licence means you own the code and the data, with no lock-in."
      />

      <Section>
        <DemoFeature
          eyebrow="AI with guardrails"
          title="AI drafts. Clinicians review and sign."
          clip="filly"
          clipLabel="Filly, the CARE AI scribe, filling a consultation form for the doctor to review"
          points={aiGuardrails}
        >
          CARE AI ships as plugins that never change the core.
        </DemoFeature>
      </Section>

      <Section tone="muted">
        <div className="grid gap-6 rounded-2xl border border-border bg-soft-background p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3">
              <ClipboardList
                className="size-5 text-primary"
                aria-hidden="true"
              />
              <p className="text-sm/6 font-semibold text-primary">
                Independently certified
              </p>
            </div>
            <h2 className="mt-3 text-2xl/8 font-semibold tracking-tight text-foreground sm:text-3xl/9">
              ISO 27001:2022, ISO 82304-1:2016 and ISO 82304-2:2021.
            </h2>
            <p className="mt-3 text-base/7 text-muted-foreground">
              OHC Foundation holds certifications for information security
              management and health software safety.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
            <ButtonLink href="/foundation/iso">View certificates</ButtonLink>
            <ButtonLink href="/foundation/governance" variant="outline">
              Governance
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section aria-labelledby="more-title">
        <SectionHeader
          eyebrow="Inside the foundation"
          titleId="more-title"
          title="More about the foundation"
        />
        <FoundationLinks
          current="/about/security-compliance"
          className="mt-12"
        />
      </Section>

      <CtaBand
        title="Review CARE with your security team."
        lead="Talk to us about deployment architecture, access models, audit requirements and responsible disclosure."
        primary={{ href: '/contact', label: 'Talk to us' }}
        secondary={{
          href: 'https://github.com/ohcnetwork/care_fe',
          label: 'Read the code',
          external: true,
        }}
      />
    </main>
  )
}
