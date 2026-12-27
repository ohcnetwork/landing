import {
  Activity,
  ClipboardCheck,
  Eye,
  Footprints,
  Languages,
  LayoutGrid,
  LineChart,
  Network,
  Pill,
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

const media = '/solutions/media/diabetes'

const title = 'CARE Diabetes - Free Open Source Diabetes and NCD Care Software'
const description =
  'Run diabetes care on CARE, free and open-source: NP-NCD screening, clinic visits with HbA1c trends, insulin and CGM review, and yearly eye, kidney and foot checks, built on ICMR, RSSDI, KDIGO and IWGDF guidance, with findings flagged on save.'

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'diabetes care software',
    'diabetes EMR India',
    'NP-NCD screening software',
    'CBAC screening',
    'HbA1c trend chart',
    'diabetic foot examination IWGDF',
    'diabetic retinopathy screening',
    'diabetic kidney disease KDIGO',
    'CGM time in range',
    'insulin titration',
    'open source diabetes EMR',
    'free diabetes software',
    'diabetes clinic software',
    'NCD screening software',
    'diabetes management EMR',
    'chronic disease management software',
  ],
  alternates: {
    canonical: '/solutions/diabetes',
  },
  openGraph: {
    ...siteOpenGraph,
    title,
    description:
      'Every reading, every complication and every plan for a person with diabetes, on one record in open-source CARE.',
    url: '/solutions/diabetes',
    images: [siteShareImage],
  },
  twitter: {
    ...siteTwitter,
    title,
    description:
      'Screening, clinic, insulin and CGM, and complication workspaces for diabetes on open-source CARE, built for India.',
    images: ['/og/ohc-landing-cover.png'],
  },
}

const problems = [
  {
    title: 'One page per visit',
    text: 'HbA1c of 7, then 8, then 9.4, each on a different sheet. Nobody sees the line until it is already high.',
  },
  {
    title: 'Complications are found late',
    text: 'Kidneys, eyes and feet need checks every year. Without a reminder, the eye exam slips and the first sign of a foot problem is a wound.',
  },
  {
    title: 'The plan stays in the clinic',
    text: 'A new insulin dose is explained once, in a hurry, in a language the patient may not read.',
  },
]

const workspaces = [
  {
    src: `${media}/screening.jpg`,
    title: 'NP-NCD screening',
    text: 'CBAC, random blood sugar and BP at the camp, with the confirmatory test planned.',
    alt: 'The CARE NP-NCD screening workspace with the screening plan and readings',
  },
  {
    src: `${media}/clinic.jpg`,
    title: 'Clinic visit',
    text: 'Diabetes at a glance, HbA1c over time, current treatment and findings to act on.',
    alt: 'The CARE diabetes clinic visit workspace with HbA1c, glucose, BP, kidney and lipid tiles',
  },
  {
    src: `${media}/cgm.jpg`,
    title: 'Insulin and CGM',
    text: 'A 14-day glucose profile with time in range, low-sugar patterns and the insulin plan.',
    alt: 'The CARE insulin and CGM workspace with a 14-day glucose profile and time in ranges',
  },
  {
    src: `${media}/complications.jpg`,
    title: 'Complication review',
    text: 'Yearly eyes, kidneys, feet and heart, with the IWGDF foot risk and the foot clinic.',
    alt: 'The CARE complication review workspace with the foot examination and IWGDF risk',
  },
]

const guidelines = [
  'NP-NCD CBAC screening',
  'ICMR standard treatment workflow',
  'RSSDI-ESI clinical practice',
  'KDIGO kidney staging',
  'IWGDF 2023 foot risk',
  'Indian CGM consensus',
  'Asian Indian BMI and waist',
]

