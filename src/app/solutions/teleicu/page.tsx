import {
  Activity,
  Bed,
  Camera,
  ClipboardCheck,
  Cpu,
  FileText,
  GraduationCap,
  HeartPulse,
  Hospital,
  MapPin,
  Network,
  PlayCircle,
  Stethoscope,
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
  StatBand,
} from '@/components/site'
import { siteOpenGraph, siteTwitter } from '@/lib/share-metadata'
import {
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
  title: 'CARE TeleICU - Free Open Source Tele-ICU Software',
  description:
    'CARE TeleICU is free, open-source tele-ICU software for hub-and-spoke critical care networks: a TeleICU workspace with the live bedside camera and monitor, emergency workspace, safety alerts, full-screen encounters, ICU protocols and training, behind 216 10BedICU units.',
  keywords: [
    'TeleICU',
    'CARE TeleICU',
    '10BedICU',
    'remote ICU monitoring',
    'critical care infrastructure',
    'hub and spoke TeleICU',
    'open source TeleICU EMR',
    'CARE EMR',
    'government hospital ICU',
    'ONVIF healthcare',
    'ICU protocols',
    'critical care training',
    'rural critical care',
    'digital public goods healthcare',
    'free TeleICU software',
    'open source tele-ICU',
    'tele critical care software',
    'remote ICU software',
    'eICU software',
    'rural ICU network',
  ],
  alternates: {
    canonical: '/solutions/teleicu',
  },
  openGraph: {
    ...siteOpenGraph,
    title: 'CARE TeleICU - Open Critical Care Infrastructure',
    description:
      'A CARE-powered TeleICU model for 10-bed ICUs, specialist hubs, live bedside camera review, protocols, training and critical care documentation.',
    url: '/solutions/teleicu',
    images: [
      {
        url: '/logos/10bedicu.png',
        width: 500,
        height: 500,
        alt: '10BedICU logo',
      },
    ],
  },
  twitter: {
    ...siteTwitter,
    title: 'CARE TeleICU - Open Critical Care Infrastructure',
    description:
      'Hub-and-spoke critical care networks powered by CARE: live bedside camera, TeleICU workspace, protocols and training.',
    images: ['/logos/10bedicu.png'],
  },
}

const problems = [
  {
    title: 'Intensivists are scarce',
    text: 'Specialist critical-care teams sit in medical colleges and cities, far from the district hospitals where patients first arrive.',
  },
  {
    title: 'Transfers cost time',
    text: 'Moving every critically ill patient to a distant centre loses hours and strains families and ambulances.',
  },
  {
    title: 'A video call is not a review',
    text: 'Remote specialists need the vitals, orders, notes and bedside view together, not a camera feed on its own.',
  },
]

const modelLayers = [
  {
    icon: Hospital,
    title: 'Government hospital spoke',
    text: 'A 10-bed ICU unit inside a secondary government hospital, close to patients who would otherwise travel for critical care.',
  },
  {
    icon: Network,
    title: 'Specialist TeleICU hub',
    text: 'Medical college or specialist hub teams support several spoke hospitals through remote review, structured rounds, escalation and mentoring.',
  },
  {
    icon: Cpu,
    title: 'CARE technology platform',
    text: 'CARE brings the ICU record, patient timeline, orders, notes, rounds, forms, camera context and reporting into one open clinical platform.',
  },
]

const operatingSystem = [
  {
    icon: Bed,
    title: 'ICU equipment',
    text: 'Beds, monitors, ventilators, oxygen support and bedside infrastructure give each unit its physical base.',
  },
  {
    icon: Camera,
    title: 'TeleICU video and devices',
    text: 'Camera and bedside signals let specialists see context, review patients and guide spoke teams remotely.',
  },
  {
    icon: FileText,
    title: 'CARE EMR workflows',
    text: 'Rounds, notes, investigations, vitals, clinical forms, orders and handover stay attached to the patient timeline.',
  },
  {
    icon: ClipboardCheck,
    title: 'ICU protocols',
    text: 'Standard clinical protocols make care more consistent and give teams a shared operating model.',
  },
  {
    icon: GraduationCap,
    title: 'Training programmes',
    text: 'Clinical teams train on ICU practice, equipment handling, TeleICU workflows and CARE.',
  },
  {
    icon: Users,
    title: 'Community participation',
    text: 'Local governance and Rogi Kalyan Samithi-style participation support adoption, accountability and sustainability.',
  },
]

