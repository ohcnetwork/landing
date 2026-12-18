import {
  Activity,
  BadgeCheck,
  Building2,
  ClipboardList,
  Cloud,
  EyeOff,
  Gauge,
  KeyRound,
  LogOut,
  Network,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react'
import type { Metadata } from 'next'

import { RowList } from '@/components/company'
import {
  ButtonLink,
  CtaBand,
  FeatureCard,
  FeatureGrid,
  PageHero,
  Section,
  SectionHeader,
} from '@/components/site'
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
  {
    title: 'Two-factor login for admins',
    text: 'The Django admin now requires a time-based one-time password (TOTP) on top of the password.',
    icon: KeyRound,
  },
  {
    title: 'Token revocation on logout',
    text: 'Signing out revokes the session’s tokens on the server, so a copied token stops working.',
    icon: LogOut,
  },
  {
    title: 'Rate-limited sign-in',
    text: 'Login endpoints are rate limited to slow down password guessing and credential stuffing.',
    icon: Gauge,
  },
  {
    title: 'Prometheus metrics',
    text: 'The backend exposes Prometheus-style metrics for the EMR, facility and user apps, so operators can watch health and load.',
    icon: Activity,
  },
  {
    title: 'Private error reports',
    text: 'Error reports no longer carry request bodies or stack-frame local variables, keeping clinical data out of monitoring tools.',
    icon: EyeOff,
  },
]

const accessControls = [
  {
    title: 'Hierarchical organisations',
    text: 'National → state → district → facility hierarchy with role-based access control at every level.',
    icon: Network,
  },
  {
    title: 'Comprehensive audit trails',
    text: 'Actions are logged with detailed audit trails for compliance and security review.',
    icon: ScrollText,
  },
  {
    title: 'Live monitoring',
    text: 'Dashboards and metrics for system health, user activity and security events.',
    icon: Activity,
  },
]

const sovereignty = [
  {
    title: 'Your infrastructure',
    text: 'Deploy in your VPC, government cloud or hybrid environment.',
    icon: Cloud,
  },
  {
    title: 'Zero licence fees',
    text: 'The MIT licence means no ongoing licensing costs or vendor lock-in.',
    icon: Wallet,
  },
  {
    title: 'Data ownership',
    text: 'You own all data and code, with full control and sovereignty.',
    icon: Building2,
  },
]

const aiPlugins = [
  'Filly: an AI scribe that fills the consultation form while you talk',
  'AI Vision: reads photographed forms and lab reports into fields',
  'Care Ask and Care Widgets: a cited encounter brief, risks and scores',
  'AI discharge summary, drafted from the stay and signed by the doctor',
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
      <PageHero
        size="page"
        align="left"
        eyebrow="Security & compliance"
        title="Standards, privacy and control, by design."
        lead="CARE is built for standards-based interoperability, strong access controls, auditability and sovereign hosting. CARE 3.1 hardens the defaults further."
        actions={
          <>
            <ButtonLink href="/foundation/iso" size="xl">
              ISO certifications
            </ButtonLink>
            <ButtonLink
              href="/releases/care-matcha"
              size="xl"
              variant="outline"
            >
              What&apos;s new in CARE 3.1
            </ButtonLink>
          </>
        }
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-5"
            eyebrow={
              <span className="inline-flex items-center gap-2">
                New in CARE 3.1
                <Badge variant="primary" size="sm">
                  Secure by default
                </Badge>
              </span>
            }
            title="Hardened sign-in, sessions and monitoring."
            lead="Five backend changes in CARE 3.1 that close common gaps in hospital deployments."
          />
          <RowList className="lg:col-span-7" rows={secureByDefault} />
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeader
          eyebrow="Standards"
          title="Built on global healthcare standards."
          lead="CARE 3.0 re-architected the data model around FHIR resources, with terminology from a terminology server you can bring yourself."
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

      <Section>
        <SectionHeader
          eyebrow="Access & safety"
          title="Organisation hierarchy, role-based access and audit logs."
        />
        <FeatureGrid columns={3} className="mt-12">
          {accessControls.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section tone="muted">
        <SectionHeader
          eyebrow="Sovereign infrastructure"
          title="Deploy in your VPC or government cloud, with complete control."
          lead="Zero licence fees; you own the code and the data."
        />
        <FeatureGrid columns={3} className="mt-12">
          {sovereignty.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section tone="primary-dark">
        <SectionHeader
          eyebrow="AI with guardrails"
          title="AI tools plug in without altering the core."
          lead="CARE AI ships as plugins. They draft; clinicians review, correct and sign. Security, maintainability and human review stay intact."
        />
        <div className="mt-12 grid gap-4 sm:gap-6 lg:grid-cols-2">
          {[
            { title: 'AI plugins', icon: Sparkles, items: aiPlugins },
            {
              title: 'Security guardrails',
              icon: ShieldCheck,
              items: aiGuardrails,
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-border bg-card p-6 sm:p-8"
            >
              <div className="flex items-center gap-3">
                <card.icon className="size-5 text-primary" aria-hidden="true" />
                <h3 className="text-lg/7 font-semibold text-foreground">
                  {card.title}
                </h3>
              </div>
              <ul role="list" className="mt-6 space-y-3">
                {card.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm/6 text-muted-foreground sm:text-base/7"
                  >
                    <BadgeCheck
                      className="mt-1 size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section>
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
