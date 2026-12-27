import {
  Activity,
  Baby,
  ClipboardList,
  LayoutGrid,
  LineChart,
  Link2,
  ListChecks,
  Network,
  Route,
  ShieldAlert,
  Syringe,
  Users,
} from 'lucide-react'
import type { Metadata } from 'next'

import { FilmPlayer } from '@/components/home/film-player'
import {
  ButtonLink,
  CtaBand,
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
  ChipList,
  FaqSection,
  freeFaq,
  JsonLd,
  ProblemGrid,
  RelatedSolutions,
  RuleCards,
  solutionJsonLd,
  WorkflowSteps,
} from '../_components/blocks'

const media = '/solutions/media/mother-child-health'

const title =
  'CARE Mother & Child Health - Free Open Source Maternal and Child Health Software'
const description =
  'Run maternal and child health on CARE, free and open-source: five workspaces from the first antenatal visit through labour, birth, postnatal care and the newborn weeks to age five, built on MoHFW, FOGSI and IAP guidance, with risks flagged as detected issues on save.'

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'mother and child health software',
    'maternal and child health EMR',
    'antenatal care software',
    'digital partograph',
    'LaQshya partograph',
    'PMSMA high-risk pregnancy',
    'HBNC home visits',
    'kangaroo mother care tracking',
    'RBSK developmental screening',
    'CMAM malnutrition',
    'immunization schedule software',
    'child growth chart EMR',
    'open source MCH',
    'free maternal health software',
    'MCH software',
    'antenatal care EMR',
    'obstetrics EMR',
    'paediatric EMR',
    'newborn care software',
  ],
  alternates: {
    canonical: '/solutions/mother-child-health',
  },
  openGraph: {
    ...siteOpenGraph,
    title,
    description:
      'One record for every mother and every child, from the first antenatal visit to age five, on open-source CARE.',
    url: '/solutions/mother-child-health',
    images: [siteShareImage],
  },
  twitter: {
    ...siteTwitter,
    title,
    description:
      'Antenatal, labour, postnatal, newborn and well-child workspaces on open-source CARE, built on India’s guidelines.',
    images: ['/og/ohc-landing-cover.png'],
  },
}

const problems = [
  {
    title: 'Four books, no link',
    text: 'The antenatal card, the labour room partograph, the postnatal register and the child’s vaccine card are kept apart, and nothing ties the baby back to the mother.',
  },
  {
    title: 'Risk sits in a register',
    text: 'A BP of 146/94 with protein, a 520 ml blood loss or a thin arm is written down, and nobody acts on it until someone happens to read it.',
  },
  {
    title: 'Every team sees a piece',
    text: 'The ANM, the labour room nurse, the ASHA and the paediatrician each hold part of the story, so each visit starts from scratch.',
  },
]

const stages = [
  'Antenatal care',
  'Labour and birth',
  'Postnatal care (mother)',
  'Newborn and KMC',
  'Well child (0 to 5 years)',
]

const guidelines = [
  'MoHFW antenatal visits and PMSMA',
  'LaQshya partograph',
  'DIPSI screening for GDM',
  'FOGSI aspirin and calcium advice',
  'MoHFW PPH first response',
  'HBNC and HBYC home visits',
  'EPDS and Tele MANAS',
  'RBSK development screening',
  'CMAM 2023 for malnutrition',
  'IAP growth and immunization',
]

const rules = [
  {
    when: 'BP is 140/90 or more with protein in the urine',
    then: [
      'Raise a high-severity issue: possible pre-eclampsia',
      'Tag the patient “High-risk pregnancy”',
    ],
  },
  {
    when: 'Blood loss is 500 ml or more after a vaginal birth',
    then: [
      'Raise a high-severity issue: postpartum haemorrhage',
      'Open the MoHFW first-response steps to record',
    ],
  },
  {
    when: 'The fetal heart rate is outside 120 to 160',
    then: ['Flag the partograph entry for the labour room team'],
  },
  {
    when: 'A child’s MUAC is 11.5 to 12.5 cm',
    then: [
      'Raise a moderate issue: moderate acute malnutrition',
      'Prompt CMAM support through the Anganwadi',
    ],
  },
]