const workflow = [
  {
    title: 'Admit at the spoke',
    text: 'The local team admits the patient to an ICU bed on one screen and starts the encounter.',
  },
  {
    title: 'Monitor at the bedside',
    text: 'Vitals, intake and output, and forms are charted on the ward round workspace.',
  },
  {
    title: 'Review from the hub',
    text: 'The intensivist opens the TeleICU workspace: live camera, monitor, vitals and alerts together.',
  },
  {
    title: 'Escalate and act',
    text: 'Form rules raise priority and show warnings; orders and notes go onto the same record.',
  },
]

const outcomes = [
  {
    icon: Stethoscope,
    title: 'Specialist reach without moving every patient',
    text: 'Hub teams support several district and smaller hospitals while local teams remain the point of care.',
  },
  {
    icon: HeartPulse,
    title: 'Structured critical-care records',
    text: 'Remote reviews, ICU notes, observations, orders and escalation stay in the same clinical record.',
  },
  {
    icon: Activity,
    title: 'A quality improvement loop',
    text: 'Consistent documentation, protocols and dashboards make training, supervision and review easier.',
  },
]

const states = [
  'Karnataka',
  'Manipur',
  'Meghalaya',
  'Sikkim',
  'Nagaland',
  'Assam',
  'Puducherry',
  'Jharkhand',
  'Andhra Pradesh',
  'Telangana',
]

const launchMilestones = [
  ['May 2022', 'Manipur'],
  ['Nov 2022', 'Karnataka'],
  ['Jan 2023', 'Nagaland'],
  ['Jun 2023', 'Assam'],
  ['Dec 2023', 'Meghalaya'],
  ['Feb 2024', 'Puducherry'],
  ['Mar 2024', 'Sikkim'],
]

const faqs = [
  freeFaq('CARE TeleICU', 'tele-ICU and critical care software'),
  {
    question: 'What is CARE TeleICU?',
    answer:
      'CARE TeleICU is a hub-and-spoke critical care workflow built on CARE. It connects ICU spoke hospitals with specialist hubs through CARE EMR documentation, a TeleICU workspace with the live bedside camera and monitor, ICU protocols, training, dashboards and escalation workflows.',
  },
  {
    question: 'What does the TeleICU workspace show?',
    answer:
      'In CARE 3.1 the TeleICU workspace puts a live bedside camera at the centre, with the monitor one click away and vitals and alerts down both sides. It is built in Workspace Studio, so each deployment can adjust the widgets it shows.',
  },
  {
    question: 'How is CARE used in the 10BedICU model?',
    answer:
      '10BedICU uses CARE as the technology platform for ICU documentation, TeleICU workflows, patient timelines, forms, rounds, notes, reporting and remote specialist review, alongside equipment, protocols, training and community participation.',
  },
  {
    question: 'Can TeleICU be deployed outside the 10BedICU program?',
    answer:
      'Yes. The same CARE TeleICU architecture can support critical-care networks, hospital groups, government programmes and implementation partners that need remote specialist review and structured critical-care documentation.',
  },
]

