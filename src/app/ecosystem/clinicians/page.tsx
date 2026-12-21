import {
  BrainCircuit,
  Check,
  ClipboardList,
  FilePenLine,
  HeartPulse,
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
  FieldHero,
  MediaFrame,
  Section,
  SectionHeader,
} from '@/components/site'
import { field } from '@/lib/field-media'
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
    title: 'Clinical notes and rounds',
    description:
      'Make documentation fit real bedside, outpatient, emergency, home care, and critical care workflows.',
    icon: FilePenLine,
  },
  {
    title: 'Forms and terminology',
    description:
      'Review questionnaires, SNOMED CT, LOINC, UCUM, ICD-10 mappings, and local terminology needs.',
    icon: ClipboardList,
  },
  {
    title: 'Care coordination',
    description:
      'Shape tasks, referrals, care plans, home visits, follow-up, and continuity of care patterns.',
    icon: HeartPulse,
  },
  {
    title: 'AI documentation review',
    description:
      'Guide voice-native forms, AI draft flags, summarization, and human-in-the-loop safety expectations.',
    icon: BrainCircuit,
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
    icon: Stethoscope,
    text: 'Tell us where documentation slows care down.',
  },
  {
    title: 'Review forms and modules',
    icon: ClipboardList,
    text: 'Check questionnaires and terminology against practice.',
  },
  {
    title: 'Test AI documentation flows',
    icon: BrainCircuit,
    text: 'Try AI drafts on synthetic cases and flag what is unsafe.',
  },
  {
    title: 'Mentor implementation teams',
    icon: Users,
    text: 'Help new deployments set up workflows that fit.',
  },
]

export default function Clinicians() {
  return (
    <main>
      <FieldHero scenes={[field.imphal, field.hospital, field.homeCare]}>
        <SectionHeader
          size="page"
          eyebrow="Clinical community"
          title="Help shape the tools you use on rounds"
          lead="Work with the CARE team to test forms, check safety alerts and review how the software fits into a consultation or a ward round."
          actions={
            <>
              <ButtonLink href="/contact" size="xl">
                Join clinical review
              </ButtonLink>
              <ButtonLink href="/product/care-core" size="xl" variant="outline">
                Review CARE modules
              </ButtonLink>
            </>
          }
        />
      </FieldHero>

      <Section aria-labelledby="workflow-title">
        <SectionHeader
          eyebrow="Where clinicians shape the platform"
          title="Clinical governance belongs close to product decisions."
          titleId="workflow-title"
        />
        <FeatureGrid columns={4} className="mt-12">
          {workflowAreas.map((area) => (
            <FeatureCard key={area.title} icon={area.icon} title={area.title}>
              {area.description}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section tone="muted" aria-labelledby="tools-title">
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
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Safety and adoption"
              title="Better records only matter if frontline teams can use them."
              lead="CARE's clinical design should reduce documentation burden, preserve accountability, and support continuity of care across facilities, home visits, referrals, and program workflows."
              titleId="safety-title"
            />
            <MediaFrame className="mt-6">
              <DemoClip
                slug="ws-wardround"
                label="A ward-round workspace in CARE, laid out for the clinical team"
              />
            </MediaFrame>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {principles.map((principle) => (
              <li
                key={principle}
                className="flex gap-3 rounded-xl border border-border bg-card p-5 text-base/7 font-medium text-foreground shadow-xs"
              >
                <Check
                  className="mt-1 size-5 shrink-0 text-primary"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
                {principle}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="primary-dark" aria-labelledby="ai-title">
        <SectionHeader
          eyebrow="Assistive AI"
          title="Voice and AI should draft, not decide."
          lead="The foundation's role is to make AI safer by grounding it in open standards, structured clinical data, human review, and deployment choices that health systems can govern locally."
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

      <Section aria-labelledby="involved-title">
        <SectionHeader
          eyebrow="Get involved"
          title="Help turn clinical reality into reusable open workflows."
          titleId="involved-title"
        />
        <FeatureGrid columns={4} className="mt-12">
          {involvement.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <CtaBand
        title="Bring your clinical experience to CARE."
        lead="Join the clinicians who review forms, workflows and AI tools before they reach the bedside."
        primary={{ href: '/contact', label: 'Join clinical review' }}
        secondary={{ href: '/product/care-ai', label: 'Explore CARE AI' }}
      />
    </main>
  )
}
