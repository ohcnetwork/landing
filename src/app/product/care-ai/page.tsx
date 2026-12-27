import type { Metadata } from 'next'

import { CareLinks, ScreenScene } from '@/components/product'
import {
  ButtonLink,
  CtaBand,
  MediaHero,
  PhotoBand,
  PhotoCards,
  Section,
  SectionHeader,
  TextPoints,
} from '@/components/site'
import { siteOpenGraph, siteTwitter } from '@/lib/share-metadata'
import { ChipList, FaqAccordion, JsonLd } from '../_components'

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

export default function CareAI() {
  return (
    <main>
      <JsonLd data={structuredData} />

      <MediaHero
        sources={[
          { src: '/product/ai/reel-960.mp4', media: '(max-width: 1024px)' },
          { src: '/product/ai/reel.mp4' },
        ]}
        poster="/product/ai/reel.webp"
        position="object-[70%_40%]"
        label="CARE AI in use: a doctor speaks while the AI scribe fills the outpatient vitals form, a palliative nurse records a voice note, and a nurse checks the scribe’s draft on a tablet at the bedside"
        eyebrow="CARE AI"
        title="AI drafts."
        accent="Clinicians decide."
        lead="AI inside the patient record. It listens, reads and summarises; the care team checks every line before CARE saves it."
        actions={
          <>
            <ButtonLink href="#on-the-ward" size="xl">
              See it at work
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="xl">
              Discuss CARE AI
            </ButtonLink>
          </>
        }
      >
        <CareLinks current="/product/care-ai" />
      </MediaHero>

      <Section spacing="compact" aria-labelledby="loop-title">
        <h2 id="loop-title" className="sr-only">
          How CARE AI works
        </h2>
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {loop.map((l, i) => (
            <li key={l.step} className="bg-background p-6 sm:p-8">
              <p className="font-mono text-sm text-primary tabular-nums">
                0{i + 1}
              </p>
              <p className="mt-3 text-2xl/8 font-semibold tracking-tight text-foreground">
                {l.step}
              </p>
              <p className="mt-2 text-sm/6 text-pretty text-muted-foreground">
                {l.text}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="on-the-ward" aria-labelledby="ward-title">
        <SectionHeader
          titleId="ward-title"
          eyebrow="In CARE 3.1"
          title="On the ward today, not in a lab."
        />
        <div className="mt-16 space-y-24 sm:mt-20 sm:space-y-32">
          <ScreenScene
            eyebrow="Filly, the AI scribe"
            title="Talk to the patient. The form fills itself."
            photo={{
              src: '/home/today/ramgarh-ai-scribe.webp',
              alt: 'A nurse checks the AI scribe’s draft on a tablet beside a patient',
            }}
            place="Sadar Hospital, Ramgarh, Jharkhand"
            clip={{
              slug: 'filly',
              label:
                'Filly, the CARE AI scribe, filling the structured fields of an open form from speech',
            }}
            points={[
              'Fills the structured fields of the open form',
              'Every field reviewed before saving',
              'Open-source plugin, from the App Store',
            ]}
          />
          <ScreenScene
            reverse
            eyebrow="Vision"
            title="Upload a paper report. The fields fill in."
            photo={{
              src: '/field/ramgarh-records-room.webp',
              alt: 'Hospital staff gathered around a computer in the records room',
            }}
            place="Records room, Sadar Hospital, Ramgarh"
            clip={{
              slug: 'ai-vision',
              label:
                'A photographed lab report turned into structured results in CARE, ready to review',
            }}
          >
            Lab reports and registration forms become structured results, each
            one checked before it is saved. Paper stops being typed twice.
          </ScreenScene>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="people-title">
        <SectionHeader
          titleId="people-title"
          eyebrow="Built for care teams"
          title="Different people need different help."
        />
        <PhotoCards
          columns={3}
          className="mt-12"
          cards={[
            {
              src: '/field/gh-consultation.webp',
              alt: 'A doctor in consultation with a patient',
              title: 'Doctors',
              text: `${teams[0].text} Care Ask answers questions about the chart; Doctor Summary briefs before the visit.`,
            },
            {
              src: '/home/today/arike-voice.webp',
              alt: 'A palliative care nurse records a voice note on a phone',
              title: 'Nurses',
              text: `${teams[1].text} Voice notes, handover charts and score calculators.`,
            },
            {
              src: '/field/hsc-tablet.webp',
              alt: 'A health worker enters a visit on a tablet at a health sub-centre',
              title: 'Field workers',
              text: `${teams[2].text}`,
            },
          ]}
        />
      </Section>

      <Section tone="ink" aria-labelledby="cap-title">
        <SectionHeader
          titleId="cap-title"
          eyebrow="What CARE AI does"
          title="From the scribe to safer prescribing."
          lead="Some ship today and the rest are on the roadmap below. All of them work on the same patient record, roles and audit trail."
        />
        <TextPoints
          columns={3}
          className="mt-12"
          items={capabilities.map((c) => ({
            title: c.title,
            text: c.category,
          }))}
        />
      </Section>

      <PhotoBand
        src="/home/today/jnims-imphal.webp"
        position="object-[60%_40%]"
        titleId="safety-title"
        eyebrow="Safety and governance"
        title="A person signs off. Every time."
        lead="CARE AI never writes to the record on its own. It shows its sources, follows each user’s role, and logs what it drafted and what was kept."
      >
        <ul className="mt-8 grid gap-x-6 gap-y-2 text-sm/6 text-foreground sm:grid-cols-2">
          {safety.map(([t]) => (
            <li key={t} className="border-t border-border pt-2">
              {t}
            </li>
          ))}
        </ul>
      </PhotoBand>

      <Section aria-labelledby="roadmap-title">
        <SectionHeader
          titleId="roadmap-title"
          eyebrow="Roadmap"
          title="From documentation relief to learning health systems."
        />
        <ol className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-8">
          {roadmap.map((r) => (
            <li key={r.title} className="border-t-2 border-primary pt-5">
              <p className="text-sm/6 font-semibold text-primary">
                {r.horizon}
              </p>
              <h3 className="mt-1 text-xl/7 font-semibold text-foreground">
                {r.title}
              </h3>
              <p className="mt-1 text-sm/6 text-muted-foreground">{r.text}</p>
              <ChipList className="mt-4" items={r.focus} />
            </li>
          ))}
        </ol>
        <div className="mt-20 grid gap-10 border-t border-border pt-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h3 className="text-2xl/8 font-semibold tracking-tight text-foreground">
              Open to partner AI.
            </h3>
            <p className="mt-3 text-base/7 text-muted-foreground">
              Scribe providers, Indian language models and research models plug
              in; CARE stays the record and the review screen.
            </p>
            <ButtonLink
              href="/build-on-care"
              variant="outline"
              className="mt-6"
            >
              Build on CARE
            </ButtonLink>
          </div>
          <TextPoints
            className="lg:col-span-8"
            items={integrations.map((i) => ({ title: i.title }))}
          />
        </div>
      </Section>

      <Section tone="muted" container="narrow" aria-labelledby="faq-title">
        <SectionHeader
          titleId="faq-title"
          eyebrow="FAQ"
          title="Questions about CARE AI"
        />
        <FaqAccordion className="mt-10" faqs={faqs} />
      </Section>

      <CtaBand
        eyebrow="AI for the healthcare commons"
        title="Give the time back to the bedside."
        lead="CARE gives AI the context, health workers the final say, and governments the record."
        primary={{ href: '/contact', label: 'Discuss CARE AI' }}
        secondary={{ href: '/product/care-core', label: 'Explore CARE Core' }}
      />
    </main>
  )
}