const rules = [
  {
    when: 'HbA1c is 8% or more',
    then: [
      'Raise a finding: HbA1c above target',
      'Suggest intensifying treatment after checking adherence',
    ],
  },
  {
    when: 'Urine albumin (UACR) is 30 mg/g or more',
    then: [
      'Raise a finding: albuminuria',
      'Suggest an ACE inhibitor or ARB, and a repeat test in 3 to 6 months',
    ],
  },
  {
    when: 'The foot exam scores IWGDF risk 2 or 3',
    then: [
      'Raise a high-risk foot finding',
      'Set the next foot review, every 1 to 3 months',
    ],
  },
  {
    when: 'CGM shows over 4% of time below 70 mg/dL',
    then: [
      'Raise a finding: too much time in hypoglycaemia',
      'Point to the insulin that covers the low window',
    ],
  },
]

const workflow = [
  {
    title: 'Screen',
    text: 'CBAC and blood sugar at the NP-NCD camp. A positive screen plans the confirmatory test.',
  },
  {
    title: 'Diagnose',
    text: 'Fasting glucose and HbA1c confirm it. The patient joins the NCD register.',
  },
  {
    title: 'Treat',
    text: 'Medicines, insulin start and titration, and a plan the patient can read at home.',
  },
  {
    title: 'Review',
    text: 'HbA1c, BP, kidneys and lipids at every visit, with the trend in view.',
  },
  {
    title: 'Check every year',
    text: 'Eyes, kidneys, feet and heart, with what is overdue on today’s list.',
  },
  {
    title: 'Act on findings',
    text: 'Each finding says what to do next and stays visible until it is resolved.',
  },
]

const capabilities = [
  {
    icon: LayoutGrid,
    title: 'Four diabetes workspaces',
    text: 'Screening, clinic visit, insulin and CGM, and complication review, each arranged for the people who use it.',
  },
  {
    icon: LineChart,
    title: 'Trends at a glance',
    text: 'HbA1c, glucose, BP, eGFR, UACR, LDL and BMI tiles with targets, change since last time and an HbA1c chart.',
  },
  {
    icon: ShieldAlert,
    title: 'Findings to act on',
    text: 'Rules raise findings on save, each with its next step, such as starting an SGLT2 inhibitor for albuminuria.',
  },
  {
    icon: ClipboardCheck,
    title: 'Visit plans',
    text: 'Every visit shows the checks due today, with a button to fill each one and overdue checks marked.',
  },
  {
    icon: Footprints,
    title: 'Foot examination',
    text: 'Tap the sites on a foot map for monofilament, pulses and skin, and get the IWGDF 2023 risk and review date.',
  },
  {
    icon: Eye,
    title: 'Eyes and kidneys',
    text: 'Retinopathy screening and KDIGO kidney staging, with the date of the last check.',
  },
  {
    icon: Activity,
    title: 'Glucose profile',
    text: 'CGM or meter readings as a 14-day profile with time in ranges and the hours when lows cluster.',
  },
  {
    icon: Syringe,
    title: 'Insulin plans',
    text: 'Start and titrate insulin with dose alerts, and record the monitoring plan.',
  },
  {
    icon: Pill,
    title: 'Medicines',
    text: 'Current treatment with dose, timing and how long each medicine has been taken.',
  },
  {
    icon: Languages,
    title: 'Patient handouts',
    text: 'Insulin, low sugar, foot care and diet advice to print in English, Hindi, Malayalam or Tamil.',
  },
  {
    icon: Users,
    title: 'Care teams',
    text: 'Camp workers, nurses, doctors and the foot clinic on one record, with referrals between them.',
  },
  {
    icon: Network,
    title: 'FHIR native',
    text: 'Observations, conditions and detected issues stored as FHIR resources, ready to share.',
  },
]

