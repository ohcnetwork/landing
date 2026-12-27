import {
  AlertTriangle,
  Bed,
  FlaskConical,
  Gauge,
  LayoutDashboard,
  Monitor,
  Search,
  Siren,
  Users,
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
  FaqSection,
  freeFaq,
  JsonLd,
  ProblemGrid,
  RelatedSolutions,
  RuleCards,
  solutionJsonLd,
  WorkflowSteps,
} from '../_components/blocks'

const title =
  'CARE Emergency & ICU - Free Open Source Emergency and Critical Care EMR'
const description =
  'Run emergency and critical care on CARE, free and open-source: an emergency workspace with allergies and safety alerts first, detected drug and allergy issues, STAT orders and diagnostics, one-screen admission to a live bed board, and TeleICU review.'

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'emergency department software',
    'open source emergency EMR',
    'critical care EMR',
    'ICU documentation software',
    'triage workflow',
    'clinical safety alerts',
    'drug allergy interaction alerts',
    'bed management',
    'TeleICU',
    'CARE emergency workspace',
    'free emergency department software',
    'ICU software',
    'open source ICU EMR',
    'casualty software',
    'emergency medical records',
  ],
  alternates: {
    canonical: '/solutions/emergency-critical-care',
  },
  openGraph: {
    ...siteOpenGraph,
    title,
    description:
      'Safety alerts first, then vitals, STAT orders and the working diagnosis, with a bed one click away. Emergency and critical care on CARE 3.1.',
    url: '/solutions/emergency-critical-care',
    images: [siteShareImage],
  },
  twitter: {
    ...siteTwitter,
    title,
    description:
      'Emergency workspace, safety alerts, STAT orders, bed board and TeleICU on open-source CARE.',
    images: ['/og/ohc-landing-cover.png'],
  },
}

const problems = [
  {
    title: 'Minutes matter, screens do not',
    text: 'In a resuscitation bay nobody has time to click through tabs to find allergies, vitals and pending orders.',
  },
  {
    title: 'Safety information hides',
    text: 'A known allergy or a dangerous interaction is easy to miss when it lives in a different part of the record.',
  },
  {
    title: 'Handovers lose context',
    text: 'From casualty to ward to ICU, every move risks re-registration, a lost note or a bed nobody knew was free.',
  },
]

const workflow = [
  {
    title: 'Find or register',
    text: 'Press ⌘K to find any patient from any screen, or register a new one at the front desk.',
  },
  {
    title: 'Triage',
    text: 'A triage form scores the patient; form rules set the encounter priority and show warnings.',
  },
  {
    title: 'Stabilise',
    text: 'The emergency workspace shows allergies and alerts first, then vitals, STAT orders and diagnosis.',
  },
  {
    title: 'Investigate',
    text: 'Order a whole panel from the test tree; the lab collects specimens for many tests in one batch.',
  },
  {
    title: 'Admit',
    text: 'Admit on one screen: encounter, bed, care team and billing account together.',
  },
  {
    title: 'Review remotely',
    text: 'For ICU patients, the hub intensivist reviews the bed through the TeleICU workspace.',
  },
]

const capabilities = [
  {
    icon: Siren,
    title: 'Emergency workspace',
    text: 'A department-specific encounter screen built in Workspace Studio: alerts, vitals, orders and diagnosis first.',
  },
  {
    icon: AlertTriangle,
    title: 'Detected issues',
    text: 'Drug, food, allergy, interaction and reaction alerts with severity, linked records, mitigations and resolution.',
  },
  {
    icon: Gauge,
    title: 'Priority from form rules',
    text: 'Questionnaire Actions set encounter priority, show messages and tag patients when a form is submitted.',
  },
  {
    icon: FlaskConical,
    title: 'Fast diagnostics',
    text: 'Order from a test tree, see and cancel pending orders, batch specimen collection and several reports per order.',
  },
  {
    icon: Bed,
    title: 'Admission and bed board',
    text: 'One-screen admission and a live bed board with occupied, vacant and reserved beds.',
  },
  {
    icon: Monitor,
    title: 'TeleICU',
    text: 'A live bedside camera with the monitor one click away, for remote specialist review of ICU beds.',
  },
  {
    icon: LayoutDashboard,
    title: 'Full-screen encounters',
    text: 'Encounters open without the app chrome, built for bedside tablets and shared workstations.',
  },
  {
    icon: Search,
    title: 'Global search',
    text: 'Find any patient by name, phone or identifier from anywhere in CARE with ⌘K.',
  },
  {
    icon: Users,
    title: 'Care teams and handover',
    text: 'Care teams assigned at admission, structured notes and procedures on the same encounter.',
  },
]

