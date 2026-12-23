import {
  BarChart3,
  Blocks,
  Camera,
  CreditCard,
  Fingerprint,
  FlaskConical,
  LayoutPanelTop,
  MessageSquare,
  Mic2,
  MonitorPlay,
  Pill,
  ScanLine,
  Server,
  Sparkles,
  Store,
  Video,
  type LucideIcon,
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
import { Badge } from '@/components/ui/badge'
import { SubsectionTitle } from '@/components/ui/typography'
import { getCatalogueApps } from '@/lib/app-store-data'
import { siteOpenGraph } from '@/lib/share-metadata'
import { CheckList, DemoTile, DemoTileGrid } from '../_components'

export const metadata: Metadata = {
  title: 'CARE Apps & Integrations — Extend CARE',
  description:
    'Install CARE Apps at runtime from the App Store: questionnaire plugins (dental, vision prescription, pressure sore, intake and output), Zoom virtual encounters, Google Analytics and Microsoft Clarity, ABDM, TeleICU and AI, without changing the core.',
  keywords:
    'CARE App Store, healthcare plugins, healthcare integrations, ABDM plugin, ONVIF TeleICU, Zoom virtual consultations, questionnaire plugins, dental odontogram, FHIR plugins',
  alternates: {
    canonical: '/product/apps-integrations',
  },
  openGraph: {
    ...siteOpenGraph,
    title: 'CARE Apps & Integrations — Extend CARE',
    description:
      'Plugins installed at runtime from the App Store add question types, widgets, video, analytics, AI and national integrations to CARE without forking it.',
    url: '/product/apps-integrations',
    images: [
      {
        url: '/releases/care-matcha/app-store.jpg',
        width: 1280,
        height: 720,
        alt: 'The CARE App Store',
      },
    ],
  },
}

const howItWorks: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: 'App Store',
    text: 'Install apps from inside CARE under Admin › Apps, and update them in one click. No rebuild, no redeploy.',
    icon: Store,
  },
  {
    title: 'Frontend plugins',
    text: 'React apps declare their extension points in a manifest and load through module federation.',
    icon: Blocks,
  },
  {
    title: 'Backend plugins',
    text: 'Django apps register with CARE’s plugin manager and expose namespaced APIs. Credentials stay on the server.',
    icon: Server,
  },
  {
    title: 'Slots & widgets',
    text: 'Plugins add question types, workspace widgets and page actions, and can hide or replace core links.',
    icon: LayoutPanelTop,
  },
]

const categories: { name: string; description: string; icon: LucideIcon }[] = [
  {
    name: 'National & ID',
    description: 'ABDM, Aadhaar, national ID systems',
    icon: Fingerprint,
  },
  {
    name: 'Telemetry & video',
    description: 'ONVIF, RTSP, medical device integration, video visits',
    icon: Camera,
  },
  {
    name: 'Documentation & AI',
    description: 'AI scribe, document extraction, clinical notes',
    icon: Mic2,
  },
  {
    name: 'Labs & diagnostics',
    description: 'Lab equipment, diagnostic tools, results',
    icon: FlaskConical,
  },
  {
    name: 'Pharmacy & supply',
    description: 'Inventory, procurement, supply chain',
    icon: Pill,
  },
  {
    name: 'Imaging',
    description: 'DICOM, PACS, medical imaging systems',
    icon: ScanLine,
  },
  {
    name: 'Payments',
    description: 'Billing, insurance, payment gateways',
    icon: CreditCard,
  },
  {
    name: 'Messaging',
    description: 'SMS, email, notification systems',
    icon: MessageSquare,
  },
  {
    name: 'Data & dashboards',
    description: 'Product analytics, reporting, business intelligence',
    icon: BarChart3,
  },
]

