import {
  Activity,
  BookOpenCheck,
  BrainCircuit,
  Calculator,
  ClipboardCheck,
  ClipboardList,
  Eye,
  FileSearch,
  FileSignature,
  FileText,
  GitBranch,
  HeartPulse,
  Hospital,
  Languages,
  Layers3,
  LayoutPanelTop,
  LockKeyhole,
  Mic2,
  Network,
  Pill,
  Route,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserRoundCheck,
  Users,
  type LucideIcon,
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
import { Badge } from '@/components/ui/badge'
import { Eyebrow, SubsectionTitle } from '@/components/ui/typography'
import { siteOpenGraph, siteTwitter } from '@/lib/share-metadata'
import { CheckList, ChipList, FaqAccordion, JsonLd } from '../_components'

export const metadata: Metadata = {
  title: 'CARE AI - Responsible AI on Trusted Healthcare Infrastructure',
  description:
    'CARE AI is the responsible AI layer for CARE Core: AI medical scribe, realtime voice scribe, voice EMR, form intelligence, clinical summaries, Care Ask doctor copilot, document AI, drug safety alerts, score calculators, and human-in-the-loop healthcare workflows.',
  keywords: [
    'CARE AI',
    'responsible AI healthcare',
    'AI medical scribe',
    'open source AI medical scribe',
    'Care Scribe',
    'realtime voice scribe',
    'voice EMR',
    'voice EHR',
    'clinical summarization',
    'doctor copilot',
    'Care Ask',
    'healthcare document AI',
    'medical document understanding',
    'AI discharge summary',
    'drug safety alerts',
    'AI score calculators',
    'FHIR AI',
    'AI for HMIS',
    'AI for hospital information systems',
    'human in the loop healthcare AI',
    'AI for public health programs',
  ],
  alternates: {
    canonical: '/product/care-ai',
  },
  openGraph: {
    ...siteOpenGraph,
    title: 'CARE AI - Responsible AI on Trusted Healthcare Infrastructure',
    description:
      'Assistive healthcare AI built on CARE Core: voice workflows, clinical summaries, document intelligence, care planning, safety alerts, and human-reviewed AI.',
    url: '/product/care-ai',
    images: [
      {
        url: '/videos/care-ai-hero-poster.jpg',
        width: 1600,
        height: 1226,
        alt: 'CARE AI and Care Scribe workflow concept',
      },
    ],
  },
  twitter: {
    ...siteTwitter,
    title: 'CARE AI - Responsible AI on Trusted Healthcare Infrastructure',
    description:
      'AI medical scribe, voice EMR, clinical summaries, document AI, safety alerts, and workflow intelligence on CARE Core.',
    images: ['/videos/care-ai-hero-poster.jpg'],
  },
}

const thesis = [
  'It should understand the patient record.',
  'It should respect clinical workflows.',
  'It should follow permissions and audit trails.',
  'It should help health workers, not replace them.',
]

const coreContext = [
  'Longitudinal patient records',
  'Clinical forms and submissions',
  'Encounter history',
  'Medications, allergies, vitals, labs, and observations',
  'Care plans, tasks, referrals, and follow-ups',
  'Facility and user context',
  'Role-based permissions',
  'Audit trails',
  'APIs and plugin architecture',
  'Standards-aligned data models',
]

const principles = [
  {
    title: 'Grounded in context',
    text: 'AI should use patient, encounter, facility, role, form, task, and workflow context from CARE Core.',
    icon: Layers3,
  },
  {
    title: 'Reviewed before saving',
    text: 'AI can listen, extract, summarize, suggest, calculate, and draft. The care team remains in control.',
    icon: ClipboardCheck,
  },
  {
    title: 'Traceable to sources',
    text: 'Summaries, handovers, care plans, and discharge drafts should point back to source information wherever possible.',
    icon: SearchCheck,
  },
  {
    title: 'Governed by roles',
    text: 'Doctors, nurses, field workers, administrators, volunteers, and researchers should not have the same AI permissions.',
    icon: LockKeyhole,
  },
  {
    title: 'Designed for safety',
    text: 'AI should reduce burden without reducing accountability, and every capability should be evaluated in real care settings.',
    icon: ShieldCheck,
  },
  {
    title: 'Recorded by CARE',
    text: 'Accepted AI output becomes part of the same auditable, standards-aligned health record where care is delivered.',
    icon: FileSignature,
  },
]

const capabilities = [
  {
    title: 'Care Scribe',
    category: 'AI medical scribe',
    text: 'Voice-based documentation assistance grounded in the patient record and the active CARE workflow.',
    points: [
      'Clinical notes and visit summaries',
      'Structured form filling',
      'Nursing and field visit documentation',
      'Review before saving',
      'Audit of generated and accepted content',
    ],
    icon: Mic2,
  },
  {
    title: 'Realtime Voice Scribe',
    category: 'Voice EMR',
    text: 'Realtime speech support that structures documentation while the consultation is happening.',
    points: [
      'Realtime transcription',
      'History, symptoms, examination, assessment, and plan detection',
      'Structured field suggestions',
      'Missing information prompts',
      'Clinician edit, approval, and save',
    ],
    icon: Languages,
  },
  {
    title: 'Vision for Patient Registration',
    category: 'Front-desk AI',
    text: 'Registration intelligence for cleaner patient records and lower manual data entry at the front door of care.',
    points: [
      'Extract details from forms, IDs, or documents',
      'Auto-fill registration fields',
      'Suggest possible duplicate records',
      'Flag missing or inconsistent information',
      'Attach source documents to the patient record',
    ],
    icon: Eye,
  },
  {
    title: 'Vision for Documentation',
    category: 'Healthcare document AI',
    text: 'Document understanding for scanned reports, prescriptions, referral letters, lab reports, and historical notes.',
    points: [
      'Read uploaded documents and images',
      'Extract key fields from reports',
      'Convert paper records into structured data',
      'Summarize referral letters',
      'Review extracted data before saving',
    ],
    icon: FileSearch,
  },
  {
    title: 'AI Summary on Records',
    category: 'Clinical summarization',
    text: 'Patient summaries that help care teams reach the right part of a long record faster.',
    points: [
      'One-line patient overview',
      'Recent visit summary',
      'Problem-oriented summary',
      'Medication and lab trend summaries',
      'Pending task and follow-up summaries',
    ],
    icon: FileText,
  },
  {
    title: 'Doctor Summary',
    category: 'Pre-encounter context',
    text: 'A concise view of the patient before the consultation begins, designed to reduce cognitive load.',
    points: [
      'Chief concern and relevant history',
      'Active problems and medications',
      'Allergies and recent labs',
      'Pending investigations',
      'Risk flags and follow-up needs',
    ],
    icon: Stethoscope,
  },
  {
    title: 'Care Ask',
    category: 'Doctor copilot',
    text: 'A doctor-facing copilot for patient-context questions and workflow support across the CARE record.',
    points: [
      'What changed since the last visit?',
      'Show recent abnormal labs',
      'Summarize the current admission',
      'List current medications',
      'Generate patient instructions from today’s plan',
    ],
    icon: BrainCircuit,
  },
  {
    title: 'Differential Diagnosis Support',
    category: 'Clinical reasoning support',
    text: 'Careful, clinician-led reasoning support for structured checklists, red flags, and missing history prompts.',
    points: [
      'Differential checklist generation',
      'Red-flag reminders',
      'Suggested examination questions',
      'Investigation prompts',
      'Consider, ask, check, and rule out suggestions',
    ],
    icon: Activity,
  },
  {
    title: 'Care Plan Generation',
    category: 'Actionable care plans',
    text: 'Draft care plans that can become tasks, reminders, referrals, follow-ups, and measurable continuity.',
    points: [
      'Problems and goals',
      'Medications and investigations',
      'Counseling and follow-up',
      'Referrals and home-care tasks',
      'Monitoring plans and caregiver instructions',
    ],
    icon: Route,
  },
  {
    title: 'AI-Powered Score Calculators',
    category: 'Clinical scoring',
    text: 'Score calculators connected to structured data and the escalation workflows that follow.',
    points: [
      'BMI, MEWS, NEWS2, and GCS',
      'Program-specific scores',
      'Palliative-care risk scores',
      'NCD risk scores',
      'Follow-up and escalation routing',
    ],
    icon: Calculator,
  },
  {
    title: 'Drug Safety Alerts',
    category: 'Medication safety',
    text: 'Relevant, explainable, severity-ranked prescribing alerts where medication decisions happen.',
    points: [
      'Allergy and interaction risks',
      'Duplicate therapy',
      'Contraindications and dose concerns',
      'Renal, hepatic, pregnancy, and age cautions',
      'Override with reason where appropriate',
    ],
    icon: Pill,
  },
  {
    title: 'Discharge Summary Builder',
    category: 'Continuity after discharge',
    text: 'Draft discharge summaries generated from the actual hospital timeline, then reviewed and signed.',
    points: [
      'Admission reason and diagnoses',
      'Procedures and clinical course',
      'Medication changes and lab trends',
      'Pending results',
      'Follow-up and referral notes',
    ],
    icon: FileSignature,
  },
  {
    title: 'Handover Chart',
    category: 'Care transitions',
    text: 'Structured handover notes for shifts, wards, teams, and high-risk transitions of care.',
    points: [
      'Patient status and current risks',
      'Pending labs and tasks',
      'Medication changes',
      'Escalation needs',
      'Nursing priorities and discharge readiness',
    ],
    icon: GitBranch,
  },
  {
    title: 'Care Form Builder Skill',
    category: 'Guideline to workflow',
    text: 'AI support for converting guidelines, PDFs, SOPs, and paper forms into draft CARE forms and workflows.',
    points: [
      'Form sections and field definitions',
      'Validations and conditional logic',
      'Terminology mappings',
      'Indicators and role-specific views',
      'Draft workflow structure',
    ],
    icon: ClipboardList,
  },
  {
    title: 'Care Form Enhancer',
    category: 'Learning workflows',
    text: 'Submission analysis that suggests how program forms can become clearer, faster, and more structured.',
    points: [
      'Frequently empty fields',
      'Confusing labels and duplicate fields',
      'Validation failures',
      'Long completion time and drop-off points',
      'Free-text patterns that should become structured fields',
    ],
    icon: Sparkles,
  },
]

const teams = [
  {
    title: 'For doctors',
    text: 'Spend less time searching and typing, and more time making decisions.',
    items: [
      'Care Scribe',
      'Realtime voice documentation',
      'Doctor Summary',
      'Care Ask',
      'Differential diagnosis support',
      'Drug safety alerts',
      'Discharge summary builder',
    ],
    icon: UserRoundCheck,
  },
  {
    title: 'For nurses',
    text: 'Document faster, coordinate better, and reduce handover risk.',
    items: [
      'Realtime nursing notes',
      'Handover charts',
      'Score calculators',
      'Pending task summaries',
      'Patient status summaries',
      'Ward-level documentation support',
    ],
    icon: HeartPulse,
  },
  {
    title: 'For field workers',
    text: 'Complete structured documentation with less typing and better local-language support.',
    items: [
      'Voice-native forms',
      'Home-visit summaries',
      'Follow-up prompts',
      'Risk flag suggestions',
      'Caregiver instruction drafts',
      'Local-language support',
    ],
    icon: Users,
  },
  {
    title: 'For hospitals',
    text: 'Improve documentation quality, discharge workflows, patient handovers, and medication safety.',
    items: [
      'Discharge summary builder',
      'Handover chart',
      'Drug safety alerts',
      'Doctor summaries',
      'Score calculators',
      'Documentation analytics',
    ],
    icon: Hospital,
  },
  {
    title: 'For public-health programs',
    text: 'Move from guidelines to better digital workflows and stronger program learning loops.',
    items: [
      'Care Form Builder Skill',
      'Care Form Enhancer',
      'Program workflow summaries',
      'Indicator extraction',
      'Submission quality review',
      'Field-level improvement suggestions',
    ],
    icon: Network,
  },
]

const integrations = [
  {
    title: 'External scribe providers',
    text: 'CARE can support voice-to-discrete-data integrations where a partner scribe transforms doctor-patient conversations into structured notes while CARE remains the patient-context layer and system of record.',
  },
  {
    title: 'Eka Scribe via V2DD-style integrations',
    text: 'A scribe partner can provide structured voice outputs, while CARE provides workflow context, review surfaces, final save, and auditability.',
  },
  {
    title: 'India AI models and AI Centers of Excellence',
    text: 'As Indian foundational models, local-language models, and healthcare AI research mature, CARE can provide the real-world health-system layer for responsible evaluation and use.',
  },
  {
    title: 'Research and government-approved AI models',
    text: 'Trusted partners can bring speech, vision, drug-safety, score-calculation, summarization, and program-specific models through plugin patterns.',
  },
]

const safety = [
  [
    'Human review',
    'AI-generated clinical content should be reviewed before becoming part of the medical record.',
  ],
  [
    'Source grounding',
    'Summaries, discharge notes, handovers, and care plans should link back to source records wherever possible.',
  ],
  [
    'Role-based access',
    'A doctor, nurse, volunteer, administrator, and researcher should not have the same AI capabilities or data access.',
  ],
  [
    'Audit trails',
    'Every AI interaction should log who used it, what context was used, what was generated, what was edited, and what was saved.',
  ],
  [
    'Clinical accountability',
    'AI supports the care team. It does not replace clinical responsibility.',
  ],
  [
    'Evaluation',
    'Every AI feature should be measured by workflow impact, safety, adoption, quality, and outcomes.',
  ],
]

const metrics = [
  'Documentation time saved',
  'Form completion rate',
  'Correction rate',
  'Data completeness',
  'Summary accuracy',
  'Discharge turnaround time',
  'Handover completeness',
  'Alert acceptance rate',
  'Override rate',
  'Clinician satisfaction',
  'Follow-up completion',
  'Safety incidents',
]

const roadmap = [
  {
    horizon: 'Horizon 1',
    title: 'Documentation relief',
    text: 'Reduce typing and improve structured capture.',
    focus: [
      'Care Scribe',
      'Realtime voice documentation',
      'Vision for documentation',
      'AI summaries',
      'Doctor Summary',
      'Discharge summary builder',
      'Handover chart',
    ],
  },
  {
    horizon: 'Horizon 2',
    title: 'Workflow intelligence',
    text: 'Make CARE workflows AI-assisted.',
    focus: [
      'Care Ask Doctor Copilot',
      'Care plan generation',
      'AI-powered score calculators',
      'Drug safety alerts',
      'Care Form Builder Skill',
      'Care Form Enhancer',
      'Vision for registration',
    ],
  },
  {
    horizon: 'Horizon 3',
    title: 'Learning health systems',
    text: 'Move from assistance to continuous improvement.',
    focus: [
      'Differential diagnosis support',
      'Program copilots',
      'Quality improvement analytics',
      'Risk stratification',
      'Operational intelligence',
      'AI evaluation infrastructure',
      'South-to-South reusable AI workflows',
    ],
  },
]

const difference = [
  ['Workflow-native', 'Embedded where care happens.'],
  ['Patient-aware', 'Grounded in CARE records.'],
  ['Human-reviewed', 'Designed for clinical accountability.'],
  ['Standards-aligned', 'Built on open healthcare data models.'],
  ['Audit-ready', 'Traceable and governable.'],
  ['Extensible', 'Ready for partner models and AI integrations.'],
  [
    'Public-good oriented',
    'Designed to strengthen open healthcare infrastructure.',
  ],
]

const faqs = [
  {
    question: 'What is CARE AI?',
    answer:
      'CARE AI is the assistive intelligence layer built on top of CARE Core. It brings AI-powered documentation, summarization, voice workflows, form intelligence, clinical context, care planning, safety alerts, and workflow support into the same open healthcare platform where care is delivered.',
  },
  {
    question: 'Is CARE AI an AI doctor?',
    answer:
      'No. CARE AI is not an AI doctor, autonomous diagnosis tool, or black-box product outside the clinical workflow. It drafts, extracts, summarizes, suggests, and calculates while humans review and decide.',
  },
  {
    question: 'What is the CARE AI principle?',
    answer:
      'AI drafts. Humans decide. CARE records. Systems learn. CARE AI is built around human review, clinical accountability, source grounding, role-based permissions, and audit trails.',
  },
  {
    question: 'What is Care Scribe?',
    answer:
      'Care Scribe helps doctors, nurses, and care teams convert speech and clinical conversations into structured documentation inside CARE. It is documentation assistance grounded in the patient record and active workflow.',
  },
  {
    question: 'How is CARE AI different from a standalone chatbot?',
    answer:
      'CARE AI starts with the health system. It uses CARE Core context such as patients, encounters, forms, roles, orders, medications, labs, care plans, tasks, audit trails, APIs, and standards-based data models.',
  },
  {
    question: 'Can external AI partners integrate with CARE AI?',
    answer:
      'Yes. CARE AI is designed as an open and extensible AI layer where trusted scribe providers, speech models, vision models, local-language models, drug-safety engines, score calculators, and research models can integrate safely into CARE workflows.',
  },
]

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'CARE AI - Responsible AI on Trusted Healthcare Infrastructure',
    url: 'https://ohc.network/product/care-ai',
    description:
      'CARE AI is responsible, assistive healthcare AI built on CARE Core for medical scribing, voice workflows, form intelligence, clinical summaries, document AI, care planning, drug safety, and workflow support.',
    isPartOf: {
      '@type': 'WebSite',
      name: 'Open Healthcare Network',
      url: 'https://ohc.network',
    },
    about: [
      { '@type': 'Thing', name: 'Responsible healthcare AI' },
      { '@type': 'Thing', name: 'AI medical scribe' },
      { '@type': 'Thing', name: 'Voice EMR' },
      { '@type': 'Thing', name: 'Clinical summarization' },
      { '@type': 'Thing', name: 'Healthcare document AI' },
      { '@type': 'Thing', name: 'Human-in-the-loop AI' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://ohc.network',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'CARE',
        item: 'https://ohc.network/product/care-core',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'CARE AI',
        item: 'https://ohc.network/product/care-ai',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'CARE AI',
    alternateName: [
      'Care Scribe',
      'CARE AI Medical Scribe',
      'CARE Voice EMR',
      'CARE Healthcare Workflow AI',
    ],
    applicationCategory: 'HealthApplication',
    operatingSystem: 'Web',
    url: 'https://ohc.network/product/care-ai',
    description:
      'CARE AI is the responsible AI layer for CARE Core, supporting AI medical scribe workflows, voice EMR documentation, clinical summaries, document understanding, care planning, drug safety alerts, score calculators, and human-in-the-loop healthcare workflows.',
    featureList: capabilities.map((capability) => capability.title),
    publisher: {
      '@type': 'Organization',
      name: 'Open Healthcare Network Foundation',
      url: 'https://ohc.network',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'CARE AI capabilities',
    itemListElement: capabilities.map((capability, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: capability.title,
      description: capability.text,
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  },
]

const loop = [
  {
    step: 'Context',
    text: 'CARE Core supplies patient, role, facility, workflow and record context.',
  },
  {
    step: 'Draft',
    text: 'AI listens, extracts, summarizes, suggests, calculates or prepares a draft.',
  },
  {
    step: 'Review',
    text: 'The care team edits, approves, rejects or asks for more evidence.',
  },
  {
    step: 'Record',
    text: 'Accepted output becomes auditable data inside CARE.',
  },
]

const shipped: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: 'Filly, the AI scribe',
    text: 'Talk to your patient. Filly fills the structured fields of the open form; you review, fix and save. Its plugin is open source, a reference for building on CARE.',
    icon: Mic2,
  },
  {
    title: 'Care Ask',
    text: 'A copilot on every encounter. Ask what changed, which labs were abnormal, or for today’s patient instructions.',
    icon: BrainCircuit,
  },
  {
    title: 'Care Widgets',
    text: 'AI cards inside the chart: a cited encounter brief, ranked risks, and scores like NEWS2.',
    icon: LayoutPanelTop,
  },
  {
    title: 'AI Discharge Summary',
    text: 'Drafted from the actual hospital stay, then reviewed and signed by the doctor.',
    icon: FileSignature,
  },
]

function Card({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={
        'flex flex-col rounded-xl border border-border bg-card p-6 text-card-foreground shadow-xs ' +
        (className ?? '')
      }
    >
      {children}
    </div>
  )
}

function IconTile({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="mb-5 flex size-10 items-center justify-center rounded-lg bg-primary-50 text-primary-800 ring-1 ring-primary-100 ring-inset">
      <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
    </div>
  )
}

export default function CareAI() {
  return (
    <main>
      <JsonLd data={structuredData} />

      <PageHero
        eyebrow="CARE AI"
        title="Responsible AI on trusted healthcare infrastructure."
        lead="CARE AI brings documentation, summarization, voice workflows, form intelligence, clinical context and safety support into the same open platform where care is delivered. AI drafts. Humans decide. CARE records."
        actions={
          <>
            <ButtonLink href="/contact" size="xl">
              Discuss CARE AI
            </ButtonLink>
            <ButtonLink href="/product/care-core" variant="outline" size="xl">
              Explore CARE Core
            </ButtonLink>
          </>
        }
        media={
          <DemoClip
            slug="filly"
            label="Filly, the CARE AI scribe, filling a consultation form from a doctor-patient conversation"
            priority
          />
        }
      />

      <Section aria-labelledby="health-system-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-5"
            titleId="health-system-title"
            eyebrow="Health system first"
            title="AI in healthcare should not sit outside the health system."
            lead="Most healthcare AI tools start with a model. CARE AI starts with the health system: patients, encounters, facilities, users, roles, forms, orders, labs, medications, referrals, care plans, tasks, audit trails, APIs and standards-based data models."
          />
          <ul className="grid gap-3 self-center lg:col-span-7">
            {thesis.map((line) => (
              <li
                key={line}
                className="rounded-xl border border-border bg-card p-5 text-lg/7 font-semibold text-foreground shadow-xs sm:p-6 sm:text-xl/8"
              >
                {line}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="primary-dark" aria-labelledby="principle-title">
        <SectionHeader
          titleId="principle-title"
          eyebrow="Our principle"
          title="AI drafts. Humans decide. CARE records. Systems learn."
          lead="CARE AI is not a standalone chatbot, an AI doctor, or a black-box tool outside the clinical workflow. It is a set of AI skills powered by CARE Core and designed for accountable care teams."
        />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {loop.map((item, index) => (
            <li
              key={item.step}
              className="rounded-xl border border-border bg-card p-6 shadow-xs"
            >
              <span className="font-mono text-sm font-semibold text-primary">
                0{index + 1}
              </span>
              <p className="mt-3 text-lg/7 font-semibold text-foreground">
                {item.step}
              </p>
              <p className="mt-2 text-sm/6 text-muted-foreground sm:text-base/7">
                {item.text}
              </p>
            </li>
          ))}
        </ol>
        <FeatureGrid columns={3} className="mt-12">
          {principles.map((principle) => (
            <FeatureCard
              key={principle.title}
              icon={principle.icon}
              title={principle.title}
            >
              {principle.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section id="now" tone="muted" aria-labelledby="now-title">
        <SectionHeader
          titleId="now-title"
          eyebrow="New in CARE 3.1"
          title="AI that works inside the clinical workflow."
          lead="On the patient’s record, inside the forms the care team already uses, with a person reviewing every value before it is saved."
        />
        <div className="mt-16">
          <DemoFeature
            eyebrow="Vision"
            title="Upload a report. The fields fill themselves."
            clip="ai-vision"
            clipLabel="CARE AI Vision extracting values from a lab report image into form fields"
            points={[
              'Lab reports become structured results, ready to review',
              'Photographed registration forms fill the patient’s details',
              'Every extracted value is checked before it is saved',
            ]}
          >
            Paper still arrives at every hospital. Vision reads it so staff
            don’t have to type it twice.
          </DemoFeature>
        </div>
        <FeatureGrid columns={2} className="mt-20 sm:mt-28">
          {shipped.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
        <div className="mt-10">
          <ButtonLink href="/releases/care-matcha" variant="outline">
            See CARE AI in the 3.1 release
          </ButtonLink>
        </div>
      </Section>

      <Section aria-labelledby="core-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-5"
            titleId="core-title"
            eyebrow="Powered by CARE Core"
            title="Workflow-aware, patient-aware, and accountable."
            lead="A doctor opening an encounter needs different AI support from a nurse preparing a handover, a field worker completing a home visit, a registration staff member scanning documents, or a program manager improving a clinical form. CARE AI is designed for that reality."
          />
          <div className="self-center rounded-2xl border border-border bg-soft-background p-6 sm:p-8 lg:col-span-7">
            <p className="text-base/7 font-semibold text-foreground">
              The context CARE AI works from
            </p>
            <CheckList className="mt-4" columns={2} items={coreContext} />
          </div>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="capabilities-title">
        <SectionHeader
          titleId="capabilities-title"
          eyebrow="CARE AI capabilities"
          title="From AI medical scribe to learning clinical workflows."
          lead="CARE AI is a capability layer, not one feature. Each skill is meant to reduce burden, improve structured data capture, surface relevant patient context, and make workflows easier to complete."
        />
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {capabilities.map((capability) => (
            <Card key={capability.title}>
              <IconTile icon={capability.icon} />
              <Eyebrow className="text-sm">{capability.category}</Eyebrow>
              <SubsectionTitle className="mt-1 text-lg/7 sm:text-xl/8">
                {capability.title}
              </SubsectionTitle>
              <p className="mt-2 text-sm/6 text-pretty text-muted-foreground sm:text-base/7">
                {capability.text}
              </p>
              <CheckList
                className="mt-5 gap-y-2 border-t border-border pt-5 [&_li]:text-sm/6"
                items={capability.points}
              />
            </Card>
          ))}
        </div>
      </Section>

      <Section aria-labelledby="teams-title">
        <SectionHeader
          titleId="teams-title"
          eyebrow="Built for care teams"
          title="Different teams need different intelligence."
          lead="CARE AI is designed for doctors, nurses, field workers, hospitals, public-health programs and implementation partners who need AI that is practical, responsible and grounded in real health-system data."
        />
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {teams.map((team) => (
            <Card key={team.title}>
              <IconTile icon={team.icon} />
              <SubsectionTitle className="text-lg/7 sm:text-xl/8">
                {team.title}
              </SubsectionTitle>
              <p className="mt-2 text-sm/6 text-pretty text-muted-foreground sm:text-base/7">
                {team.text}
              </p>
              <ChipList
                className="mt-5 [&_li]:bg-soft-background [&_li]:text-sm/5 [&_li]:shadow-none"
                items={team.items}
              />
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="partners-title">
        <SectionHeader
          titleId="partners-title"
          eyebrow="Open and extensible"
          title="CARE can be the trusted substrate for partner AI."
          lead="Not every AI capability needs to be built by OHC Foundation. CARE should make it possible for trusted AI partners, research institutions, public-sector AI initiatives and local model providers to integrate safely into healthcare workflows."
          actions={
            <ButtonLink href="/build-on-care" variant="outline">
              Build on CARE
            </ButtonLink>
          }
        />
        <FeatureGrid columns={2} className="mt-12">
          {integrations.map((item) => (
            <FeatureCard key={item.title} title={item.title}>
              {item.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section aria-labelledby="safety-title">
        <SectionHeader
          titleId="safety-title"
          eyebrow="Safety and governance"
          title="Healthcare AI must be designed for trust."
          lead="CARE AI follows a safety-first posture: source grounding, human review, role-based access, audit trails, clinical accountability and real-world evaluation."
        />
        <FeatureGrid columns={3} className="mt-12">
          {safety.map(([title, text]) => (
            <FeatureCard key={title} icon={ShieldCheck} title={title}>
              {text}
            </FeatureCard>
          ))}
        </FeatureGrid>
        <div className="mt-12 rounded-2xl border border-border bg-soft-background p-6 sm:p-8">
          <h3 className="text-base/7 font-semibold text-foreground sm:text-lg/7">
            Useful evaluation metrics
          </h3>
          <ChipList className="mt-4" items={metrics} />
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="roadmap-title">
        <SectionHeader
          titleId="roadmap-title"
          eyebrow="Roadmap"
          title="From documentation relief to learning health systems."
        />
        <ol className="mt-12 grid gap-4 sm:gap-6 lg:grid-cols-3">
          {roadmap.map((stage) => (
            <li key={stage.horizon}>
              <Card className="h-full">
                <Badge variant="primary" className="self-start">
                  {stage.horizon}
                </Badge>
                <SubsectionTitle className="mt-4 text-xl/8">
                  {stage.title}
                </SubsectionTitle>
                <p className="mt-2 text-sm/6 text-muted-foreground sm:text-base/7">
                  {stage.text}
                </p>
                <CheckList
                  className="mt-5 gap-y-2 border-t border-border pt-5 [&_li]:text-sm/6"
                  items={stage.focus}
                />
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      <Section aria-labelledby="difference-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-5"
            titleId="difference-title"
            eyebrow="The CARE AI difference"
            title="A safer, faster interface to trusted healthcare infrastructure."
            lead="The goal is not to make health workers depend on another black-box product. It is to give them a smarter interface to open, accountable infrastructure."
          />
          <dl className="grid gap-px self-center overflow-hidden rounded-2xl bg-border ring-1 ring-border sm:grid-cols-2 lg:col-span-7">
            {difference.map(([title, text]) => (
              <div key={title} className="bg-card p-6 last:odd:sm:col-span-2">
                <dt className="flex items-center gap-2 text-base/7 font-semibold text-foreground">
                  <BookOpenCheck
                    className="size-4 text-primary"
                    aria-hidden="true"
                  />
                  {title}
                </dt>
                <dd className="mt-1 text-sm/6 text-muted-foreground sm:text-base/7">
                  {text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section
        id="faq"
        tone="muted"
        container="narrow"
        aria-labelledby="faq-title"
      >
        <SectionHeader
          titleId="faq-title"
          eyebrow="FAQ"
          title="Questions about CARE AI"
        />
        <FaqAccordion className="mt-10" faqs={faqs} />
      </Section>

      <CtaBand
        eyebrow="AI for the healthcare commons"
        title="CARE AI is responsible AI on trusted healthcare infrastructure."
        lead="CARE Core gives AI the context. CARE AI gives health workers the interface. Human review keeps care accountable. Open infrastructure makes it reusable."
        primary={{ href: '/contact', label: 'Discuss CARE AI' }}
        secondary={{ href: '/product/care-core', label: 'Explore CARE Core' }}
      />
    </main>
  )
}
