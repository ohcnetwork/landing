import {
  BarChart3,
  BrainCircuit,
  ClipboardCheck,
  ClipboardList,
  FileText,
  HandHeart,
  Home,
  Languages,
  Network,
  Route,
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
  StatBand,
} from '@/components/site'
import {
  siteOpenGraph,
  siteShareImage,
  siteTwitter,
} from '@/lib/share-metadata'
import { headline, keralaGrid } from '@/lib/stats'
import {
  CheckList,
  ChipList,
  FaqSection,
  freeFaq,
  JsonLd,
  ProblemGrid,
  RelatedSolutions,
  solutionJsonLd,
  WorkflowSteps,
} from '../_components/blocks'

export const metadata: Metadata = {
  title:
    'CARE Home Care Grid - Free Open Source Palliative and Home Care Software',
  description: `CARE Home Care Grid is free, open-source software for palliative and home-based care: patient registry, home-visit forms, care teams, referrals between facilities and teams, follow-ups and dashboards. Kerala’s grid serves ${keralaGrid.patients} registered patients.`,
  keywords: [
    'CARE palliative care',
    'CARE Home Care Grid',
    'open source palliative care platform',
    'home-based care software',
    'community-based palliative care',
    'palliative care patient registry',
    'palliative care dashboard',
    'palliative care volunteer coordination',
    'Kerala Palliative Care Grid',
    'Kerala CARE',
    'digital public infrastructure healthcare',
    'FHIR palliative care',
    'home visit workflow software',
    'community health worker software',
    'free palliative care software',
    'home care software',
    'home health care software',
    'open source home care EMR',
    'palliative care EMR',
    'community nursing software',
  ],
  alternates: {
    canonical: '/solutions/palliative-care',
  },
  openGraph: {
    ...siteOpenGraph,
    title: 'CARE Home Care Grid - Open Palliative Care Infrastructure',
    description:
      'A CARE-powered operating layer for home-based and community-based palliative care: visits, care teams, referrals and follow-ups.',
    url: '/solutions/palliative-care',
    images: [siteShareImage],
  },
  twitter: {
    ...siteTwitter,
    title: 'CARE Home Care Grid - Open Palliative Care Infrastructure',
    description:
      'Coordinate vulnerable patients, home visits, care teams, referrals, follow-ups and dashboards with CARE.',
    images: [siteShareImage.url],
  },
}

const problems = [
  {
    title: 'Care happens away from facilities',
    text: 'Most palliative care is delivered at home, by nurses, volunteers and families, far from any hospital system.',
  },
  {
    title: 'Many hands, no shared record',
    text: 'Field workers, NGOs, primary care and hospitals each hold a piece of the patient’s story.',
  },
  {
    title: 'Follow-ups slip',
    text: 'Without a visit queue and an owner for the next action, overdue patients go unnoticed.',
  },
  {
    title: 'Programmes fly blind',
    text: 'Coverage, workload and gaps are hard to see across wards, districts and the state.',
  },
]

const workflowSteps = [
  { title: 'Identify', text: 'Find patients who need continuous support.' },
  { title: 'Register', text: 'Create a shared record with local context.' },
  {
    title: 'Assess',
    text: 'Capture clinical, functional and social needs.',
  },
  { title: 'Assign', text: 'Link the patient to a care team and facility.' },
  { title: 'Visit', text: 'Document home care at the point of service.' },
  { title: 'Follow up', text: 'Schedule the next action and owner.' },
  {
    title: 'Escalate',
    text: 'Refer for medical review, specialist care or supplies.',
  },
  { title: 'Monitor', text: 'See coverage, gaps and programme quality.' },
]

const capabilityGroups = [
  {
    icon: ClipboardList,
    title: 'Patient registry',
    text: 'A shared registry for vulnerable patients, families, caregivers, addresses, facility linkage, care needs, risk status and local body mapping.',
  },
  {
    icon: Home,
    title: 'Home visit workflows',
    text: 'Mobile-first visit lists, vitals, symptoms, nursing needs, medicine needs, caregiver concerns, notes and next visit dates.',
  },
  {
    icon: Network,
    title: 'Care-team coordination',
    text: 'Assign field workers, nurses, doctors, volunteers, NGOs, facilities and follow-up owners without losing accountability.',
  },
  {
    icon: FileText,
    title: 'Structured records',
    text: 'Every visit, assessment, referral, note, follow-up and care plan becomes part of the longitudinal CARE record.',
  },
  {
    icon: BarChart3,
    title: 'Dashboards and coverage',
    text: 'Track registered patients, overdue visits, high-risk patients, referral status, workload, district coverage and gaps.',
  },
  {
    icon: HandHeart,
    title: 'Volunteer and NGO coordination',
    text: 'Registration, role mapping, training status, patient assignment and activity tracking alongside care teams.',
  },
  {
    icon: Route,
    title: 'Referral and escalation',
    text: 'Move from home care to doctor review, facility referral, specialist palliative care or teleconsultation when risk increases.',
  },
  {
    icon: ClipboardCheck,
    title: 'Care planning',
    text: 'Turn problems, goals, interventions, home-care tasks, follow-up schedules and caregiver instructions into action.',
  },
]