export default function TeleICU() {
  return (
    <main>
      <JsonLd
        data={solutionJsonLd({
          keywords: metadata.keywords,
          category: 'Tele-ICU',
          name: 'CARE TeleICU',
          path: '/solutions/teleicu',
          description:
            'CARE TeleICU supports hub-and-spoke critical care networks with remote ICU review, a live bedside camera workspace, CARE EMR workflows, protocols, training and dashboards.',
          features: [
            'TeleICU workspace with live bedside camera and monitor',
            'Hub-and-spoke TeleICU workflows',
            'CARE EMR documentation for ICU rounds, notes, observations and orders',
            'Emergency workspace and detected-issue safety alerts',
            'ICU protocols and training workflows',
            'Program dashboards and implementation reporting',
          ],
        })}
      />

      <PageHero
        eyebrow="CARE TeleICU"
        title="Critical care, anywhere"
        lead="CARE TeleICU is the open critical-care layer behind 10BedICU: 10-bed ICU units in government hospitals, specialist hubs reviewing every bed through a live bedside camera, and one record for rounds, orders and escalation."
        actions={
          <>
            <ButtonLink href="/contact" size="xl">
              Plan a TeleICU deployment
            </ButtonLink>
            <ButtonLink
              href="https://10bedicu.org/"
              variant="outline"
              size="xl"
              external
            >
              Visit 10BedICU
            </ButtonLink>
          </>
        }
        media={
          <DemoClip
            slug="ws-teleicu"
            label="The CARE TeleICU workspace: a live bedside camera with the monitor one click away, vitals and alerts down both sides"
            priority
          />
        }
      />

      <Section spacing="compact" aria-label="10BedICU programme figures">
        <StatBand
          stats={[
            { value: '216', label: '10BedICU units' },
            { value: '100,000+', label: 'Lives saved' },
            { value: '15', label: 'TeleICU hubs' },
            {
              value: '10',
              label: 'Programme states',
              detail: '28% of India covered',
            },
          ]}
        />
        <p className="mt-4 text-sm/6 text-muted-foreground">
          Programme figures are from 10BedICU public reporting.
        </p>
      </Section>

      <Section tone="muted" aria-labelledby="problem-title">
        <SectionHeader
          eyebrow="The problem"
          title="Critical care is concentrated. Critical illness is not."
          lead="10BedICU began in 2021 to bring critical-care infrastructure to rural and smaller government hospitals. The hard part is getting specialist judgement to every bed."
          titleId="problem-title"
        />
        <ProblemGrid items={problems} className="mt-12" />
      </Section>

      <Section aria-labelledby="model-title">
        <SectionHeader
          eyebrow="Programme model"
          title="The ICU is local. The specialist network is shared."
          lead="CARE makes the model digital: records, ICU rounds, escalation, reporting and remote review stay on one shared platform."
          titleId="model-title"
        />
        <FeatureGrid columns={3} className="mt-12">
          {modelLayers.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section tone="muted" aria-labelledby="how-title">
        <SectionHeader
          eyebrow="How CARE solves it"
          title="The bedside, the monitor and the record on one screen"
          lead="CARE 3.1 rebuilt the critical-care experience around workspaces. These are real screens on a demo facility."
          titleId="how-title"
        />
        <div className="mt-16 space-y-20 sm:space-y-28">
          <DemoFeature
            eyebrow="TeleICU workspace"
            title="See the patient, not just the numbers"
            clip="ws-teleicu"
            clipLabel="TeleICU workspace with live bedside camera and monitor"
            points={[
              'Live bedside camera at the centre of the encounter',
              'The monitor one click away',
              'Vitals and alerts down both sides',
            ]}
          >
            The hub intensivist reviews a spoke bed the way they would at the
            bedside, then writes orders and notes on the same record.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Emergency"
            title="Safety first when the patient arrives"
            clip="ws-emergency"
            clipLabel="The CARE emergency workspace with allergies and safety alerts first"
            points={[
              'Allergies and safety alerts first',
              'Then vitals, STAT orders and the working diagnosis',
              'Composed in Workspace Studio, per department',
            ]}
            link={{
              href: '/solutions/emergency-critical-care',
              label: 'Emergency and critical care',
            }}
          >
            The emergency workspace hands over cleanly to the ICU, because both
            are views of the same encounter.
          </DemoFeature>
          <DemoFeature
            eyebrow="Detected issues"
            title="Interactions flagged where they matter"
            clip="detected-issues"
            clipLabel="Detected issues: drug and allergy alerts linked to prescriptions in CARE"
            points={[
              'Drug, food, allergy, interaction and reaction categories',
              'Linked to the medication or referral they concern',
              'Mitigations and resolution recorded',
            ]}
          >
            Critically ill patients carry long medication lists. CARE puts
            clinical safety alerts next to the orders they affect.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Full-screen encounters"
            title="Nothing between the clinician and the chart"
            clip="full-screen-encounter"
            clipLabel="A full-screen CARE encounter without the app sidebar"
            points={[
              'Encounters open without the sidebar and top bar',
              'Back returns to where you came from',
              'Intake and output balance as a chart plugin',
            ]}
          >
            More room for vitals, fluid balance and orders on hub monitors and
            bedside tablets alike.
          </DemoFeature>
        </div>
      </Section>

      <Section aria-labelledby="workflow-title">
        <SectionHeader
          eyebrow="Workflow"
          title="From spoke admission to hub review"
          titleId="workflow-title"
        />
        <WorkflowSteps steps={workflow} className="mt-12" />
      </Section>

      <Section tone="muted" aria-labelledby="system-title">
        <SectionHeader
          eyebrow="What the model needs"
          title="Critical care is a system, not a camera feed"
          lead="The 10BedICU approach works because physical infrastructure, CARE, TeleICU hubs, training, protocols and community participation reinforce each other."
          titleId="system-title"
        />
        <FeatureGrid columns={3} className="mt-12">
          {operatingSystem.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section tone="primary-dark" aria-labelledby="outcomes-title">
        <SectionHeader
          eyebrow="Why it matters"
          title="Specialist care travels through infrastructure"
          lead="CARE TeleICU lets critical-care knowledge, protocols and review capacity move across a network while patients stay closer to home."
          titleId="outcomes-title"
        />
        <FeatureGrid columns={3} className="mt-12">
          {outcomes.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section aria-labelledby="states-title">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader
              eyebrow="Programme states"
              title="A repeatable rollout across states"
              lead="10BedICU deployments span ten states and union territories, with launches documented across several programmes."
              titleId="states-title"
            />
            <ChipList
              items={states}
              label="Programme states"
              className="mt-8"
            />
          </div>
          <div>
            <h3 className="text-xl/8 font-semibold text-foreground sm:text-2xl/9">
              Launch milestones
            </h3>
            <ol className="mt-6 divide-y divide-border rounded-xl border border-border bg-card shadow-xs">
              {launchMilestones.map(([date, state]) => (
                <li
                  key={state}
                  className="flex items-center justify-between gap-4 px-5 py-3"
                >
                  <span className="flex items-center gap-2 text-base/7 font-medium text-foreground">
                    <MapPin
                      className="size-4 text-primary"
                      aria-hidden="true"
                    />
                    {state}
                  </span>
                  <span className="text-sm/6 text-muted-foreground tabular-nums">
                    {date}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="story-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="Field story"
              title="See how a 10-bed ICU reaches remote areas"
              lead="A field story from Nagaland shows how critical-care infrastructure, training and remote support change access for smaller hospitals."
              titleId="story-title"
              actions={
                <ButtonLink
                  href="https://youtube.com/watch?v=lMTrirp__SI"
                  external
                  variant="outline"
                >
                  <PlayCircle className="size-4" aria-hidden="true" />
                  Watch on YouTube
                </ButtonLink>
              }
            />
          </div>
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="AI-ready critical care"
              title="AI on top of trusted records"
              lead="Structured observations, orders, notes, escalations and handovers make AI help possible for documentation, summaries, risk review and quality improvement, with clinicians in control."
              actions={
                <ButtonLink href="/product/care-ai" variant="outline">
                  Explore CARE AI
                </ButtonLink>
              }
            />
          </div>
        </div>
      </Section>

      <FaqSection faqs={faqs} />

      <RelatedSolutions
        slugs={[
          'emergency-critical-care',
          'hospital-management',
          'diagnostics-pharmacy',
        ]}
      />

      <CtaBand
        title="Build a critical-care network that keeps improving"
        lead="OHC helps governments, hospitals and implementation partners plan CARE TeleICU deployments, integrate remote specialist workflows and adapt the model to local realities."
        primary={{ href: '/contact', label: 'Start a deployment conversation' }}
        secondary={{
          href: '/product/apps-integrations',
          label: 'TeleICU as a CARE app',
        }}
      />
    </main>
  )
}