const workflow = [
  {
    title: 'Antenatal',
    text: 'Four MoHFW visits plus the PMSMA check, each opening with its plan of what is done and what is due.',
  },
  {
    title: 'Labour',
    text: 'A partograph for every birth, with the alert and action lines drawn as the team records.',
  },
  {
    title: 'Birth',
    text: 'One checklist for the birth record, bleeding and newborn care. The baby is linked to the mother.',
  },
  {
    title: 'Postnatal',
    text: 'Day 1, 3 and 7 visits, then the ASHA’s home visits, and a depression screen for every mother.',
  },
  {
    title: 'Newborn',
    text: 'Small and sick babies on kangaroo care, with weight and danger signs tracked every day.',
  },
  {
    title: 'To age five',
    text: 'Growth, development, feeding and every vaccine dose, with the next visit already planned.',
  },
]

const capabilities = [
  {
    icon: LayoutGrid,
    title: 'Five stage workspaces',
    text: 'Antenatal, labour and birth, postnatal, newborn and well-child screens, each arranged for the people who work that stage.',
  },
  {
    icon: ListChecks,
    title: 'Visit plans',
    text: 'Every visit opens with its steps done and due, a Fill button for each form, and the date of the next visit.',
  },
  {
    icon: ShieldAlert,
    title: 'Detected issues',
    text: 'Form rules raise clinical findings such as pre-eclampsia or PPH with a severity, on save, where the whole team sees them.',
  },
  {
    icon: Activity,
    title: 'Partograph',
    text: 'Cervical dilatation, fetal heart, contractions and vitals on one chart, with alert and action lines.',
  },
  {
    icon: Link2,
    title: 'Mother and baby, linked',
    text: 'The baby’s record shows the mother’s pregnancy and birth, and the mother’s shows her baby, one click apart.',
  },
  {
    icon: LineChart,
    title: 'Growth and development',
    text: 'Weight, length and head circumference on growth charts, RBSK development screens and MUAC.',
  },
  {
    icon: Syringe,
    title: 'Immunization policies',
    text: 'Define your schedule as a policy, apply it from the date of birth, and see due and overdue doses.',
  },
  {
    icon: ClipboardList,
    title: 'Programme forms',
    text: 'Antenatal, labour, postnatal, newborn and child forms in Questionnaire Studio, which each programme can change.',
  },
  {
    icon: Route,
    title: 'Referrals',
    text: 'Send a high-risk mother or a sick newborn onward with the full record, a referral form and a conversation.',
  },
  {
    icon: Users,
    title: 'Care teams',
    text: 'Doctors, nurses, ASHAs and Anganwadi workers on the same record, from the clinic to the home visit.',
  },
  {
    icon: Network,
    title: 'FHIR native',
    text: 'Observations, conditions and detected issues stored as FHIR resources, ready to share with other systems.',
  },
  {
    icon: Baby,
    title: 'Open source',
    text: 'The mother and child workspaces and widgets are an open-source CARE plugin you can run and adapt.',
  },
]

const faqs = [
  freeFaq(
    'CARE for mother and child health',
    'maternal and child health software',
  ),
  {
    question: 'Which guidelines is it built on?',
    answer:
      'The forms and rules follow Indian guidance: MoHFW antenatal and postnatal schedules with PMSMA, the LaQshya partograph, DIPSI screening for gestational diabetes, FOGSI advice, MoHFW steps for postpartum haemorrhage, HBNC and HBYC home visits, RBSK development screening and CMAM 2023. Every threshold sits in a form rule, so a programme can review it with its own clinicians and change it without code.',
  },
  {
    question: 'How are the workspaces built?',
    answer:
      'Each stage is a workspace made in Workspace Studio from CARE’s own widgets, such as detected issues, medications and encounters, together with widgets from the open-source mother and child plugin: the visit plan, pregnancy timeline, partograph and mother–baby link. A programme can rearrange them or add its own.',
  },
  {
    question: 'How are risks flagged?',
    answer:
      'Rules run when a form is saved. Based on the answers, they raise a detected issue with a severity, such as possible pre-eclampsia or postpartum haemorrhage, and can tag the patient into a cohort such as high-risk pregnancy or small baby. The issue shows on every workspace until it is resolved.',
  },
  {
    question: 'How are immunization schedules created?',
    answer:
      'Admins define immunization policies with vaccine groups, doses and day offsets, for example the national schedule. Staff apply a policy from the date of birth, and CARE shows which doses are upcoming or overdue. Each dose is recorded as given, historical or not given with a reason.',
  },
  {
    question: 'Can ASHAs and community health workers use it?',
    answer:
      'Yes. CARE runs in the browser on phones and tablets. Home visits are recorded on the same record the clinic uses, and referrals move a mother or child between the community, the clinic and the hospital.',
  },
]

