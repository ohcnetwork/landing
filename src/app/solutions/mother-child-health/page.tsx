import {
  Baby,
  CalendarClock,
  ClipboardList,
  LineChart,
  Route,
  Syringe,
  Tags,
  Timer,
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
  FaqSection,
  JsonLd,
  ProblemGrid,
  RelatedSolutions,
  RuleCards,
  WorkflowSteps,
  solutionJsonLd,
} from '../_components/blocks'

const title = 'Mother & Child Health on CARE - Open Source MCH and Immunization'
const description =
  'Run maternal and child health on CARE: a mother and child clinic workspace with growth charts and milestones, immunization schedules from policies, referrals, and form rules that tag antenatal and malnourished patients automatically.'

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'mother and child health software',
    'maternal and child health EMR',
    'antenatal care software',
    'immunization schedule software',
    'vaccination tracking',
    'child growth chart EMR',
    'developmental milestones',
    'malnutrition screening MUAC',
    'open source MCH',
    'CARE immunizations',
  ],
  alternates: {
    canonical: '/solutions/mother-child-health',
  },
  openGraph: {
    title,
    description:
      'Antenatal visits, growth, milestones and every vaccine dose, tracked for each child on CARE 3.1.',
    url: '/solutions/mother-child-health',
    images: [
      {
        url: '/og/ohc-landing-cover.png',
        width: 1200,
        height: 630,
        alt: 'Open Healthcare Network Foundation',
      },
    ],
  },
  twitter: {
    title,
    description:
      'Mother and child clinic workspace, immunization schedules, referrals and form rules on open-source CARE.',
    images: ['/og/ohc-landing-cover.png'],
  },
}

const problems = [
  {
    title: 'Doses go missing',
    text: 'Vaccination cards get lost, and nobody can see which child is due or overdue until they come back, if they come back.',
  },
  {
    title: 'Risk is spotted late',
    text: 'A positive pregnancy test or a low MUAC reading should start a care pathway, not sit in a register.',
  },
  {
    title: 'Mother and child, split',
    text: 'Antenatal visits, delivery, growth and immunization are recorded in different books and different systems.',
  },
]

const rules = [
  {
    when: 'Pregnancy test is positive',
    then: ['Tag patient “Antenatal”', 'Tag encounter “First ANC visit”'],
  },
  {
    when: 'Child is under 5 and MUAC is below 11.5 cm',
    then: [
      'Tag patient “Severe acute malnutrition”',
      'Set encounter priority to Urgent',
    ],
  },
]

const workflow = [
  {
    title: 'Register',
    text: 'Register the mother, and the child at birth, on records that stay with them.',
  },
  {
    title: 'Antenatal visits',
    text: 'Visit forms built for your programme; a positive test tags the patient “Antenatal”.',
  },
  {
    title: 'Apply a schedule',
    text: 'Apply the immunization policy from the date of birth; every dose gets a due date.',
  },
  {
    title: 'Grow and screen',
    text: 'Weight, height, MUAC and milestones on forms, charted in the clinic workspace.',
  },
  {
    title: 'Act on risk',
    text: 'Form rules tag malnutrition and raise priority; referrals send the child onward.',
  },
  {
    title: 'Follow up',
    text: 'Due and overdue doses show at every visit; time-bound tags drop off on their own.',
  },
]

const capabilities = [
  {
    icon: Baby,
    title: 'Mother & child clinic workspace',
    text: 'Mother and birth details, growth charts, milestones, feeding and every vaccine dose on one encounter screen.',
  },
  {
    icon: Syringe,
    title: 'Immunization records',
    text: 'Doses given, historical or not given with a reason, with upcoming and overdue status for each patient.',
  },
  {
    icon: CalendarClock,
    title: 'Immunization policies',
    text: 'Admins define schedules as policy templates with vaccine groups, doses and day offsets.',
  },
  {
    icon: LineChart,
    title: 'Growth and milestones',
    text: 'Measurements and milestone checklists captured as structured observations through forms.',
  },
  {
    icon: Tags,
    title: 'Rules and tags',
    text: 'Questionnaire Actions tag patients and encounters and set priority on submit. Tags can expire on their own.',
  },
  {
    icon: Route,
    title: 'Referrals',
    text: 'Refer to another facility or team with shared records, a referral form and a conversation thread.',
  },
  {
    icon: ClipboardList,
    title: 'Programme forms',
    text: 'Antenatal, postnatal, feeding and screening forms designed in Questionnaire Studio, versioned over time.',
  },
  {
    icon: Users,
    title: 'Care teams',
    text: 'Doctors, nurses and community workers assigned to the patient, with follow-ups on the same record.',
  },
  {
    icon: Timer,
    title: 'Faster visits',
    text: 'Copy the last response, saved drafts and text templates for the notes written every day.',
  },
]

const faqs = [
  {
    question: 'How are immunization schedules created?',
    answer:
      'Instance and facility admins define immunization policies: vaccine groups, doses and day offsets. Staff apply a policy to a patient from a start date such as the date of birth, and CARE shows which doses are upcoming or overdue. Each dose is recorded as given, historical or not given with a reason.',
  },
  {
    question: 'Are growth charts and milestones built in?',
    answer:
      'The mother and child clinic workspace shows growth charts, milestones, feeding and vaccine doses. Measurements and milestone checks are captured through forms, so each programme can choose the fields it needs.',
  },
  {
    question: 'What can form rules do?',
    answer:
      'Questionnaire Actions run when a form is submitted. Based on the answers they can tag the patient or encounter, set the encounter priority and show a message. Examples include tagging a patient “Antenatal” after a positive pregnancy test, or flagging severe acute malnutrition when a child’s MUAC is below 11.5 cm.',
  },
  {
    question: 'Can community health workers use it?',
    answer:
      'Yes. CARE runs in the browser on phones and tablets, and the same record is shared between community teams, clinics and hospitals, with referrals to move a mother or child between them.',
  },
]