export default async function AppsIntegrations() {
  const apps = await getCatalogueApps()
  return (
    <main>
      <PageHero
        eyebrow="CARE Apps & Integrations"
        title="Extend CARE without forking it."
        lead="Install plugins at runtime from the App Store. Add new question types, workspace widgets, video visits, analytics, AI and national integrations, while CARE Core stays stable."
        actions={
          <>
            <ButtonLink href="/apps" size="xl">
              Browse the App Store
            </ButtonLink>
            <ButtonLink href="/build-on-care" variant="outline" size="xl">
              Build on CARE
            </ButtonLink>
          </>
        }
        media={
          <DemoClip
            slug="app-store"
            label="Browsing the App Store in CARE, opening an app and installing it"
            priority
          />
        }
      />

      <Section aria-labelledby="how-title">
        <SectionHeader
          titleId="how-title"
          eyebrow="How plugins work"
          title="CARE Core stays stable. Plugins move around it."
          lead="Apps extend CARE for national rails, TeleICU, AI documentation, labs, pharmacy, billing, messaging, video, devices and analytics, without fragmenting the shared clinical core. One build serves every deployment; each turns on the apps it needs."
        />
        <FeatureGrid columns={4} className="mt-12">
          {howItWorks.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
        <AppStoreStrip apps={apps} className="mt-12" />
      </Section>

      <Section tone="muted" aria-labelledby="questionnaire-title">
        <SectionHeader
          titleId="questionnaire-title"
          eyebrow="Questionnaire plugins"
          title="New question types, for any form."
          lead="Specialties need charts a generic form can’t draw. Questionnaire plugins add them as question types you place in Questionnaire Studio like any other, and their answers are saved with the encounter."
        />
        <div className="mt-16">
          <DemoFeature
            title="Pick a plugin question type in Questionnaire Studio."
            clip="questionnaire-plugin"
            clipLabel="Adding a plugin question type to a form in Questionnaire Studio"
            points={[
              'Appears in the question type list once the app is installed',
              'Works in drafts, amendments and every form that uses it',
              'Answers stored as structured data, not screenshots',
            ]}
          >
            A plugin only has to draw the question and return its answer. CARE
            does the rest: the form, permissions, history and audit trail.
          </DemoFeature>
        </div>
        <DemoTileGrid columns={2} className="mt-20 sm:mt-28">
          <DemoTile
            slug="dental"
            label="Recording a tooth condition on an interactive dental odontogram in CARE"
            title="Dental chart"
          >
            An interactive odontogram. Tap a tooth, record its condition, save
            it with the encounter.
          </DemoTile>
          <DemoTile
            slug="vision-prescription"
            label="Entering a spectacle prescription for each eye in CARE"
            title="Vision prescription"
          >
            Spectacle and contact-lens prescriptions for each eye, saved as
            structured FHIR data.
          </DemoTile>
          <DemoTile
            slug="pressure-sore"
            label="Marking a pressure sore on a body map in CARE"
            title="Pressure sore chart"
          >
            Tap the body map, record each sore’s size, exudate and tissue, and
            see them charted.
          </DemoTile>
          <DemoTile
            slug="io-balance"
            label="Charting fluid intake and output through the day in CARE"
            title="Intake & output balance"
          >
            Chart fluid intake and output through the day, and see the balance
            at a glance.
          </DemoTile>
        </DemoTileGrid>
      </Section>

      <Section id="workspace-plugins" aria-labelledby="workspace-plugins-title">
        <SectionHeader
          titleId="workspace-plugins-title"
          eyebrow="Workspace plugins"
          title="Your own widgets, on any encounter screen."
          lead="Workspace plugins add widgets to the Workspace Studio library, next to vitals, responses and service requests. Admins drop them into any workspace, for any role or department."
        />
        <div className="mt-16">
          <DemoFeature
            title="A live bedside camera, as a widget."
            clip="ws-teleicu"
            clipLabel="A TeleICU workspace with a plugin widget showing the live bedside camera next to vitals and charts"
            points={[
              'Plugin widgets appear in the Workspace Studio library once the app is installed',
              'Each widget brings its own settings form, so admins configure it without code',
              'Place it in any workspace, beside core widgets',
            ]}
          >
            In the CARE 3.1 demo, a camera plugin puts the live bedside feed
            into the TeleICU workspace, right next to the monitor readings and
            vitals.
          </DemoFeature>
        </div>
        <FeatureGrid columns={3} className="mt-16 sm:mt-20">
          <FeatureCard icon={LayoutPanelTop} title="Built in Workspace Studio">
            Admins compose encounter screens from widgets. Plugin widgets sit in
            the same library and are placed the same way.
          </FeatureCard>
          <FeatureCard icon={Sparkles} title="Care Widgets">
            AI widgets on the encounter: a cited encounter brief, ranked
            clinical risks and NEWS2 scores, from the Care Widgets plugin.
          </FeatureCard>
          <FeatureCard icon={Camera} title="Devices and video">
            Bring a camera, a monitor or any device feed into the screen where
            the care team already works.
          </FeatureCard>
        </FeatureGrid>
      </Section>

      <Section
        id="integrations"
        tone="muted"
        aria-labelledby="integrations-title"
      >
        <SectionHeader
          titleId="integrations-title"
          eyebrow="Integrations"
          title="New in CARE 3.1: video visits and privacy-safe analytics."
        />
        <div className="mt-12 grid gap-4 sm:gap-6 lg:grid-cols-2">
          <article className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary-50 text-primary-800 ring-1 ring-primary-100 ring-inset">
                <Video
                  className="size-5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </div>
              <Badge variant="neutral">Zoom</Badge>
            </div>
            <SubsectionTitle className="mt-5">
              Virtual encounters
            </SubsectionTitle>
            <p className="mt-2 text-base/7 text-muted-foreground">
              Switch any practitioner schedule to video calls. No changes to the
              core.
            </p>
            <CheckList
              className="mt-6"
              items={[
                'The doctor gets a Join Video Call button on the appointment',
                'The patient joins from a secure link with a passcode, or the patient portal',
                'Camera and microphone check before joining; picture-in-picture during the call',
                'Open the appointment’s encounter form without leaving the call',
              ]}
            />
          </article>
          <article className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary-50 text-primary-800 ring-1 ring-primary-100 ring-inset">
                <BarChart3
                  className="size-5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </div>
              <Badge variant="neutral">GA4</Badge>
              <Badge variant="neutral">Microsoft Clarity</Badge>
            </div>
            <SubsectionTitle className="mt-5">
              Product analytics, without patient data
            </SubsectionTitle>
            <p className="mt-2 text-base/7 text-muted-foreground">
              Understand how CARE is actually used. Add a project ID in Admin ›
              Apps; one build serves every deployment.
            </p>
            <CheckList
              className="mt-6"
              items={[
                'Google Analytics sees route shapes only, never patient IDs, names or searches',
                'IDs in URLs become placeholders; query strings are dropped and titles replaced',
                'Ad personalisation and Google signals are off',
                'Microsoft Clarity adds heatmaps and session recordings when switched on',
              ]}
            />
          </article>
        </div>

        <h3 className="mt-20 text-xl/8 font-semibold tracking-tight text-foreground sm:text-2xl/9">
          Deployed across multiple states
        </h3>
        <FeatureGrid columns={3} className="mt-6">
          <FeatureCard icon={Fingerprint} title="ABDM integration">
            M1, M2 and M3 style workflows for demographic and biometric
            authentication, delivered through a plugin.
          </FeatureCard>
          <FeatureCard
            icon={MonitorPlay}
            title="TeleICU"
            href="/solutions/teleicu"
            linkLabel="Explore TeleICU"
          >
            ONVIF camera and vitals monitor integration for hub-and-spoke
            critical care, with a TeleICU workspace in the encounter.
          </FeatureCard>
          <FeatureCard
            icon={Mic2}
            title="AI documentation"
            href="/product/care-ai"
            linkLabel="Explore CARE AI"
          >
            Filly fills forms from the consultation and Vision reads lab reports
            and registration forms, with human review before save.
          </FeatureCard>
        </FeatureGrid>
      </Section>

      <Section aria-labelledby="categories-title">
        <SectionHeader
          titleId="categories-title"
          eyebrow="Categories"
          title="Integrate by category."
          lead="Each category connects through the same plugin model, so an integration built for one deployment can be reused by the next."
          actions={
            <ButtonLink href="/contact" variant="outline">
              Discuss an integration
            </ButtonLink>
          }
        />
        <FeatureGrid columns={3} className="mt-12">
          {categories.map((category) => (
            <FeatureCard
              key={category.name}
              icon={category.icon}
              title={category.name}
            >
              {category.description}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section tone="primary-dark">
        <DemoFeature
          eyebrow="Build on CARE"
          title="From an idea to your first plugin."
          clip="build-on-care"
          clipLabel="The Build on CARE developer hub with scaffolds, docs and reference plugins"
          points={[
            'A plugin scaffold with frontend and backend templates',
            'Plugin docs and AI coding skills for your coding agent',
            'Reference plugins: Care Filly (backend) and Care AI Vision (frontend)',
            'Build and demo with synthetic data',
          ]}
          link={{ href: '/build-on-care', label: 'Open Build on CARE' }}
        >
          Everything a team needs to build a CARE plugin, in one place.
        </DemoFeature>
      </Section>

      <CtaBand
        title="Have a workflow CARE doesn’t cover yet?"
        lead="Build it as an app, or tell us what your deployment needs. Either way the core stays shared."
        primary={{ href: '/build-on-care', label: 'Build on CARE' }}
        secondary={{ href: '/contact', label: 'Discuss an integration' }}
      />
    </main>
  )
}