const rules = [
  {
    when: 'SpO2 is below 92%',
    then: [
      'Set encounter priority to Urgent',
      'Show “Escalate to the doctor on duty”',
    ],
  },
  {
    when: 'Last meal was under 6 hours ago',
    then: [
      'Show “Patient is not fasting for surgery”',
      'Set encounter priority to ASAP',
    ],
  },
]

const faqs = [
  freeFaq(
    'CARE for emergency and critical care',
    'emergency department and ICU software',
  ),
  {
    question: 'Is there a separate emergency product?',
    answer:
      'No. Emergency and critical care run on the same CARE record as the rest of the hospital. The emergency workspace is a configuration of Workspace Studio, so a patient moves from casualty to ward to ICU without re-registration.',
  },
  {
    question: 'How do safety alerts work?',
    answer:
      'Detected issues record drug, food, allergy, interaction and reaction problems on the encounter, with severity, the records they concern, mitigations and resolution. Linked issues show as alerts on the affected medications and referrals.',
  },
  {
    question: 'Can triage scores change the encounter automatically?',
    answer:
      'Yes. Questionnaire Actions run rules when a form is submitted: they can set the encounter priority, show a message to the clinician and tag the patient or encounter, based on the answers given.',
  },
  {
    question: 'How does this connect to TeleICU?',
    answer:
      'ICU beds use the TeleICU workspace, with a live bedside camera and the monitor one click away, so specialist hubs can review patients at spoke hospitals on the same record.',
  },
]