export default function MotherChildHealth() {
  return (
    <main>
      <JsonLd
        data={solutionJsonLd({
          keywords: metadata.keywords,
          category: 'Maternal and Child Health',
          name: 'CARE Mother & Child Health',
          path: '/solutions/mother-child-health',
          description,
          features: [
            'Antenatal, labour and birth, postnatal, newborn and well-child workspaces',
            'Visit plans showing what is done and what is due',
            'Partograph with alert and action lines',
            'Detected issues raised by form rules on save',
            'Mother and baby records linked',
            'Growth charts, RBSK development screening and MUAC',
            'Immunization policies and per-patient schedules',
            'Referrals between facilities and teams',
          ],
        })}
      />

      <PageHero
        eyebrow="Mother & Child Health"
        title={
          <>
            One mother. One child.
            <br className="max-sm:hidden" /> One record.
          </>
        }
        lead="CARE follows a mother from her first antenatal visit through labour, birth and the weeks after, and her child to age five, on five workspaces built on India’s guidelines."
        actions={
          <>
            <ButtonLink href="/contact" size="xl">
              Plan an MCH programme
            </ButtonLink>
            <ButtonLink href="#stages" variant="outline" size="xl">
              See every stage
            </ButtonLink>
          </>
        }
        media={
          <FilmPlayer
            src={`${media}/mch-film.mp4`}
            poster={`${media}/mch-film.webp`}
            title="One mother, one child: CARE from pregnancy to age five"
            duration="1:26"
            large
          />
        }
      />

      <Section tone="muted" aria-labelledby="problem-title">
        <SectionHeader
          eyebrow="The problem"
          title="A mother’s story is split across four books"
          lead="Maternal and child health is a long relationship: a pregnancy, a birth and five years of visits and doses. Registers record the past. Programmes need to see what is next, and act on risk the moment it is recorded."
          titleId="problem-title"
        />
        <ProblemGrid items={problems} className="mt-12" />
      </Section>

      <Section id="stages" aria-labelledby="how-title" className="scroll-mt-16">
        <SectionHeader
          eyebrow="How CARE solves it"
          title="A workspace for every stage of care"
          lead="Each of these is a real CARE screen, recorded on a demo facility with one family: Fathima’s pregnancy, Divya’s birth and her daughter Ananya’s first years."
          titleId="how-title"
        />
        <div className="mt-16 space-y-20 sm:space-y-28">
          <DemoFeature
            eyebrow="Workspaces"
            title="Five workspaces, one for every stage"
            clip="workspaces"
            clipBase={media}
            clipLabel="Choosing a mother and child workspace in CARE: antenatal, labour and birth, postnatal, newborn and well child"
            points={stages}
          >
            The same patient record, arranged for the people who work each
            stage. Built in Workspace Studio, so a programme can change any of
            them.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Antenatal care"
            title="Every visit opens with its plan"
            clip="antenatal"
            clipBase={media}
            clipLabel="An antenatal visit in CARE with the visit plan, detected issues for pre-eclampsia and anaemia, and the pregnancy timeline"
            points={[
              'What is done and what is due, with a Fill button for each form',
              'Four MoHFW visits plus the PMSMA check on the 9th',
              'BP 146/94 with protein raises possible pre-eclampsia on save',
            ]}
          >
            The pregnancy timeline shows gestation, visits made and missed, and
            the mother’s vitals and labs across the pregnancy.
          </DemoFeature>
          <DemoFeature
            eyebrow="Labour"
            title="A partograph for every birth"
            clip="labour"
            clipBase={media}
            clipLabel="A digital partograph in CARE with the alert and action lines and a flagged fetal heart rate"
            points={[
              'Alert line from 4 cm, action line four hours later',
              'Fetal heart outside 120 to 160 is flagged',
              'Contractions, liquor and maternal vitals by the hour',
            ]}
          >
            When labour crosses the alert line, the whole team sees it on the
            same chart, not on a sheet at the foot of the bed.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Birth"
            title="Birth, bleeding and baby on one checklist"
            clip="birth"
            clipBase={media}
            clipLabel="The birth checklist in CARE with a postpartum haemorrhage issue and the baby linked to her mother"
            points={[
              'Birth record, third stage and newborn care',
              '520 ml blood loss raises PPH, with each MoHFW step recorded',
              'Baby Ananya is linked to her mother at birth',
            ]}
          >
            Oxytocin, tranexamic acid and fluids are recorded as they are given,
            so the handover carries what was done and when.
          </DemoFeature>
          <DemoFeature
            eyebrow="Postnatal care"
            title="The weeks after birth, at home"
            clip="postnatal"
            clipBase={media}
            clipLabel="Postnatal visits in CARE with the HBNC home visit schedule and the EPDS depression screen"
            points={[
              'Day 1, 3 and 7, then the ASHA’s HBNC home visits to day 42',
              'A depression screen (EPDS) for every mother',
              'Family planning and the baby’s well-child plan',
            ]}
          >
            Visits made and missed show on one line, so the ASHA knows who to
            see today.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Newborn"
            title="Small babies, watched every day"
            clip="newborn"
            clipBase={media}
            clipLabel="A newborn visit in CARE for a 1.85 kg baby with kangaroo care and daily growth charts"
            points={[
              'Newborn check, danger signs and jaundice',
              'Kangaroo mother care hours and feeding',
              'Weight, length and head circumference charted daily',
            ]}
          >
            Lakshmi’s baby was born at 1.85 kg. Each day’s weight lands on the
            chart, so a faltering baby is seen early.
          </DemoFeature>
          <DemoFeature
            eyebrow="To age five"
            title="Growth, development and the next visit"
            clip="child"
            clipBase={media}
            clipLabel="A well-baby visit in CARE with growth charts, the RBSK development screen and a MUAC alert"
            points={[
              'Next HBYC visit planned at every well-baby visit',
              'RBSK development screen, with referral to the DEIC',
              'A thin arm on MUAC is caught early for CMAM support',
            ]}
          >
            The mother’s pregnancy and birth are one click away from the child’s
            record, years later.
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
            eyebrow="Referrals"
            title="Send them onward with the full story"
            clip="referrals"
            clipLabel="Creating a referral to another facility in CARE"
            points={[
              'Refer to a facility, a team or an organisation',
              'Share selected records and attach a referral form',
              'Converse and link an appointment',
            ]}
          >
            A high-risk pregnancy or a sick newborn reaches the right centre
            with the pregnancy, birth and growth history attached.
          </DemoFeature>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="guidelines-title">
        <SectionHeader
          eyebrow="Built on India’s guidelines"
          title="MoHFW, FOGSI and IAP, in the forms"
          lead="Schedules, screens and thresholds follow Indian programme guidance. Each one is a form rule, so your clinicians can review and change it without code."
          titleId="guidelines-title"
        />
        <ChipList
          items={guidelines}
          label="Guidelines used in the forms"
          className="mt-10"
        />
        <RuleCards rules={rules} className="mt-12" />
      </Section>

      <Section aria-labelledby="workflow-title">
        <SectionHeader
          eyebrow="Workflow"
          title="From the first antenatal visit to age five"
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
        title="One record for every mother and every child"
        lead="Talk to us about workspaces, programme forms and risk rules for your mother and child health programme."
        primary={{ href: '/contact', label: 'Talk to us' }}
        secondary={{
          href: 'https://github.com/ohcnetwork/care_mch_fe',
          label: 'See the plugin on GitHub',
        }}
      />
    </main>
  )
}