const differentiators = [
  'Open-source and public-good oriented',
  'Built on CARE Core, not a one-off app',
  'FHIR-aligned structured patient records',
  'Mobile-first frontline workflows',
  'Designed for government and voluntary-sector networks',
  'Dashboards for live programme visibility',
  'Role-based access and audit trails',
  'Ready for AI-assisted documentation and summaries',
]

const implementationSteps = [
  {
    title: 'Map the care model',
    text: 'Patient identification, field teams, facilities, NGOs, referral routes, home-visit forms, training and reporting needs.',
  },
  {
    title: 'Pilot one geography',
    text: 'Configure forms, dashboards, roles, visit workflows and support processes in one district or programme area.',
  },
  {
    title: 'Train by role',
    text: 'Field workers, nurses, doctors, volunteers, facility admins, coordinators and programme teams, each with workflow-specific training.',
  },
  {
    title: 'Scale with playbooks',
    text: 'Reuse deployment checklists, training packs, dashboard packs, data-quality reviews, support models and governance rhythms.',
  },
]

const aiUseCases = [
  {
    icon: Languages,
    title: 'Voice-native visit notes',
    text: 'Help nurses and field teams document in local languages, with review before saving.',
  },
  {
    icon: BrainCircuit,
    title: 'Patient summaries',
    text: 'Summarise long histories, recent visits, open tasks and follow-up needs before a home visit.',
  },
  {
    icon: ClipboardCheck,
    title: 'Follow-up drafts',
    text: 'Draft care plans, caregiver instructions, referral summaries and next-step checklists.',
  },
]

const programmes = [
  'Palliative care',
  'Elderly care',
  'NCD follow-up',
  'Oncology follow-up',
  'Post-discharge monitoring',
  'Disability care',
  'Rehabilitation',
]

const outcomeGroups = [
  {
    title: 'Coverage',
    text: 'Registered patients, assigned teams, local body coverage.',
  },
  {
    title: 'Continuity',
    text: 'Visits completed, overdue patients, follow-up closure.',
  },
  {
    title: 'Quality',
    text: 'Documentation completeness, referral completion, review time.',
  },
  {
    title: 'Equity',
    text: 'Coverage gaps across geographies and vulnerable groups.',
  },
]

const faqs = [
  freeFaq('CARE Home Care Grid', 'palliative and home care software'),
  {
    question: 'What is CARE Home Care Grid?',
    answer:
      'CARE Home Care Grid is the CARE-powered operating layer for home-based and community-based care programmes. It supports patient registration, care-team assignment, home visits, structured documentation, follow-ups, referrals, dashboards and programme visibility.',
  },
  {
    question: 'Is CARE only for palliative care?',
    answer:
      'No. The same CARE Core primitives can support palliative care, elderly care, NCD follow-up, post-discharge follow-up, oncology follow-up, disability and rehabilitation programmes, and other longitudinal community-care workflows.',
  },
  {
    question: 'What did CARE 3.1 add for home-based care?',
    answer:
      'CARE 3.1 added referrals between facilities, teams and organisations with their own conversation thread, Questionnaire Studio for building visit forms visually, saved drafts and amend for forms, copy-last-response and text templates, forms for facilities, locations and devices, and tags that expire on their own.',
  },
  {
    question: 'How does CARE support field teams?',
    answer:
      'CARE gives field teams mobile-first workflows for visit lists, assessments, notes, symptoms, vitals, medicine needs, caregiver concerns, follow-up dates and escalation requests, while keeping the record connected to facilities and programme dashboards.',
  },
  {
    question: 'How is Kerala relevant to this page?',
    answer:
      'Kerala is the reference deployment that shows the model at population scale. The page focuses on CARE as reusable infrastructure, with Kerala as proof that home-based care can be coordinated through a shared digital grid.',
  },
  {
    question: 'Can implementation partners deploy a Home Care Grid?',
    answer:
      'Yes. CARE provides the open core, workflows, APIs, forms, roles, dashboards and implementation patterns. Partners can localise the care model, train users, integrate local systems and contribute improvements back to the shared core.',
  },
]

