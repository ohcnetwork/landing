import type { Metadata } from 'next'

import { AppStoreStrip } from '@/components/app-store/app-store-strip'
import { CareLinks, ClipRail, ScreenScene } from '@/components/product'
import {
  ButtonLink,
  CtaBand,
  MediaHero,
  PhotoCards,
  Section,
  SectionHeader,
  TextPoints,
} from '@/components/site'
import { getCatalogueApps } from '@/lib/app-store-data'
import { siteOpenGraph } from '@/lib/share-metadata'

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

const categories = [
  {
    name: 'National & ID',
    description: 'ABDM, Aadhaar, national ID systems',
  },
  {
    name: 'Telemetry & video',
    description: 'ONVIF, RTSP, medical device integration, video visits',
  },
  {
    name: 'Documentation & AI',
    description: 'AI scribe, document extraction, clinical notes',
  },
  {
    name: 'Labs & diagnostics',
    description: 'Lab equipment, diagnostic tools, results',
  },
  {
    name: 'Pharmacy & supply',
    description: 'Inventory, procurement, supply chain',
  },
  {
    name: 'Imaging',
    description: 'DICOM, PACS, medical imaging systems',
  },
  {
    name: 'Payments',
    description: 'Billing, insurance, payment gateways',
  },
  {
    name: 'Messaging',
    description: 'SMS, email, notification systems',
  },
  {
    name: 'Data & dashboards',
    description: 'Product analytics, reporting, business intelligence',
  },
]

export default async function AppsIntegrations() {
  const apps = await getCatalogueApps()
  return (
    <main>
      <MediaHero
        poster="/field/teleicu-pointing.webp"
        position="object-[65%_40%]"
        label="A specialist at the TeleICU hub in Ranchi points at a patient’s live bedside camera feed in CARE"
        eyebrow="Apps & Integrations"
        title="Extend CARE,"
        accent="without forking it."
        lead="Cameras, ID systems, video visits, AI and new kinds of charts, installed from the App Store while the core stays shared."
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
      >
        <CareLinks current="/product/apps-integrations" />
      </MediaHero>

      <Section aria-labelledby="store-title">
        <h2 id="store-title" className="sr-only">
          Apps in the CARE App Store
        </h2>
        <AppStoreStrip apps={apps} eyebrow="Install today, from inside CARE" />
      </Section>

      <Section tone="muted" aria-labelledby="in-use-title">
        <SectionHeader
          titleId="in-use-title"
          eyebrow="Running in states today"
          title="Integrations that hospitals already depend on."
        />
        <PhotoCards
          columns={3}
          className="mt-12"
          cards={[
            {
              src: '/field/ramgarh-registration-queue.webp',
              alt: 'Patients queue at the registration counter of Sadar Hospital, Ramgarh',
              title: 'ABDM and ABHA',
              text: 'ABDM M1 to M3 workflows, from ABHA at the registration counter, through a plugin.',
            },
            {
              src: '/field/teleicu-hub-wide.webp',
              alt: 'Specialists at the TeleICU hub watching live feeds from district ICUs',
              title: 'TeleICU cameras and monitors',
              text: 'ONVIF cameras and vitals monitors for hub-and-spoke critical care.',
              href: '/solutions/teleicu',
            },
            {
              src: '/field/ai-scribe-alt.webp',
              alt: 'Conditions coded by the CARE AI scribe, shown on screen',
              title: 'AI documentation',
              text: 'Filly and Vision fill forms from speech and paper, with review before save.',
              href: '/product/care-ai',
            },
          ]}
        />
      </Section>

      <Section aria-labelledby="plugins-title">
        <SectionHeader
          titleId="plugins-title"
          eyebrow="Questionnaire plugins"
          title="A specialty’s chart becomes a question type."
          lead="Form builders drop it into any form in Questionnaire Studio. The answers stay structured data."
        />
        <ClipRail
          columns={4}
          className="mt-12"
          clips={[
            {
              slug: 'dental',
              label:
                'Marking teeth on an interactive dental chart in a CARE form',
              title: 'Dental chart',
              text: 'Mark teeth on an odontogram.',
            },
            {
              slug: 'vision-prescription',
              label: 'Recording a spectacle prescription in a CARE form',
              title: 'Vision prescription',
              text: 'Spectacles and contact lenses.',
            },
            {
              slug: 'pressure-sore',
              label: 'Marking pressure sore locations on a body chart in CARE',
              title: 'Pressure sores',
              text: 'Where, how deep, how big.',
            },
            {
              slug: 'io-balance',
              label: 'Recording fluid intake and output in CARE',
              title: 'Intake & output',
              text: 'Fluid balance through the day.',
            },
          ]}
        />
        <div className="mt-24 sm:mt-32">
          <ScreenScene
            eyebrow="Workspace plugins"
            title="A live bedside camera, as a widget."
            photo={{
              src: '/field/teleicu-team.webp',
              alt: 'The TeleICU team at the hub reviewing patients on screens',
            }}
            place="TeleICU hub, Ranchi, Jharkhand"
            clip={{
              slug: 'ws-teleicu',
              label:
                'A TeleICU workspace with a plugin widget showing the live bedside camera',
            }}
          >
            Plugins add widgets beside vitals, orders and forms. Admins place
            them on any workspace, with their own settings.
          </ScreenScene>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="new-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-5"
            titleId="new-title"
            eyebrow="New in CARE 3.1"
            title="Video visits, and analytics with no patient data."
          />
          <TextPoints
            className="lg:col-span-7"
            items={[
              {
                title: 'Zoom video visits',
                text: 'Switch any schedule to video. Patients join from a secure link; the doctor keeps the encounter form open during the call.',
              },
              {
                title: 'Privacy-safe analytics',
                text: 'Google Analytics and Microsoft Clarity see page shapes only, never names, IDs or searches.',
              },
            ]}
          />
        </div>
      </Section>

      <Section aria-labelledby="categories-title">
        <SectionHeader
          titleId="categories-title"
          eyebrow="Integrate by category"
          title="One plugin model for every kind of system."
          lead="An integration built for one deployment can be reused by the next."
          actions={
            <ButtonLink href="/contact" variant="outline">
              Discuss an integration
            </ButtonLink>
          }
        />
        <TextPoints
          columns={3}
          className="mt-12"
          items={categories.map((c) => ({
            title: c.name,
            text: c.description,
          }))}
        />
      </Section>

      <Section tone="muted" aria-labelledby="build-title">
        <h2 id="build-title" className="sr-only">
          Build on CARE
        </h2>
        <ScreenScene
          reverse
          eyebrow="Build on CARE"
          title="From an idea to your first plugin."
          photo={{
            src: '/field/gh-devs-women.webp',
            alt: 'Two developers working on CARE together at a laptop',
          }}
          place="OHC office, Kerala"
          clip={{
            slug: 'build-on-care',
            label:
              'The Build on CARE developer hub with scaffolds, docs and reference plugins',
          }}
          points={[
            'A scaffold with frontend and backend templates',
            'Docs and AI coding skills for your agent',
            'Reference plugins to copy from',
          ]}
          link={{ href: '/build-on-care', label: 'Open Build on CARE' }}
        />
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
