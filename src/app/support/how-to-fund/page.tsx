import {
  BadgeIndianRupee,
  Building2,
  FileText,
  Globe2,
  HeartHandshake,
  Layers3,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import type { Metadata } from 'next'

import { DetailList, RowList } from '@/components/company'
import {
  ButtonLink,
  FeatureCard,
  FeatureGrid,
  PageHero,
  Section,
  SectionHeader,
} from '@/components/site'
import { Muted, SubsectionTitle } from '@/components/ui/typography'
import { pageMetadata } from '@/lib/share-metadata'

export const metadata: Metadata = pageMetadata({
  title: 'How to Fund OHC Foundation',
  description:
    'Send a direct grant, bank transfer, or donation to Open Healthcare Network Foundation. Account details, wire transfer instructions, and tax benefit information for Indian and international funders.',
  keywords:
    'fund OHC Foundation, donate open healthcare, bank transfer OHC, 80G tax deduction, healthcare foundation funding',
  path: '/support/how-to-fund',
})

const bankDetails = [
  { label: 'Account name', value: 'Open Healthcare Network Foundation' },
  { label: 'Account number', value: '50200117363340' },
  { label: 'IFSC code', value: 'HDFC0001512' },
  { label: 'Bank', value: 'HDFC Bank' },
  { label: 'Branch', value: 'Kaloor Branch' },
  { label: 'Account type', value: 'Current Account' },
  { label: 'SWIFT / BIC', value: 'HDFCINBB' },
]

const orgDetails = [
  { label: 'Entity name', value: 'Open Healthcare Network Foundation' },
  { label: 'PAN', value: 'AAECO9546J' },
  { label: '80G certificate', value: 'AAECO9546JF20261' },
  { label: '12A certificate', value: 'AAECO9546JE20251' },
  { label: 'GST', value: '32AAECO9546J1Z5' },
  { label: 'CIN', value: 'U88100KL2025NPL098818' },
  {
    label: 'Registered address',
    value:
      '1st Floor, C M Complex, Kalavath Road, Palarivattom, Kochi, Ernakulam, Kerala – 682025',
  },
]

const whatYouFund = [
  {
    icon: Layers3,
    title: 'CARE Core',
    description:
      'Shared healthcare primitives, APIs, workflows, FHIR-aligned data models and platform reliability that every deployment depends on.',
  },
  {
    icon: ShieldCheck,
    title: 'Security and LTS',
    description:
      'Release discipline, quality assurance, vulnerability response, auditability and long-term support across active deployments.',
  },
  {
    icon: FileText,
    title: 'Documentation and guides',
    description:
      'Implementation guides, deployment packs, technical references, training material and reusable playbooks for new deployments.',
  },
  {
    icon: Users,
    title: 'Implementation ecosystem',
    description:
      'System integrator enablement, plugin compatibility, contribution pathways and localisation support across languages and regions.',
  },
  {
    icon: Sparkles,
    title: 'Assistive AI for health',
    description:
      'Human-in-the-loop documentation, voice-native forms, summarisation and safe workflow support for clinicians and staff.',
  },
  {
    icon: Globe2,
    title: 'South-to-South reuse',
    description:
      'Deployment patterns and country-ready infrastructure that can be adapted beyond one state or programme.',
  },
]

const sponsorTiers = [
  {
    title: 'Visionary Sponsor',
    description:
      'Major philanthropic or institutional support for stewarding open healthcare digital public infrastructure at scale.',
    note: 'Contact us to discuss scope and structure.',
  },
  {
    title: 'Foundation Member',
    description:
      'Annual membership for companies, healthcare providers, implementation partners and ecosystem organisations.',
    note: 'Includes governance participation rights.',
  },
  {
    title: 'Program Sponsor',
    description:
      'Targeted support for CARE Core, security, AI documentation, palliative care, TeleICU or deployment packs.',
    note: 'Defined scope with regular reporting.',
  },
  {
    title: 'Individual Supporter',
    description:
      'One-time or recurring support from individuals who want to back open healthcare infrastructure and the OHC mission.',
    note: '80G tax deduction eligible for Indian donors.',
  },
]

const taxBenefits = [
  {
    title: '80G deduction',
    text: 'Indian resident donors can claim deduction on the donated amount under Section 80G of the Income Tax Act, 1961.',
    icon: BadgeIndianRupee,
  },
  {
    title: 'Donation receipts',
    text: 'The foundation issues official receipts for all donations. Write to finance@ohc.network after transferring funds.',
    icon: ReceiptText,
  },
  {
    title: 'FCRA status',
    text: 'For international wire transfers, contact us to confirm current FCRA status and applicable compliance requirements.',
    icon: Globe2,
  },
]

export default function HowToFund() {
  return (
    <main>
      <PageHero
        size="page"
        align="left"
        eyebrow="Open Healthcare Network Foundation"
        title="How to fund us."
        lead="Send a direct bank transfer or international wire to OHC Foundation. Donations support open healthcare infrastructure used by hospitals, public health programmes and governments."
        actions={
          <>
            <ButtonLink href="mailto:finance@ohc.network" size="xl">
              Contact the finance team
            </ButtonLink>
            <ButtonLink
              href="/foundation/documents"
              size="xl"
              variant="outline"
            >
              View legal documents
            </ButtonLink>
          </>
        }
      />

      <Section spacing="compact" className="pt-0 sm:pt-0">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Bank transfer"
              title="NEFT / RTGS / IMPS"
              lead="Transfer directly to the foundation's current account. Use your organisation or donor name as the reference."
            />
            <DetailList className="mt-8" items={bankDetails} />
            <Muted className="mt-4">
              Write to{' '}
              <a
                href="mailto:finance@ohc.network"
                className="font-medium text-primary underline underline-offset-4"
              >
                finance@ohc.network
              </a>{' '}
              after your transfer to receive a donation receipt.
            </Muted>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-border bg-soft-background p-6 sm:p-8">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary-50 text-primary-800 ring-1 ring-primary-100 ring-inset">
                <Globe2
                  className="size-5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </div>
              <p className="mt-5 text-sm/6 font-semibold text-primary">
                International wire
              </p>
              <SubsectionTitle as="h2" className="mt-1">
                From outside India
              </SubsectionTitle>
              <p className="mt-3 text-base/7 text-muted-foreground">
                International donors and institutional funders: please contact
                the finance team before starting a transfer. We will confirm
                current FCRA status and send the correct wire details.
              </p>
              <ButtonLink
                href="mailto:finance@ohc.network"
                variant="outline"
                className="mt-6"
              >
                <HeartHandshake aria-hidden="true" />
                finance@ohc.network
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-5"
            eyebrow="Foundation details"
            title="Payee and compliance identifiers."
            lead="For grant applications, wire transfers, donation forms, or when your compliance team needs to verify the receiving entity."
            actions={
              <ButtonLink href="/foundation/documents" variant="outline">
                All foundation documents
              </ButtonLink>
            }
          />
          <DetailList className="lg:col-span-7" items={orgDetails} />
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-5"
            eyebrow="Tax benefits"
            title="80G deduction for Indian donors."
            lead="OHC Foundation holds a provisional 80G registration. Indian resident individuals and companies can claim deduction on donations under Section 80G of the Income Tax Act, 1961."
            actions={
              <ButtonLink href="mailto:finance@ohc.network" variant="outline">
                Request a donation receipt
              </ButtonLink>
            }
          />
          <RowList className="lg:col-span-7" rows={taxBenefits} />
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeader
          eyebrow="What your funding supports"
          title="The institutional work behind every deployment."
          lead="Funding OHC Foundation is not funding one hospital or one deployment. It funds the shared platform, governance, release practices, documentation, security and implementation ecosystem that make many deployments safer and less expensive to repeat."
        />
        <FeatureGrid columns={3} className="mt-12">
          {whatYouFund.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.description}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Funding structures"
          title="Flexible arrangements for any funder."
          lead="A one-time grant, annual sponsorship, institutional membership or programme-targeted support. Contact the finance team to discuss what fits your organisation."
        />
        <FeatureGrid columns={4} className="mt-12">
          {sponsorTiers.map((tier) => (
            <FeatureCard
              key={tier.title}
              icon={BadgeIndianRupee}
              title={tier.title}
            >
              <p>{tier.description}</p>
              <p className="mt-4 text-sm/6 font-medium text-primary">
                {tier.note}
              </p>
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section tone="primary-dark">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-5"
            eyebrow="Get in touch"
            title="We'll guide you through the process."
            lead="From a small individual contribution to a large institutional grant, the finance team helps with receipts, documentation, compliance and reporting."
          />
          <FeatureGrid columns={2} className="lg:col-span-7 lg:self-center">
            <FeatureCard
              icon={HeartHandshake}
              title="Finance team"
              href="mailto:finance@ohc.network"
              linkLabel="finance@ohc.network"
            >
              Receipts, wire instructions and grant documentation.
            </FeatureCard>
            <FeatureCard
              icon={Building2}
              title="Foundation documents"
              href="/foundation/documents"
              linkLabel="View all documents"
            >
              COI, MOA, PAN, 80G, 12A, GST and other legal certificates.
            </FeatureCard>
          </FeatureGrid>
        </div>
      </Section>
    </main>
  )
}