export default function PalliativeCare() {
  return (
    <main>
      <JsonLd
        data={solutionJsonLd({
          keywords: metadata.keywords,
          category: 'Home and Palliative Care',
          name: 'CARE Home Care Grid',
          path: '/solutions/palliative-care',
          description:
            'CARE Home Care Grid supports palliative and home-based care programmes with patient registration, home visits, care-team coordination, referrals, dashboards, structured records and AI-ready workflows.',
          features: [
            'Palliative care patient registry',
            'Home visit forms built in Questionnaire Studio',
            'Care-team and volunteer coordination',
            'Referrals between facilities, teams and organisations',
            'Follow-up management and drafts',
            'Programme dashboards and coverage monitoring',
            'FHIR-aligned structured records',
          ],
        })}
      />

      <PageHero
        eyebrow="CARE Home Care Grid"
        title="Care is local. Coordination is statewide."
        lead="CARE powers palliative and home-based care grids that help health systems know every vulnerable patient, coordinate local care teams, document home visits, track follow-ups and see coverage across communities."
        actions={
          <>
            <ButtonLink href="/contact" size="xl">
              Build a Home Care Grid
            </ButtonLink>
            <ButtonLink href="/product/care-core" variant="outline" size="xl">
              Explore CARE Core
            </ButtonLink>
          </>
        }
        media={
          <DemoClip
            slug="referrals"
            label="Creating a referral between care teams in CARE, with the conversation attached"
            priority
          />
        }
      />

      <Section spacing="compact" aria-labelledby="proof-title">
        <SectionHeader
          eyebrow="Reference deployment"
          title="Tested at population scale in Kerala"
          lead="Kerala’s palliative-care grid runs on CARE across patients, home visits, care teams, voluntary organisations, public facilities and programme dashboards."
          titleId="proof-title"
        />
        <StatBand
          className="mt-10"
          stats={[
            { value: keralaGrid.patients, label: 'Registered patients' },
            {
              value: keralaGrid.homeVisits,
              label: 'Home-care visits recorded',
            },
            { value: '1,300+', label: 'Primary care centres' },
            { value: keralaGrid.users, label: 'Care-team users' },
          ]}
        />
        <p className="mt-4 text-sm/6 text-muted-foreground">
          Kerala Palliative Care on metrics.ohc.network, {headline.date}. The
          grid also involves 1,300+ NGOs and care organisations.
        </p>
      </Section>

      <Section tone="muted" aria-labelledby="problem-title">
        <SectionHeader
          eyebrow="The problem"
          title="Home-based care is a coordination problem"
          lead="Palliative care happens through relationships over time: patients, caregivers, volunteers, nurses, doctors, facilities, NGOs and programme teams working together."
          titleId="problem-title"
        />
        <ProblemGrid items={problems} className="mt-12" />
      </Section>

      <Section aria-labelledby="how-title">
        <SectionHeader
          eyebrow="How CARE solves it"
          title="One record around every patient, wherever care happens"
          lead="CARE 3.1 brought referrals, form building and faster form filling to the home-care grid. These are real screens on a demo facility."
          titleId="how-title"
        />
        <div className="mt-16 space-y-20 sm:space-y-28">
          <DemoFeature
            eyebrow="Referrals"
            title="Hand off care with the full story"
            clip="referrals"
            clipLabel="A referral between facilities in CARE with shared records"
            points={[
              'Refer to another facility, team or organisation',
              'Share selected records and attach a referral form',
              'Converse, respond and link an appointment',
            ]}
          >
            When a home-care nurse escalates to a doctor or a hospital, the
            receiving team sees the history instead of a paper slip.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Home-visit forms"
            title="Document the visit at the bedside"
            clip="form-filling"
            clipLabel="Filling a CARE form by copying the last response"
            points={[
              'Copy the last response and change only what is new',
              'Drafts keep answers when the visit is interrupted',
              'Amend a submitted form; the original stays on record',
            ]}
          >
            Visit forms are quick to fill on a phone, and nothing is lost when
            the network drops or the caregiver needs attention.
          </DemoFeature>
          <DemoFeature
            eyebrow="Forms for anything"
            title="Build the forms your programme needs"
            clip="questionnaire-studio"
            clipLabel="Designing a form visually in CARE Questionnaire Studio"
            points={[
              'Questionnaire Studio: drag questions, set conditions, preview live',
              'Text templates for the notes nurses write every day',
              'Forms for facilities, locations and devices, not only patients',
            ]}
          >
            Programme teams design assessment, symptom and caregiver forms
            without developer help, and version them over time.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Care teams"
            title="Every patient has a team and a next step"
            clip="questionnaire-actions"
            clipLabel="Questionnaire Actions running rules when a form is submitted"
            points={[
              'Care teams assigned on each encounter',
              'Form rules tag patients and raise priority on submit',
              'Tags that expire drop off on their own',
            ]}
          >
            Questionnaire Actions turn a visit form into follow-up work, so a
            worsening symptom score flags the patient for review.
          </DemoFeature>
        </div>
      </Section>

      <Section tone="primary-dark" aria-labelledby="workflow-title">
        <SectionHeader
          eyebrow="A care grid around every patient"
          title="From first identification to the next safe follow-up"
          lead="Who needs help, who is responsible, what happened at the visit, what must happen next, and where the system is falling behind."
          titleId="workflow-title"
        />
        <WorkflowSteps steps={workflowSteps} className="mt-12" />
      </Section>

      <Section aria-labelledby="capabilities-title">
        <SectionHeader
          eyebrow="Capabilities"
          title="The pieces a home-care network actually needs"
          lead="CARE turns home visits into structured continuity of care: records, teams, visits, referrals, tasks, dashboards and improvement loops."
          titleId="capabilities-title"
        />
        <FeatureGrid columns={4} className="mt-12">
          {capabilityGroups.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section tone="muted" aria-labelledby="core-title">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader
              eyebrow="Built on CARE Core"
              title="Reusable infrastructure, not a one-off palliative module"
              lead="The same patient may move between home care, primary care, hospitals, pharmacy, diagnostics, TeleICU and follow-up. CARE keeps those workflows connected on one open foundation."
              titleId="core-title"
            />
          </div>
          <CheckList items={differentiators} className="self-center" />
        </div>
      </Section>

      <Section aria-labelledby="implementation-title">
        <SectionHeader
          eyebrow="Implementation model"
          title="Pilot a district. Train the network. Scale the grid."
          lead="Deployments begin with a focused geography and expand through repeatable workflows, training packs, dashboards and data-quality routines."
          titleId="implementation-title"
        />
        <WorkflowSteps steps={implementationSteps} className="mt-12" />
      </Section>

      <Section tone="muted" aria-labelledby="ai-title">
        <SectionHeader
          eyebrow="CARE AI for home care"
          title="Less documentation burden, the same accountability"
          lead="AI belongs inside the care workflow, on top of trusted records, roles, forms and audit trails. AI drafts, humans decide."
          titleId="ai-title"
        />
        <FeatureGrid columns={3} className="mt-12">
          {aiUseCases.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section aria-labelledby="replication-title">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader
              eyebrow="One reference model"
              title="Many care programmes"
              lead="The home-care architecture supports any programme that depends on continuity outside the facility."
              titleId="replication-title"
            />
            <ChipList items={programmes} label="Programmes" className="mt-8" />
          </div>
          <div>
            <h3 className="text-xl/8 font-semibold text-foreground sm:text-2xl/9">
              Measure continuity, not just registrations
            </h3>
            <dl className="mt-6 divide-y divide-border rounded-xl border border-border bg-card shadow-xs">
              {outcomeGroups.map((item) => (
                <div key={item.title} className="px-5 py-4">
                  <dt className="text-base/7 font-semibold text-foreground">
                    {item.title}
                  </dt>
                  <dd className="text-sm/6 text-muted-foreground">
                    {item.text}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <FaqSection faqs={faqs} tone="muted" />

      <RelatedSolutions
        tone="default"
        slugs={['mother-child-health', 'care-clinics', 'hospital-management']}
      />

      <CtaBand
        title="Build a care grid for every vulnerable patient"
        lead="CARE helps health systems move from fragmented home-visit programmes to coordinated, measurable and compassionate care networks."
        primary={{ href: '/contact', label: 'Start a deployment conversation' }}
        secondary={{ href: '/product/care-ai', label: 'Explore CARE AI' }}
      />
    </main>
  )
}
