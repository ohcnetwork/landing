import {
  BookOpen,
  Boxes,
  Code2,
  Database,
  FileCode2,
  GitFork,
  GitPullRequest,
  Github,
  HeartPulse,
  MessageCircle,
  Monitor,
  Network,
  Plug,
  Wrench,
} from 'lucide-react'
import type { Metadata } from 'next'

import { AppStoreStrip } from '@/components/app-store/app-store-strip'
import { ExtensionPoints } from '@/components/developers/extension-points'
import { ResourceCard } from '@/components/developers/resource-card'
import { links } from '@/components/developers/resources'
import { Steps } from '@/components/developers/steps'
import { TextLink } from '@/components/developers/text-link'
import {
  ButtonLink,
  CtaBand,
  DemoClip,
  DemoFeature,
  FeatureCard,
  FeatureGrid,
  LiveStat,
  MediaFrame,
  MediaHero,
  PhotoMosaic,
  Section,
  SectionHeader,
  StatBand,
} from '@/components/site'
import { SubsectionTitle } from '@/components/ui/typography'
import { getCatalogueApps } from '@/lib/app-store-data'
import { pageMetadata } from '@/lib/share-metadata'
import { headline } from '@/lib/stats'

export const metadata: Metadata = pageMetadata({
  title: 'Developers — Contribute to CARE Open Source EMR',
  description:
    'Join the 1,491 contributors building CARE, the open-source, FHIR-aligned EMR. Contribute to the Django and React codebase, or extend CARE 3.1 with plugins from the App Store.',
  keywords:
    'CARE EMR, open source healthcare, Django DRF, React TypeScript, FHIR, healthcare developers, CARE plugins, CARE App Store, questionnaire plugins, EMR development, healthcare API, medical records system',
  path: '/developers',
})

const communityStats = [
  {
    value: '1,491',
    label: 'Contributors',
    detail: 'All time, contributors.ohc.network',
  },
  { value: '6 years', label: 'Built in the open', detail: 'Since 2020' },
  {
    value: '487',
    label: 'Commits in CARE 3.1',
    detail: 'From 35+ contributors',
  },
  {
    value: <LiveStat path="totals.users" />,
    label: 'Health workers use it',
    detail: 'metrics.ohc.network',
  },
]

const learning = [
  {
    title: 'Backend development',
    icon: Database,
    items: [
      {
        label: 'Django documentation',
        href: 'https://docs.djangoproject.com/',
        text: 'The web framework',
      },
      {
        label: 'Django REST Framework',
        href: 'https://www.django-rest-framework.org/',
        text: 'API development',
      },
      {
        label: 'DjangoForAll',
        href: 'https://school.ohc.network/courses/1844',
        text: 'A course on Django and DRF',
      },
      { label: 'FHIR R5', text: 'Healthcare interoperability standards' },
    ],
  },
  {
    title: 'Frontend development',
    icon: Monitor,
    items: [
      {
        label: 'React documentation',
        href: 'https://react.dev/',
        text: 'Official docs and guides',
      },
      {
        label: 'TypeScript documentation',
        href: 'https://www.typescriptlang.org/',
        text: 'Type-safe JavaScript',
      },
      {
        label: 'ReactForAll',
        href: 'https://school.ohc.network/courses/1843',
        text: 'A course on React with TypeScript',
      },
      { label: 'Modern CSS', text: 'Styling and responsive design' },
    ],
  },
  {
    title: 'Web development basics',
    icon: Code2,
    items: [
      {
        label: 'WD101',
        href: 'https://www.pupilfirst.school/courses/1802/curriculum',
        text: 'Web development fundamentals, by pupilfirst.school',
      },
      { label: 'Git and GitHub', text: 'Version control and collaboration' },
      { label: 'HTML, CSS and JavaScript', text: 'Core web technologies' },
      { label: 'Command line', text: 'Terminal and development tools' },
    ],
  },
  {
    title: 'Healthcare domain',
    icon: HeartPulse,
    items: [
      { label: 'EMR systems', text: 'Electronic medical records basics' },
      {
        label: 'Healthcare standards',
        href: '/product/standards-architecture',
        text: 'FHIR, HL7, SNOMED CT, LOINC',
      },
      { label: 'Medical workflows', text: 'How patient care is delivered' },
      {
        label: 'Data privacy',
        text: 'Healthcare privacy and compliance',
      },
    ],
  },
]

