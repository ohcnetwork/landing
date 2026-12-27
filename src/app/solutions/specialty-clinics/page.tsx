import {
  Blocks,
  Code,
  Droplets,
  Eye,
  LayoutDashboard,
  ListChecks,
  PersonStanding,
  Smile,
  Store,
} from 'lucide-react'
import type { Metadata } from 'next'

import { AppStoreStrip } from '@/components/app-store/app-store-strip'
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
import { getCatalogueApps } from '@/lib/app-store-data'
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
  solutionJsonLd,
  WorkflowSteps,
} from '../_components/blocks'

const title =
  'CARE Specialty Clinics - Free Open Source Dental, Eye and Specialty EMR'
const description =
  'Run specialty clinics on CARE, free and open-source: an interactive dental chart, structured vision prescriptions, pressure sore and fluid balance charts as questionnaire plugins, specialty encounter workspaces, and a plugin App Store that installs at runtime.'

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'specialty clinic EMR',
    'dental EMR odontogram',
    'open source dental software',
    'ophthalmology EMR',
    'vision prescription software',
    'pressure sore chart',
    'intake output chart',
    'questionnaire plugins',
    'CARE App Store',
    'open source specialty EMR',
    'free dental software',
    'free dental EMR',
    'free ophthalmology software',
    'eye clinic software',
    'specialty clinic software',
  ],
  alternates: {
    canonical: '/solutions/specialty-clinics',
  },
  openGraph: {
    ...siteOpenGraph,
    title,
    description:
      'Dental charts, vision prescriptions and specialty workspaces, added to CARE as plugins without forking the core.',
    url: '/solutions/specialty-clinics',
    images: [siteShareImage],
  },
  twitter: {
    ...siteTwitter,
    title,
    description:
      'Dental chart, vision prescription, specialty workspaces and a plugin App Store on open-source CARE.',
    images: ['/og/ohc-landing-cover.png'],
  },
}

const problems = [
  {
    title: 'Generic forms, specialist work',
    text: 'A dentist charts teeth and an optometrist writes per-eye refractions. Free-text boxes lose the structure that makes the record useful.',
  },
  {
    title: 'One more system per department',
    text: 'Each specialty buys its own software, and the patient’s record splinters across vendors.',
  },
  {
    title: 'Customisation means forking',
    text: 'Adding a specialty screen usually means changing the core and maintaining a fork forever.',
  },
]

const workflow = [
  {
    title: 'Install',
    text: 'An admin installs a plugin such as the dental chart from the App Store, at runtime.',
  },
  {
    title: 'Add to a form',
    text: 'The plugin’s question type appears in Questionnaire Studio; drop it into the specialty form.',
  },
  {
    title: 'Shape the workspace',
    text: 'Compose the specialty encounter screen in Workspace Studio for that department.',
  },
  {
    title: 'Chart and save',
    text: 'Clinicians chart in the encounter; answers are saved as structured data on the same record.',
  },
]

const capabilities = [
  {
    icon: Smile,
    title: 'Dental chart',
    text: 'An interactive odontogram: tap a tooth, record its condition, save it with the encounter.',
  },
  {
    icon: Eye,
    title: 'Vision prescription',
    text: 'Spectacle and contact-lens prescriptions for each eye, saved as structured FHIR data.',
  },
  {
    icon: PersonStanding,
    title: 'Pressure sore chart',
    text: 'Tap the body map, record each sore’s size, exudate and tissue, and see them charted.',
  },
  {
    icon: Droplets,
    title: 'Intake and output balance',
    text: 'Chart fluid intake and output through the day and see the balance at a glance.',
  },
  {
    icon: ListChecks,
    title: 'Questionnaire plugins',
    text: 'Plugins add new question types to any form, right inside Questionnaire Studio.',
  },
  {
    icon: LayoutDashboard,
    title: 'Specialty workspaces',
    text: 'Workspace Studio composes encounter screens from clinical widgets, per role and per department.',
  },
  {
    icon: Store,
    title: 'App Store',
    text: 'Browse, install and configure plugins from inside CARE. No rebuild, no redeploy.',
  },
  {
    icon: Blocks,
    title: 'Same core record',
    text: 'Specialty data sits beside diagnoses, prescriptions, orders and billing for the same patient.',
  },
  {
    icon: Code,
    title: 'Build your own',
    text: 'Scaffolds, plugin docs, AI coding skills and reference plugins on the Build on CARE hub.',
  },
]

const faqs = [
  freeFaq('CARE for specialty clinics', 'specialty clinic EMR software'),
  {
    question: 'Which specialty plugins exist today?',
    answer:
      'CARE 3.1 demonstrates questionnaire plugins for a dental chart (odontogram), vision prescriptions, a pressure sore chart and intake and output balance. Each adds a new question type to forms in Questionnaire Studio.',
  },
  {
    question: 'Do plugins require a new build of CARE?',
    answer:
      'No. Plugins are federated Care Apps that deployments switch on at runtime from the App Store, without changing core code or redeploying.',
  },
  {
    question: 'Can we build a plugin for our own specialty?',
    answer:
      'Yes. The Build on CARE hub has a plugin scaffold, documentation, AI coding skills and reference implementations, so a team can go from idea to a working plugin.',
  },
  {
    question: 'Is specialty data structured?',
    answer:
      'Yes. Plugin answers are saved with the encounter as structured data; the vision prescription, for example, is stored as FHIR-aligned data for each eye.',
  },
]