export default function MotherChildHealth() {
  return (
    <main>
      <JsonLd
        data={solutionJsonLd({
          name: 'CARE Mother & Child Health',
          path: '/solutions/mother-child-health',
          description,
          features: [
            'Mother and child clinic workspace with growth charts and milestones',
            'Immunization policies and per-patient schedules',
            'Due and overdue vaccine doses',
            'Questionnaire Actions that tag patients and set priority',
            'Referrals between facilities and teams',
            'Programme forms built in Questionnaire Studio',
          ],
        })}
      />

      <PageHero
        eyebrow="Mother & Child Health"
        title="Every mother, every child, every dose"
        lead="CARE follows a mother through antenatal care and her child through growth, milestones and every vaccine, on one record that shows what is due today."
        actions={
          <>
            <ButtonLink href="/contact" size="xl">
              Plan an MCH programme
            </ButtonLink>
            <ButtonLink
              href="/releases/care-matcha#clinical"
              variant="outline"
              size="xl"
            >
              See CARE 3.1
            </ButtonLink>
          </>
        }
        media={
          <DemoClip
            slug="ws-specialty"
            label="The CARE mother and child clinic workspace: mother and birth details, growth charts, milestones, feeding and vaccine doses"
            priority
          />
        }
      />

      <Section tone="muted" aria-labelledby="problem-title">
        <SectionHeader
          eyebrow="The problem"
          title="Paper registers cannot tell you who is due"
          lead="Maternal and child health is a long relationship: dozens of visits and doses over years. Registers record the past; programmes need to see what is next."
          titleId="problem-title"
        />
        <ProblemGrid items={problems} className="mt-12" />
      </Section>

      <Section aria-labelledby="how-title">
        <SectionHeader
          eyebrow="How CARE solves it"
          title="A clinic screen for mother and child"
          lead="Each of these is a real screen in CARE 3.1, recorded on a demo facility."
          titleId="how-title"
        />
        <div className="mt-16 space-y-20 sm:space-y-28">
          <DemoFeature
            eyebrow="Clinic workspace"
            title="The whole child on one screen"
            clip="ws-specialty"
            clipLabel="Mother and child clinic workspace in CARE"
            points={[
              'Mother and birth details',
              'Growth charts and milestones',
              'Feeding and every vaccine dose',
            ]}
          >
            Built in Workspace Studio, so each programme can arrange the widgets
            its clinicians look at first.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Immunizations"
            title="Policies become schedules"
            clip="immunizations"
            clipLabel="Applying an immunization policy and recording a dose in CARE"
            points={[
              'Apply a policy from the date of birth',
              'Upcoming and overdue doses for each child',
              'Record doses given, historical or not given with a reason',
            ]}
          >
            The schedule completes itself as doses are recorded, and missed
            doses surface at the next visit.
          </DemoFeature>
          <DemoFeature
            eyebrow="Questionnaire Actions"
            title="Forms that start the care pathway"
            clip="questionnaire-actions"
            clipLabel="Questionnaire Actions tagging a patient when a form is submitted"
            points={[
              'Positive pregnancy test tags the patient “Antenatal”',
              'Low MUAC tags severe acute malnutrition and sets priority',
              'Time-bound tags drop off on their own',
            ]}
          >
            Rules run on submit, so a screening result turns into a visible flag
            the whole team can act on.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Referrals"
            title="Send the child onward with the full story"
            clip="referrals"
            clipLabel="Creating a referral to another facility in CARE"
            points={[
              'Refer to a facility, a team or an organisation',
              'Share selected records and attach a referral form',
              'Converse and link an appointment',
            ]}
          >
            A malnourished child or a high-risk pregnancy reaches the right
            centre with growth, vaccines and history attached.
          </DemoFeature>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="rules-title">
        <SectionHeader
          eyebrow="Rules on submit"
          title="Write the protocol once, apply it at every visit"
          lead="Examples of rules a programme can attach to its forms in Questionnaire Studio, without code."
          titleId="rules-title"
        />
        <RuleCards rules={rules} className="mt-12" />
      </Section>

      <Section aria-labelledby="workflow-title">
        <SectionHeader
          eyebrow="Workflow"
          title="From the first antenatal visit to the last vaccine"
          titleId="workflow-title"
        />
        <WorkflowSteps steps={workflow} className="mt-12" />
      </Section>

      <Section tone="muted" aria-labelledby="capabilities-title">
        <SectionHeader
          eyebrow="Capabilities"
          title="What a mother and child programme gets"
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
        slugs={['palliative-care', 'care-clinics', 'specialty-clinics']}
      />

      <CtaBand
        title="Know who is due, in every clinic"
        lead="Talk to us about immunization policies, programme forms and screening rules for your mother and child health programme."
        primary={{ href: '/contact', label: 'Talk to us' }}
        secondary={{
          href: '/releases/care-matcha',
          label: 'See what is new in 3.1',
        }}
      />
    </main>
  )
}