function Hero() {
  return (
    <MediaHero
      sources={[
        { src: '/developers/reel/reel-960.mp4', media: '(max-width: 1024px)' },
        { src: '/developers/reel/reel.mp4' },
      ]}
      poster="/developers/reel/reel.webp"
      label="CARE engineers at work in the office during CARE Matcha: a code editor, pairing at a desk, laughing over a phone, planning at the whiteboard"
      eyebrow="Developers"
      title="Write code"
      accent="that nurses use."
      lead={`CARE is an open-source, FHIR-aligned EMR in Django and React, used by ${headline.users} health workers and built by 1,491 contributors.`}
      actions={
        <>
          <ButtonLink href={links.github} size="xl" external>
            <Github className="size-4" aria-hidden="true" />
            Star us on GitHub
          </ButtonLink>
          <ButtonLink href={links.slack} size="xl" variant="outline" external>
            <MessageCircle className="size-4" aria-hidden="true" />
            Join Slack
          </ButtonLink>
        </>
      }
    >
      <p className="mt-6 text-sm/6 text-muted-foreground">
        New here? Read the{' '}
        <TextLink href={links.docs} arrow={false}>
          developer docs
        </TextLink>{' '}
        or jump to{' '}
        <TextLink href="#get-started" arrow={false}>
          setup
        </TextLink>
        .
      </p>
    </MediaHero>
  )
}

function TwoPaths() {
  return (
    <Section aria-labelledby="paths-title">
      <SectionHeader
        eyebrow="Two ways in"
        title="Improve the shared core, or build on top of it."
        lead="Most contributors start with an issue in the core. Teams with a workflow of their own build a plugin instead, without forking."
        titleId="paths-title"
      />
      <FeatureGrid columns={2} className="mt-12">
        <FeatureCard
          icon={GitPullRequest}
          title="Contribute to CARE"
          href="#contribute"
          linkLabel="How to contribute"
        >
          Pick up an issue in the Django backend or the React frontend, open a
          pull request and work with maintainers through review. Your change
          ships to every deployment.
        </FeatureCard>
        <FeatureCard
          icon={Plug}
          title="Build on CARE"
          href="/build-on-care"
          linkLabel="Go to Build on CARE"
        >
          Create a frontend app, a backend plugin or an integration with the
          scaffold, the plugin docs, AI coding skills and two reference plugins.
        </FeatureCard>
      </FeatureGrid>
    </Section>
  )
}

function Community() {
  return (
    <Section tone="ink" aria-labelledby="community-title">
      <SectionHeader
        eyebrow="Open source community"
        title="Built in the open, by 1,491 people."
        lead="Every commit, pull request and review is public."
        titleId="community-title"
        actions={
          <>
            <ButtonLink href={links.contributors} external size="lg">
              contributors.ohc.network
            </ButtonLink>
            <ButtonLink
              href={links.metrics}
              external
              size="lg"
              variant="outline"
            >
              metrics.ohc.network
            </ButtonLink>
          </>
        }
      />
      <PhotoMosaic
        className="mt-12"
        tiles={[
          {
            src: '/blog/activities/dev-days-ernakulam-calicut/cover.jpg',
            alt: 'Contributors at a CARE Dev Day in Kerala',
            caption: 'CARE Dev Days',
            meta: 'Ernakulam and Calicut',
          },
          {
            src: '/field/indiafoss-podium.webp',
            alt: 'Vignesh Hari with the Maintainer of the Year award at IndiaFOSS 2026',
            position: 'object-[72%_20%]',
            caption: 'Maintainer of the Year',
            meta: 'IndiaFOSS 2026',
          },
          {
            src: '/field/care-stall-team.webp',
            alt: 'The CARE team at their stall at IndiaFOSS 2026',
            position: 'object-[50%_25%]',
            caption: 'The CARE stall',
            meta: 'IndiaFOSS 2026',
          },
          {
            src: '/blog/activities/dev-days-ernakulam-calicut/calicut.jpg',
            alt: 'Contributors at a CARE Dev Day in Calicut',
            caption: 'Contributors in Calicut',
            meta: 'Dev Day',
            wide: true,
          },
        ]}
      />
      <StatBand className="mt-12" stats={communityStats} />
      <div className="mt-12">
        <MediaFrame>
          <DemoClip
            slug="contributors"
            label="The contributors dashboard at contributors.ohc.network: contributor totals, activity trend and recent pull requests"
          />
        </MediaFrame>
      </div>
      <p className="mt-4 text-sm/6 text-muted-foreground">
        Figures from contributors.ohc.network and metrics.ohc.network, December
        2026.
      </p>
    </Section>
  )
}

