import { Check } from 'lucide-react'
import type { Metadata } from 'next'

import {
  ButtonLink,
  CtaBand,
  DemoFeature,
  MediaHero,
  PhotoBand,
  PhotoCards,
  Section,
  SectionHeader,
  TextPoints,
} from '@/components/site'
import { pageMetadata } from '@/lib/share-metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Clinicians - Shape CARE Workflows',
  description:
    'Clinicians help OHC shape CARE workflows, forms, terminology, notes, rounds, prescriptions, safety, and assistive AI documentation, from Questionnaire Studio to the Filly AI scribe.',
  keywords:
    'CARE clinicians, clinical workflows, open source EMR clinicians, AI scribe healthcare, clinical forms FHIR, Questionnaire Studio',
  path: '/ecosystem/clinicians',
})

const workflowAreas = [
  {
    src: '/field/icu-charts.webp',
    alt: 'A doctor reads a patient’s charts in the ICU in Ranchi',
    title: 'Notes and rounds',
    text: 'Documentation that fits the bedside, OPD and ICU.',
    position: 'object-[50%_30%]',
  },
  {
    src: '/field/jnims-opd-counter.webp',
    alt: 'A clerk registers outpatients at a counter in JNIMS, Imphal',
    title: 'Forms and terminology',
    text: 'Questionnaires and codes checked against practice.',
  },
  {
    src: '/blog/activities/arike-telemedicine-launch/launch.jpg',
    alt: 'The launch of CARE-based telemedicine at Arike, Ernakulam, October 2026',
    title: 'Care coordination',
    text: 'Referrals, home visits and follow-up.',
  },
  {
    src: '/blog/activities/aiims-delhi-demonstration/trying-care.jpg',
    alt: 'People try CARE on a laptop during a demonstration in New Delhi, December 2026',
    title: 'AI documentation',
    text: 'AI drafts, flagged for a clinician to review.',
  },
]

const principles = [
  'Clinical safety before automation',
  'Human-in-the-loop review for AI-assisted documentation',
  'Structured data without burdening frontline staff',
  'Auditability for clinical and administrative actions',
  'Local language and local workflow sensitivity',
  'Open feedback loops with maintainers and implementers',
]

const involvement = [
  {
    title: 'Share workflow needs',
    text: 'Tell us where documentation slows care down.',
  },
  {
    title: 'Review forms and modules',
    text: 'Check questionnaires and terminology against practice.',
  },
  {
    title: 'Test AI documentation',
    text: 'Try AI drafts on synthetic cases and flag what is unsafe.',
  },
  {
    title: 'Mentor new deployments',
    text: 'Help new teams set up workflows that fit.',
  },
]

export default function Clinicians() {
  return (
    <main>
      <MediaHero
        poster={'/field/gh-newborn-nicu.webp'}
        label="A doctor watches over a newborn in a neonatal ICU"
        position="object-[60%_30%]"
        eyebrow="Clinical community"
        title="Built with the people"
        accent="at the bedside."
        lead="Doctors and nurses shape CARE’s workflows, forms and AI tools, so it fits how care is really given."
        actions={
          <>
            <ButtonLink href="/contact" size="xl">
              Join clinical review
            </ButtonLink>
            <ButtonLink href="#tools" variant="outline" size="xl">
              See what you can shape
            </ButtonLink>
          </>
        }
      />

      <Section aria-labelledby="workflow-title">
        <SectionHeader
          eyebrow="Where clinicians shape the platform"
          title="Clinicians sit next to the product decisions."
          titleId="workflow-title"
        />
        <PhotoCards className="mt-12" cards={workflowAreas} />
      </Section>

      <Section
        tone="muted"
        id="tools"
        aria-labelledby="tools-title"
        className="scroll-mt-16"
      >
        <SectionHeader
          eyebrow="Tools clinicians shape in CARE 3.1"
          title="Forms and safety checks, designed with the people who use them."
          titleId="tools-title"
        />
        <div className="mt-16 space-y-20 sm:space-y-28">
          <DemoFeature
            eyebrow="Questionnaire Studio"
            title="Clinical forms, without waiting for a developer."
            clip="questionnaire-studio"
            clipLabel="Editing questions, answer types and rules in Questionnaire Studio"
            points={[
              'Design forms visually, with a live preview as you build',
              'Questionnaire Actions handle the follow-up on submit: warnings, priority, tags',
              'Answers bind to terminologies such as SNOMED CT and LOINC',
            ]}
          >
            The clinical lead who knows the form best can shape it, and every
            answer still lands as structured data.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Detected issues"
            title="Drug and allergy alerts at the point of care."
            clip="detected-issues"
            clipLabel="CARE flagging a drug interaction and an allergy clash on the encounter"
            points={[
              'Drug interactions and allergy clashes, flagged on the encounter',
              'Shown next to the orders they concern',
              'Clinicians decide; CARE makes the risk visible',
            ]}
          >
            Clinical safety comes before automation. CARE surfaces the issue and
            leaves the judgement with the clinician.
          </DemoFeature>
        </div>
      </Section>

      <Section aria-labelledby="safety-title">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted lg:col-span-6">
            <img
              src={'/field/jnims-obgy-meeting.webp'}
              alt="Obstetrics doctors at JNIMS talk through their workflow with the OHC team"
              loading="lazy"
              decoding="async"
              className="block h-full w-full object-cover"
            />
          </div>
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="Safety and adoption"
              title="Better records only matter if frontline teams can use them."
              titleId="safety-title"
            />
            <ul className="mt-8 space-y-3">
              {principles.map((principle) => (
                <li
                  key={principle}
                  className="flex gap-3 text-base/7 text-foreground"
                >
                  <Check
                    className="mt-1.5 size-4 shrink-0 text-primary"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  {principle}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="ink" aria-labelledby="ai-title">
        <SectionHeader
          eyebrow="Assistive AI"
          title="Voice and AI should draft, not decide."
          titleId="ai-title"
        />
        <div className="mt-16">
          <DemoFeature
            eyebrow="Filly, the CARE AI scribe"
            title="A consultation, captured as a draft form."
            clip="filly"
            clipLabel="Filly listening to a consultation and filling the consultation form for review"
            points={[
              'Talk to your patient; Filly fills the consultation form',
              'The clinician reviews, fixes and saves',
            ]}
            link={{ href: '/product/care-ai', label: 'Explore CARE AI' }}
          >
            Filly turns a conversation into a structured form, and the clinician
            stays the author.
          </DemoFeature>
        </div>
      </Section>

      <PhotoBand
        src={'/blog/activities/jharkhand-manipur-2026/jnims-doctors.jpg'}
        position="object-[80%_65%]"
        titleId="involved-title"
        eyebrow="Get involved"
        title="Turn what happens on your ward into the next release."
      >
        <TextPoints className="mt-8" items={involvement} />
      </PhotoBand>

      <CtaBand
        title="Bring your clinical experience to CARE."
        lead="Join the clinicians who review forms, workflows and AI tools before they reach the bedside."
        primary={{ href: '/contact', label: 'Join clinical review' }}
        secondary={{ href: '/product/care-ai', label: 'Explore CARE AI' }}
      />
    </main>
  )
}