export default async function SpecialtyClinics() {
  const apps = await getCatalogueApps()
  return (
    <main>
      <JsonLd
        data={solutionJsonLd({
          keywords: metadata.keywords,
          category: 'Specialty Clinic EMR',
          name: 'CARE Specialty Clinics',
          path: '/solutions/specialty-clinics',
          description,
          features: [
            'Interactive dental chart (odontogram)',
            'Structured vision prescriptions for each eye',
            'Pressure sore and intake-output charts',
            'Questionnaire plugins inside Questionnaire Studio',
            'Specialty encounter workspaces',
            'Plugin App Store with runtime install',
          ],
        })}
      />

      <PageHero
        eyebrow="Specialty Clinics"
        title="Specialist charts, on the same open record"
        lead="Dental charts, vision prescriptions and specialty workspaces plug into CARE as apps, so every department charts the way it works without a separate system."
        actions={
          <>
            <ButtonLink href="/contact" size="xl">
              Talk about your specialty
            </ButtonLink>
            <ButtonLink href="/build-on-care" variant="outline" size="xl">
              Build on CARE
            </ButtonLink>
          </>
        }
        media={
          <DemoClip
            slug="dental"
            label="The CARE dental chart: tap a tooth, record its condition and save it with the encounter"
            priority
          />
        }
      />

      <Section tone="muted" aria-labelledby="problem-title">
        <SectionHeader
          eyebrow="The problem"
          title="Specialists need structure, not more systems"
          lead="Specialty care depends on specialised records. Most platforms offer either a generic form or a separate product."
          titleId="problem-title"
        />
        <ProblemGrid items={problems} className="mt-12" />
      </Section>

      <Section aria-labelledby="how-title">
        <SectionHeader
          eyebrow="How CARE solves it"
          title="Plugins for the chart, workspaces for the screen"
          lead="Each of these is a real screen in CARE 3.1, recorded on a demo facility."
          titleId="how-title"
        />
        <div className="mt-16 space-y-20 sm:space-y-28">
          <DemoFeature
            eyebrow="Dental"
            title="Tap a tooth, record its condition"
            clip="dental"
            clipLabel="Charting a tooth on the CARE dental odontogram"
            points={[
              'An interactive odontogram inside any form',
              'Conditions recorded tooth by tooth',
              'Saved with the encounter',
            ]}
          >
            Dental clinics chart visually, and the chart sits on the same record
            as prescriptions and billing.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Vision"
            title="Prescriptions for each eye, as data"
            clip="vision-prescription"
            clipLabel="Writing a spectacle prescription per eye in CARE"
            points={[
              'Spectacle and contact-lens prescriptions',
              'Values entered for each eye',
              'Saved as structured FHIR data',
            ]}
          >
            Eye clinics record refractions that can be printed, compared and
            reused, not retyped from free text.
          </DemoFeature>
          <DemoFeature
            eyebrow="Questionnaire plugins"
            title="New question types, right in the studio"
            clip="questionnaire-plugin"
            clipLabel="Adding a plugin question type in Questionnaire Studio"
            points={[
              'Plugins add question types to Questionnaire Studio',
              'Drop them into any form like built-in questions',
              'Pressure sore and fluid balance charts work the same way',
            ]}
          >
            Form authors combine plugin questions with standard ones, so a
            specialty form stays one form.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Workspaces"
            title="A screen shaped for each department"
            clip="workspace-studio"
            clipLabel="Composing an encounter workspace from widgets in Workspace Studio"
            points={[
              'Compose encounter screens from clinical widgets',
              'Per role and per department, with live preview',
              'No code and no fork',
            ]}
          >
            The specialty team sees its charts first; the rest of the hospital
            sees the same patient their own way.
          </DemoFeature>
          <DemoFeature
            eyebrow="App Store"
            title="Install a specialty in minutes"
            clip="app-store"
            clipLabel="Browsing the App Store in CARE, opening an app and installing it"
            points={[
              'Find clinical apps in the Store by tag, and install them inside CARE',
              'CARE checks each app’s server plugin and asks for its settings',
              'No rebuild, no redeploy: one build serves every deployment',
            ]}
            link={{ href: '/build-on-care', label: 'Build your own plugin' }}
          >
            Deployments switch plugins on at runtime, and partners can publish
            new ones on the Build on CARE hub.
          </DemoFeature>
        </div>
        <AppStoreStrip
          apps={apps}
          tag="clinical"
          eyebrow="Clinical apps in the App Store"
          className="mt-20 sm:mt-28"
        />
      </Section>

      <Section tone="muted" aria-labelledby="workflow-title">
        <SectionHeader
          eyebrow="Workflow"
          title="From App Store to the encounter"
          titleId="workflow-title"
        />
        <WorkflowSteps steps={workflow} className="mt-12" />
      </Section>

      <Section aria-labelledby="capabilities-title">
        <SectionHeader
          eyebrow="Capabilities"
          title="Specialty building blocks in CARE 3.1"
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

      <FaqSection faqs={faqs} tone="muted" />

      <RelatedSolutions
        tone="default"
        slugs={['care-clinics', 'hospital-management', 'mother-child-health']}
      />

      <CtaBand
        title="Bring your specialty to CARE"
        lead="Install the plugins that exist today, or build the one your department needs on an open platform."
        primary={{ href: '/contact', label: 'Talk to us' }}
        secondary={{ href: '/build-on-care', label: 'Build on CARE' }}
      />
    </main>
  )
}