function TechStack() {
  return (
    <Section aria-labelledby="stack-title">
      <SectionHeader
        eyebrow="Tech stack"
        title="Modern, typed, and built on open standards."
        lead="Two repositories, one platform. The data model follows FHIR, so what you build speaks the same language as the rest of the health system."
        titleId="stack-title"
      />
      <FeatureGrid columns={3} className="mt-12">
        <ResourceCard
          kind="Backend"
          icon={Database}
          title="Django REST Framework"
          href={links.backendRepo}
          action="ohcnetwork/care"
        >
          Powers CARE&apos;s API, data model, permissions and the plugin manager
          for backend apps.
        </ResourceCard>
        <ResourceCard
          kind="Frontend"
          icon={Monitor}
          title="React TypeScript"
          href={links.frontendRepo}
          action="ohcnetwork/care_fe"
        >
          A type-safe interface built on CareUI, with plugins delivered through
          module federation.
        </ResourceCard>
        <ResourceCard
          kind="Standards"
          icon={Network}
          title="FHIR-aligned architecture"
          href="/product/standards-architecture"
          action="Standards & architecture"
        >
          Resources modelled on FHIR, with SNOMED CT, LOINC and UCUM terminology
          bindings.
        </ResourceCard>
      </FeatureGrid>
    </Section>
  )
}

async function Extend() {
  const apps = await getCatalogueApps()
  return (
    <Section tone="muted" aria-labelledby="extend-title">
      <SectionHeader
        eyebrow="New in CARE 3.1"
        title="Extend CARE without changing the core."
        lead="Plugins now install at runtime from the App Store and plug into forms, workspaces and navigation."
        titleId="extend-title"
      />
      <div className="mt-16 space-y-20 sm:space-y-28">
        <DemoFeature
          eyebrow="App Store"
          title="Install a plugin from inside CARE."
          clip="app-store"
          clipLabel="Browsing the App Store in CARE, opening an app and installing it"
          points={[
            'Find apps under Admin › Apps, by featured picks, tags or search',
            'CARE checks the app’s server plugin and asks for its settings before installing',
            'No rebuild and no redeploy; updates arrive from the App Store',
          ]}
          link={{ href: '/apps', label: 'Browse the App Store' }}
        >
          Deployments switch plugins on from the App Store. Your plugin reaches
          a hospital without a new release of CARE.
        </DemoFeature>
        <DemoFeature
          reverse
          eyebrow="Questionnaire plugins"
          title="Add a new kind of question to any form."
          clip="questionnaire-plugin"
          clipLabel="Adding a plugin question type to a form in Questionnaire Studio"
          points={[
            'Plugin question types appear in Questionnaire Studio',
            'Answers are saved as structured data with the encounter',
            'Dental odontogram, vision prescription, pressure sore chart and intake/output balance are built this way',
          ]}
          link={{ href: '/build-on-care', label: 'Build your own' }}
        >
          When a specialty needs a chart, not a text box, a questionnaire plugin
          gives it one, and every form can use it.
        </DemoFeature>
        <DemoFeature
          eyebrow="Workspace plugins"
          title="Put your widget on the encounter screen."
          clip="ws-teleicu"
          clipLabel="A TeleICU workspace with a plugin widget showing the live bedside camera"
          points={[
            'Register encounter widgets in your plugin manifest',
            'Give each widget a settings form from a JSON schema',
            'Admins add it to any workspace in Workspace Studio',
          ]}
        >
          A workspace plugin adds widgets that sit beside vitals, responses and
          orders. The CARE 3.1 TeleICU demo uses one for the live bedside
          camera; Care Widgets uses one for AI briefs and NEWS2.
        </DemoFeature>
      </div>
      <AppStoreStrip
        apps={apps}
        eyebrow="Already in the App Store"
        className="mt-20 sm:mt-28"
      />
      <SubsectionTitle as="h3" className="mt-20 sm:mt-28">
        Where your plugin can attach
      </SubsectionTitle>
      <ExtensionPoints className="mt-8" />
    </Section>
  )
}