const faqs = [
  freeFaq('CARE for diabetes care', 'diabetes and NCD care software'),
  {
    question: 'Which guidelines is it built on?',
    answer:
      'Indian guidance: NP-NCD CBAC screening, the ICMR standard treatment workflow and RSSDI-ESI practice for targets and treatment, KDIGO for kidney staging, IWGDF 2023 for foot risk and review intervals, and the Indian consensus on CGM time in range. Every threshold sits in a form rule, so your clinicians can review it and change it without code.',
  },
  {
    question: 'Does it work for camps under NP-NCD?',
    answer:
      'Yes. The screening workspace records CBAC, random blood sugar and BP for everyone 30 and over. A positive screen tags the patient and plans the confirmatory fasting glucose and HbA1c, on the same record the clinic will use.',
  },
  {
    question: 'How are complications tracked?',
    answer:
      'The complication review workspace shows eyes, kidneys, feet and heart with the date of the last check and a status in words. An overdue yearly check shows on today’s list, and a finding such as a high-risk foot stays visible until it is dealt with.',
  },
  {
    question: 'Can it show CGM data?',
    answer:
      'The insulin and CGM workspace shows a 14-day glucose profile from sensor or meter readings: average glucose, GMI, variability, time in each range and when lows cluster. Rules flag too much time in hypoglycaemia.',
  },
  {
    question: 'Can we change the forms and workspaces?',
    answer:
      'Yes. The forms are built in Questionnaire Studio and the workspaces in Workspace Studio, from CARE widgets and a diabetes plugin. A programme can change the questions, the rules and the layout.',
  },
]