export default function EmergencyCriticalCare() {
  return (
    <main>
      <JsonLd
        data={solutionJsonLd({
          keywords: metadata.keywords,
          category: 'Emergency and Critical Care EMR',
          name: 'CARE Emergency & Critical Care',
          path: '/solutions/emergency-critical-care',
          description,
          features: [
            'Emergency encounter workspace',
            'Detected issues: drug, allergy and interaction safety alerts',
            'Encounter priority and warnings from form rules',
            'Test-tree ordering and batch specimen collection',
            'One-screen admission and live bed board',
            'TeleICU workspace with live bedside camera',
          ],
        })}
      />

      <PageHero
        eyebrow="Emergency & Critical Care"
        title="The first minutes, on one screen"
        lead="CARE puts allergies and safety alerts first, then vitals, STAT orders and the working diagnosis, with a bed and a specialist review one click away."
        actions={
          <>
            <ButtonLink href="/contact" size="xl">
              Plan an emergency rollout
            </ButtonLink>
            <ButtonLink href="/solutions/teleicu" variant="outline" size="xl">
              See TeleICU
            </ButtonLink>
          </>
        }
        media={
          <DemoClip
            slug="ws-emergency"
            label="The CARE emergency workspace: allergies and safety alerts first, then vitals, STAT orders and the working diagnosis"
            priority
          />
        }
      />

      <Section tone="muted" aria-labelledby="problem-title">
        <SectionHeader
          eyebrow="The problem"
          title="Emergency care breaks at the seams"
          lead="Emergency departments and ICUs run on speed and handovers. General-purpose screens slow both down."
          titleId="problem-title"
        />
        <ProblemGrid items={problems} className="mt-12" />
      </Section>

      <Section aria-labelledby="how-title">
        <SectionHeader
          eyebrow="How CARE solves it"
          title="Built for the resuscitation bay and the ICU"
          lead="Each of these is a real screen in CARE 3.1, recorded on a demo facility."
          titleId="how-title"
        />
        <div className="mt-16 space-y-20 sm:space-y-28">
          <DemoFeature
            eyebrow="Emergency workspace"
            title="Safety first, then everything else"
            clip="ws-emergency"
            clipLabel="Emergency workspace in CARE"
            points={[
              'Allergies and safety alerts at the top',
              'Vitals, STAT orders and the working diagnosis below',
              'Composed in Workspace Studio for your department',
            ]}
            link={{
              href: '/releases/care-matcha#workspaces',
              label: 'See all workspaces',
            }}
          >
            The emergency team sees what could hurt the patient before they
            write a single order.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Detected issues"
            title="Interactions and allergy clashes, flagged where they matter"
            clip="detected-issues"
            clipLabel="Detected issues linked to a prescription in CARE"
            points={[
              'Drug, food, allergy, interaction and reaction categories',
              'Shown as alerts on the affected medications and referrals',
              'Mitigations and resolution on record',
            ]}
          >
            Safety alerts sit next to the orders they concern, so nothing slips
            through during a busy shift.
          </DemoFeature>
          <DemoFeature
            eyebrow="Rules on submit"
            title="Forms that raise the alarm"
            clip="questionnaire-actions"
            clipLabel="Questionnaire Actions setting priority and showing a warning on submit"
            points={[
              'Rules run when the form is submitted',
              'Set encounter priority and show messages',
              'Tag the patient or the encounter',
            ]}
          >
            Questionnaire Actions turn answers into action: a low saturation
            escalates the encounter, and a patient who has not fasted triggers a
            warning before surgery.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Diagnostics"
            title="STAT panels without the hunt"
            clip="diagnostics"
            clipLabel="Batch specimen collection for several tests in CARE"
            points={[
              'Tick a whole panel from the test tree',
              'See and cancel pending orders while ordering',
              'Collect specimens for many tests in one batch',
            ]}
            link={{
              href: '/solutions/diagnostics-pharmacy',
              label: 'Diagnostics and pharmacy',
            }}
          >
            Orders reach the lab together, and results come back to the same
            encounter.
          </DemoFeature>
          <DemoFeature
            eyebrow="Admission"
            title="From casualty to a bed in one form"
            clip="admission"
            clipLabel="One-screen admission in CARE"
            points={[
              'Encounter, bed, care team and billing account together',
              'Pick a free bed from the live bed board',
              'Land in the new inpatient encounter',
            ]}
            link={{
              href: '/solutions/hospital-management',
              label: 'Hospital management',
            }}
          >
            No re-registration and no phone calls to find a bed: the ward sees
            the admission as it happens.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="TeleICU"
            title="An intensivist for every ICU bed"
            clip="ws-teleicu"
            clipLabel="The TeleICU workspace with a live bedside camera"
            points={[
              'Live bedside camera with the monitor one click away',
              'Vitals and alerts down both sides',
              'Hub-and-spoke review across hospitals',
            ]}
            link={{ href: '/solutions/teleicu', label: 'Explore TeleICU' }}
          >
            The same CARE record powers 10BedICU, where specialist hubs support
            ICU units in smaller government hospitals.
          </DemoFeature>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="rules-title">
        <SectionHeader
          eyebrow="Questionnaire Actions"
          title="Rules your clinicians write once"
          lead="Examples of rules a facility can attach to its forms. No code: authors set the condition and the action in Questionnaire Studio."
          titleId="rules-title"
        />
        <RuleCards rules={rules} className="mt-12" />
      </Section>

      <Section aria-labelledby="workflow-title">
        <SectionHeader
          eyebrow="Workflow"
          title="Arrival to ICU, on one record"
          titleId="workflow-title"
        />
        <WorkflowSteps steps={workflow} className="mt-12" />
      </Section>

      <Section tone="muted" aria-labelledby="capabilities-title">
        <SectionHeader
          eyebrow="Capabilities"
          title="Everything the emergency and ICU teams use"
          titleId="capabilities-title"
        />
        <FeatureGrid columns={3} className="mt-12">
          {capabilities.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <FaqSection faqs={faqs} />

      <RelatedSolutions
        slugs={['teleicu', 'hospital-management', 'diagnostics-pharmacy']}
      />

      <CtaBand
        title="Bring emergency and critical care onto one record"
        lead="Talk to us about configuring the emergency workspace, triage rules and TeleICU review for your hospitals."
        primary={{ href: '/contact', label: 'Talk to us' }}
        secondary={{
          href: '/releases/care-matcha',
          label: 'See what is new in 3.1',
        }}
      />
    </main>
  )
}