function WhatYouCanBuild() {
  const items = [
    {
      icon: Plug,
      title: 'Plugins',
      text: 'TeleICU (ONVIF), ABDM M1–M3, Care Scribe, Zoom virtual encounters, analytics and more.',
    },
    {
      icon: Boxes,
      title: 'Modules',
      text: 'LMIS, pharmacy, billing, dashboards and custom modules.',
    },
    {
      icon: FileCode2,
      title: 'Forms & terminologies',
      text: 'Forms mapped to FHIR, and terminology bridges for SNOMED CT, LOINC and UCUM.',
    },
    {
      icon: Wrench,
      title: 'Integrations',
      text: 'Connect existing systems, devices and third-party services.',
    },
  ]
  return (
    <Section aria-labelledby="build-title">
      <SectionHeader
        eyebrow="What you can build"
        title="Plugins, modules and integrations that extend CARE."
        titleId="build-title"
        actions={
          <ButtonLink href="/build-on-care" size="lg">
            Start building on CARE
          </ButtonLink>
        }
      />
      <FeatureGrid columns={4} className="mt-12">
        {items.map((item) => (
          <FeatureCard key={item.title} icon={item.icon} title={item.title}>
            {item.text}
          </FeatureCard>
        ))}
      </FeatureGrid>
    </Section>
  )
}