export default function DiabetesCare() {
  return (
    <main>
      <JsonLd
        data={solutionJsonLd({
          keywords: metadata.keywords,
          category: 'Chronic Disease Management',
          name: 'CARE Diabetes Care',
          path: '/solutions/diabetes',
          description,
          features: [
            'NP-NCD screening, clinic visit, insulin and CGM, and complication workspaces',
            'HbA1c, glucose, BP, kidney and lipid trends with targets',
            'Findings raised by form rules, each with a next step',
            'Diabetic foot examination with IWGDF 2023 risk',
            'Retinopathy screening and KDIGO kidney staging',
            'CGM glucose profile with time in ranges',
            'Patient handouts in four Indian languages',
          ],
        })}
      />

      <PageHero
        eyebrow="Diabetes Care"
        title="Twelve years of pieces. Now, one story."
        lead="CARE gathers every reading, check and plan for a person with diabetes into one record, flags what needs action, and keeps the yearly eye, kidney and foot checks from slipping."
        actions={
          <>
            <ButtonLink href="/contact" size="xl">
              Plan a diabetes programme
            </ButtonLink>
            <ButtonLink href="#visit" variant="outline" size="xl">
              Follow one visit
            </ButtonLink>
          </>
        }
        media={
          <FilmPlayer
            src={`${media}/diabetes-film.mp4`}
            poster={`${media}/diabetes-film.webp`}
            title="Rajan’s visit: diabetes care on CARE"
            duration="1:22"
            large
          />
        }
      />

      <Section tone="muted" aria-labelledby="problem-title">
        <SectionHeader
          eyebrow="The problem"
          title="Every visit sees one page"
          lead="Diabetes is decades of visits. The damage builds slowly, in numbers spread across sheets and in checks that are easy to put off."
          titleId="problem-title"
        />
        <ProblemGrid items={problems} className="mt-12" />
      </Section>

      <Section id="visit" aria-labelledby="how-title" className="scroll-mt-16">
        <SectionHeader
          eyebrow="How CARE solves it"
          title="One visit, the whole line"
          lead="Rajan Pillai is 58 and has lived with type 2 diabetes for twelve years. Each of these is a real CARE screen from his visit, recorded on a demo facility."
          titleId="how-title"
        />
        <div className="mt-16 space-y-20 sm:space-y-28">
          <DemoFeature
            eyebrow="One record"
            title="Twelve years, on one screen"
            clip="record"
            clipBase={media}
            clipLabel="The CARE diabetes overview with HbA1c rising from 7.1 to 9.4 over time"
            points={[
              'HbA1c, glucose, BP, kidneys, lipids and BMI with targets',
              'What changed since the last visit, in words',
              'HbA1c over time, with treatment changes marked',
            ]}
          >
            Visit after visit, his sugar crept up. Now the doctor sees the whole
            line the moment the record opens.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Findings"
            title="CARE flags each one, with what to do next"
            clip="findings"
            clipBase={media}
            clipLabel="Findings to act on in CARE: high-risk foot, albuminuria, HbA1c and BP above target"
            points={[
              'Albuminuria: start an ACE inhibitor or ARB, consider an SGLT2 inhibitor',
              'HbA1c above 8%: intensify after checking adherence',
              'BP above 140/90: start or step up treatment',
            ]}
          >
            Findings are raised by rules when a form is saved, so nobody has to
            remember to look.
          </DemoFeature>
          <DemoFeature
            eyebrow="Yearly checks"
            title="An overdue eye check, on today’s list"
            clip="eye"
            clipBase={media}
            clipLabel="Starting an overdue diabetic retinopathy screen from the visit plan in CARE"
            points={[
              'Eyes, kidneys, feet and heart, each with a last-checked date',
              'Overdue checks marked in the visit plan',
              'One tap opens the form',
            ]}
          >
            His eye check was a year overdue. It is now part of today’s visit.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Foot examination"
            title="Find the risk before a wound starts"
            clip="feet"
            clipBase={media}
            clipLabel="A diabetic foot examination in CARE with a monofilament foot map and the IWGDF risk"
            points={[
              'Tap each monofilament site, felt or not felt',
              'Pulses, skin, deformity and footwear',
              'IWGDF 2023 risk and the date of the next check',
            ]}
          >
            On the left foot, two sites went unfelt: moderate risk, with the
            next check in three months.
          </DemoFeature>
          <DemoFeature
            eyebrow="Plan"
            title="A plan he can read at home"
            clip="plan"
            clipBase={media}
            clipLabel="A new treatment plan in CARE and a patient handout in Malayalam"
            points={[
              'Insulin start with titration and dose alerts',
              'A tablet to protect his kidneys',
              'Handout in English, Hindi, Malayalam or Tamil',
            ]}
          >
            The plan goes home with him, in his own language.
          </DemoFeature>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="workspaces-title">
        <SectionHeader
          eyebrow="Workspaces"
          title="From the screening camp to the foot clinic"
          lead="Four workspaces on the same patient record, built in Workspace Studio from CARE widgets and a diabetes plugin."
          titleId="workspaces-title"
        />
        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {workspaces.map((ws) => (
            <li
              key={ws.title}
              className="overflow-hidden rounded-xl border border-border bg-card shadow-xs"
            >
              <img
                src={ws.src}
                alt={ws.alt}
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                className="aspect-video w-full border-b border-border object-cover object-top"
              />
              <div className="p-6">
                <h3 className="text-lg/7 font-semibold text-foreground">
                  {ws.title}
                </h3>
                <p className="mt-1 text-sm/6 text-muted-foreground sm:text-base/7">
                  {ws.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="guidelines-title">
        <SectionHeader
          eyebrow="Built for India"
          title="ICMR, RSSDI, KDIGO and IWGDF, in the forms"
          lead="Targets, screens and review intervals follow Indian guidance. Each one is a form rule, so your clinicians can review and change it without code."
          titleId="guidelines-title"
        />
        <ChipList
          items={guidelines}
          label="Guidelines used in the forms"
          className="mt-10"
        />
        <RuleCards rules={rules} className="mt-12" />
      </Section>

      <Section tone="muted" aria-labelledby="workflow-title">
        <SectionHeader
          eyebrow="Workflow"
          title="From the first screen to the yearly review"
          titleId="workflow-title"
        />
        <WorkflowSteps steps={workflow} className="mt-12" />
      </Section>

      <Section aria-labelledby="capabilities-title">
        <SectionHeader
          eyebrow="Capabilities"
          title="What a diabetes programme gets"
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
        slugs={['mother-child-health', 'care-clinics', 'specialty-clinics']}
      />

      <CtaBand
        title="See the whole line, at every visit"
        lead="Talk to us about screening, clinic and complication workspaces and the rules for your diabetes programme."
        primary={{ href: '/contact', label: 'Talk to us' }}
        secondary={{
          href: '/solutions',
          label: 'See all solutions',
        }}
      />
    </main>
  )
}