function Prerequisites() {
  const columns = [
    {
      title: 'Basic requirements',
      items: [
        'Git and GitHub familiarity',
        'Basic web development knowledge',
        'HTML, CSS and JavaScript',
        'Command line basics',
      ],
    },
    {
      title: 'Development tools',
      items: [
        'VS Code or your preferred editor',
        'Node.js and Python environments',
        'Docker for containerisation',
        'Git for version control',
      ],
    },
  ]
  return (
    <Section tone="muted" aria-labelledby="prereq-title">
      <SectionHeader
        eyebrow="Prerequisites"
        title="What you need before you contribute."
        titleId="prereq-title"
      />
      <div className="mt-12 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3">
        {columns.map((column) => (
          <div
            key={column.title}
            className="rounded-xl border border-border bg-card p-6 shadow-xs"
          >
            <h3 className="text-lg/7 font-semibold text-foreground">
              {column.title}
            </h3>
            <ul className="mt-4 space-y-2 text-sm/6 text-muted-foreground sm:text-base/7">
              {column.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="rounded-xl border border-primary-200 bg-primary-50 p-6 shadow-xs">
          <h3 className="text-lg/7 font-semibold text-foreground">
            New to web development?
          </h3>
          <p className="mt-2 text-sm/6 text-muted-foreground sm:text-base/7">
            Start with these free courses:
          </p>
          <ul className="mt-4 space-y-3 text-sm/6 sm:text-base/7">
            <li>
              <TextLink href="https://www.pupilfirst.school/courses/1802/curriculum">
                WD101 by pupilfirst.school
              </TextLink>
            </li>
            <li>
              <TextLink href="https://school.ohc.network/courses/1844">
                DjangoForAll for Django and DRF
              </TextLink>
            </li>
            <li>
              <TextLink href="https://school.ohc.network/courses/1843">
                ReactForAll for React TypeScript
              </TextLink>
            </li>
          </ul>
        </div>
      </div>
    </Section>
  )
}

function GetStarted() {
  return (
    <Section id="get-started" aria-labelledby="start-title">
      <SectionHeader
        eyebrow="Get started"
        title="Set up CARE on your machine."
        lead="Clone both repositories and follow their getting-started guides. Then find an issue and say hello on Slack."
        titleId="start-title"
      />
      <FeatureGrid columns={2} className="mt-12">
        <ResourceCard
          kind="Setup"
          icon={Database}
          title="Backend setup"
          href={links.backendSetup}
          action="Backend installation guide"
        >
          Follow the installation guide for the Django backend.
        </ResourceCard>
        <ResourceCard
          kind="Setup"
          icon={Monitor}
          title="Frontend setup"
          href={links.frontendSetup}
          action="Frontend installation guide"
        >
          Follow the installation guide for the React frontend.
        </ResourceCard>
        <ResourceCard
          kind="GitHub"
          icon={Github}
          title="Find an issue"
          href={links.issues}
          action="Browse issues"
        >
          Look for issues labelled &lsquo;good first issue&rsquo; and claim one
          to start contributing.
        </ResourceCard>
        <ResourceCard
          kind="Community"
          icon={MessageCircle}
          title="Join Slack"
          href={links.slack}
          action="slack.ohc.network"
        >
          Connect with maintainers and contributors for discussion, help and
          collaboration.
        </ResourceCard>
      </FeatureGrid>
    </Section>
  )
}

function Contribute() {
  return (
    <Section tone="muted" id="contribute" aria-labelledby="contribute-title">
      <SectionHeader
        eyebrow="How to contribute"
        title="From an issue to a merged pull request."
        titleId="contribute-title"
      />
      <Steps
        className="mt-12"
        steps={[
          {
            title: 'Find an issue',
            children: (
              <>
                <p>
                  Browse issues on GitHub and look for the &lsquo;good first
                  issue&rsquo; label.
                </p>
                <p>
                  <TextLink href={links.issues}>care_fe issues</TextLink>
                </p>
              </>
            ),
          },
          {
            title: 'Claim the issue',
            children: (
              <p>
                Comment with your understanding and your approach, and ask to be
                assigned.
              </p>
            ),
          },
          {
            title: 'Work on the issue',
            children: (
              <p>
                Fork the repository, create a branch and write the change with
                tests.
              </p>
            ),
          },
          {
            title: 'Submit a pull request',
            children: (
              <p>
                Open a draft pull request early, then request review when it is
                ready.
              </p>
            ),
          },
        ]}
      />
      <div className="mt-8 flex items-center gap-3 text-sm/6 text-muted-foreground sm:text-base/7">
        <GitFork className="size-5 shrink-0 text-primary" aria-hidden="true" />
        <p>
          Your activity shows up on{' '}
          <TextLink href={links.contributors} arrow={false}>
            contributors.ohc.network
          </TextLink>
          , with points and badges along the way.
        </p>
      </div>
    </Section>
  )
}

function Learning() {
  return (
    <Section aria-labelledby="learning-title">
      <SectionHeader
        eyebrow="Learning resources"
        title="Everything you need to learn the stack."
        titleId="learning-title"
        actions={
          <ButtonLink href={links.docs} external size="lg" variant="outline">
            <BookOpen className="size-4" aria-hidden="true" />
            docs.ohc.network
          </ButtonLink>
        }
      />
      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
        {learning.map((group) => (
          <div
            key={group.title}
            className="rounded-xl border border-border bg-card p-6 shadow-xs"
          >
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary-50 text-primary-800 ring-1 ring-primary-100 ring-inset">
              <group.icon
                className="size-5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </div>
            <h3 className="mt-5 text-lg/7 font-semibold text-foreground">
              {group.title}
            </h3>
            <dl className="mt-4 space-y-4">
              {group.items.map((item) => (
                <div key={item.label}>
                  <dt className="text-sm/6 font-semibold">
                    {item.href ? (
                      <TextLink href={item.href}>{item.label}</TextLink>
                    ) : (
                      <span className="text-foreground">{item.label}</span>
                    )}
                  </dt>
                  <dd className="text-sm/6 text-muted-foreground">
                    {item.text}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </Section>
  )
}

export default function Developers() {
  return (
    <main>
      <Hero />
      <TwoPaths />
      <Extend />
      <TechStack />
      <Community />
      <WhatYouCanBuild />
      <Prerequisites />
      <GetStarted />
      <Contribute />
      <Learning />
      <CtaBand
        eyebrow="Open source, MIT licensed"
        title="Help build the healthcare commons."
        lead="Start with one issue. Ask questions on Slack. Maintainers review every change."
        primary={{ href: links.issues, label: 'Find an issue', external: true }}
        secondary={{ href: '/build-on-care', label: 'Build on CARE' }}
      />
    </main>
  )
}
