import {
  ArrowDown,
  BookOpen,
  Bot,
  Check,
  Code2,
  FileCode2,
  GitBranch,
  Layers3,
  Plug,
  Server,
  ShieldCheck,
  Workflow,
} from 'lucide-react'
import type { Metadata } from 'next'

import { AppStoreStrip } from '@/components/app-store/app-store-strip'
import { ExtensionPoints } from '@/components/developers/extension-points'
import { ResourceCard } from '@/components/developers/resource-card'
import { bootstrapUrl, resources } from '@/components/developers/resources'
import { StarterPrompt } from '@/components/developers/starter-prompt'
import { Steps } from '@/components/developers/steps'
import { TextLink } from '@/components/developers/text-link'
import { Walkthrough } from '@/components/developers/walkthrough'
import {
  ButtonLink,
  CtaBand,
  DemoClip,
  DemoFeature,
  FeatureCard,
  FeatureGrid,
  MediaFrame,
  PageHero,
  Section,
  SectionHeader,
} from '@/components/site'
import { SubsectionTitle } from '@/components/ui/typography'
import { getCatalogueApps } from '@/lib/app-store-data'

const title = 'Build on CARE | Open Healthcare Network'
const description =
  'Build plugins, integrations and AI-assisted workflows on CARE 3.1. Install from the App Store at runtime, add question types and widgets, and start with the plugin scaffold, docs, AI coding skills and reference plugins.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: 'https://ohc.network/build-on-care' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: 'https://ohc.network/build-on-care',
    siteName: 'Open Healthcare Network',
    images: [
      {
        url: '/og/ohc-landing-cover.png',
        width: 2548,
        height: 1238,
        alt: 'Open Healthcare Network — Digital Public Goods for Healthcare',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og/ohc-landing-cover.png'],
  },
}

function Hero() {
  return (
    <PageHero
      eyebrow="Build on CARE"
      title="Build your next healthcare application on CARE."
      lead="Create plugins, integrations and AI-assisted workflows on an open-source healthcare platform. Start with the walkthrough, use the developer tools, and bring your idea to life."
      size="page"
      layout="split"
      actions={
        <>
          <ButtonLink href="#start-building" size="xl">
            Start building
          </ButtonLink>
          <ButtonLink
            href={resources.docs.href}
            size="xl"
            variant="outline"
            external
          >
            Read the plugin docs
          </ButtonLink>
        </>
      }
      media={
        <DemoClip
          slug="build-on-care"
          label="A tour of the Build on CARE developer hub: extension types, the first-plugin path, the toolkit and reference implementations"
          priority
        />
      }
    >
      <nav aria-label="On this page" className="flex flex-wrap gap-x-6 gap-y-2">
        {[
          ['#walkthrough', 'Watch'],
          ['#architecture', 'Understand'],
          ['#start-building', 'Build'],
          ['#examples', 'Explore'],
        ].map(([href, label]) => (
          <a
            key={href}
            href={href}
            className="inline-flex items-center gap-1 rounded-sm text-sm font-semibold text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            {label}
            <ArrowDown className="size-3.5" aria-hidden="true" />
          </a>
        ))}
      </nav>
    </PageHero>
  )
}

function BuildingBlocks() {
  const core = [
    'Patients & encounters',
    'Forms & questionnaires',
    'Scheduling',
    'Facilities & organizations',
  ]
  return (
    <figure
      aria-labelledby="blocks-caption"
      className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-4 shadow-xs sm:p-6"
    >
      <ol className="space-y-3">
        <li className="rounded-xl bg-muted p-5">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            01 · The foundation
          </p>
          <div className="mt-2 flex items-center gap-2">
            <Layers3 className="size-5 text-primary" aria-hidden="true" />
            <p className="text-lg/7 font-semibold text-foreground">CARE Core</p>
          </div>
          <ul className="mt-3 flex flex-wrap gap-2">
            {core.map((item) => (
              <li
                key={item}
                className="rounded-md border border-border bg-card px-2.5 py-1 text-sm text-muted-foreground"
              >
                {item}
              </li>
            ))}
          </ul>
        </li>
        <li
          aria-hidden="true"
          className="flex justify-center text-muted-foreground"
        >
          <ArrowDown className="size-4" />
        </li>
        <li className="rounded-xl border-2 border-dashed border-primary-300 bg-primary-50 p-5">
          <p className="text-xs font-semibold tracking-wide text-primary-800 uppercase">
            02 · Your extension
          </p>
          <div className="mt-2 flex items-center gap-2">
            <Code2 className="size-5 text-primary" aria-hidden="true" />
            <p className="text-lg/7 font-semibold text-foreground">
              Frontend / Backend / Integration
            </p>
          </div>
          <p className="mt-1 text-sm/6 text-muted-foreground">
            Choose what your workflow needs.
          </p>
        </li>
        <li
          aria-hidden="true"
          className="flex justify-center text-muted-foreground"
        >
          <ArrowDown className="size-4" />
        </li>
        <li className="tone-primary-dark rounded-xl bg-background p-5 text-foreground">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            03 · The experience
          </p>
          <div className="mt-2 flex items-center gap-2">
            <Workflow className="size-5 text-primary" aria-hidden="true" />
            <p className="text-lg/7 font-semibold">A useful workflow</p>
          </div>
          <p className="mt-1 text-sm/6 text-muted-foreground">
            For a care team, an administrator, or the people you build for.
          </p>
        </li>
      </ol>
      <figcaption
        id="blocks-caption"
        className="mt-4 text-center text-sm/6 text-muted-foreground"
      >
        CARE Core provides shared healthcare capabilities. Add the frontend,
        backend or integration your feature needs to create a focused workflow.
      </figcaption>
    </figure>
  )
}

function WalkthroughSection() {
  return (
    <Section id="walkthrough" aria-labelledby="walkthrough-title">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="The walkthrough"
            title="See how to build on CARE."
            lead="A walkthrough to help you get started with CARE's developer tools and plugin ecosystem. Get oriented, then take the next step with the scaffold and documentation below."
            titleId="walkthrough-title"
          />
          <p className="mt-6">
            <TextLink href="#start-building">
              Go to the getting-started path
            </TextLink>
          </p>
        </div>
        <div className="lg:col-span-7">
          <MediaFrame>
            <Walkthrough />
          </MediaFrame>
        </div>
      </div>
    </Section>
  )
}

function Architecture() {
  const extensions = [
    {
      icon: Code2,
      title: 'Frontend plugins',
      text: 'Add the interface your users need: a view, a navigation entry, a question type, a workspace widget or a component in an existing workflow.',
      detail: (
        <>
          React apps declare supported extension points in a{' '}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-[0.85em] text-foreground">
            manifest.tsx
          </code>{' '}
          and are delivered through Vite module federation.
        </>
      ),
    },
    {
      icon: Server,
      title: 'Backend plugins',
      text: 'Add server-side logic, APIs, or a connection to an external service. Keep service credentials on the server.',
      detail:
        "Django apps register with CARE's PlugManager and expose their own namespaced API routes.",
    },
    {
      icon: Plug,
      title: 'Integrations',
      text: 'Connect a device or another system to a focused CARE workflow using the available APIs and extension points.',
      detail:
        'Use a frontend, a backend, or both as needed. Check the supported interfaces for your target CARE version.',
    },
  ]
  return (
    <Section
      tone="muted"
      id="architecture"
      aria-labelledby="architecture-title"
    >
      <SectionHeader
        eyebrow="The platform"
        title="Extend the platform. Build your workflow."
        lead="Reuse CARE's patient and encounter data, forms, scheduling and organisational structure. Keep your extension focused on the new experience you want to create."
        titleId="architecture-title"
      />
      <div className="mt-12">
        <BuildingBlocks />
      </div>
      <FeatureGrid columns={3} className="mt-12">
        {extensions.map((item) => (
          <FeatureCard key={item.title} icon={item.icon} title={item.title}>
            <p>{item.text}</p>
            <p className="mt-4 border-t border-border pt-4 text-sm/6">
              {item.detail}
            </p>
          </FeatureCard>
        ))}
      </FeatureGrid>
      <div className="mt-8 flex flex-col gap-2 text-sm/6 text-muted-foreground sm:flex-row sm:items-center sm:gap-4 sm:text-base/7">
        <p>
          Not every feature needs both a frontend and a backend plugin. Some
          ideas may need changes to core.
        </p>
        <TextLink href={resources.docs.href} className="shrink-0">
          Explore the architecture
        </TextLink>
      </div>
    </Section>
  )
}

async function WhatsNew() {
  const apps = await getCatalogueApps()
  return (
    <Section aria-labelledby="new-title">
      <SectionHeader
        eyebrow="New in CARE 3.1"
        title="Your plugin, installed at runtime."
        lead="CARE 3.1 opens more of the product to plugins, and lets deployments switch them on without a rebuild."
        titleId="new-title"
      />
      <div className="mt-16 space-y-20 sm:space-y-28">
        <DemoFeature
          eyebrow="App Store"
          title="Ship to hospitals without a CARE release."
          clip="app-store"
          clipLabel="Browsing the App Store in CARE, opening an app and installing it"
          points={[
            'Admins find your plugin in the Store, by tag or search, and install it from inside CARE',
            'CARE checks for your server plugin and asks for its settings first',
            'No rebuild, no redeploy: updates reach every deployment from the App Store',
          ]}
          link={{
            href: '/releases/care-matcha',
            label: 'See what is new in CARE 3.1',
          }}
        >
          Publish your plugin as a remote, and a deployment turns it on from the
          App Store with its own settings.
        </DemoFeature>
        <DemoFeature
          reverse
          eyebrow="Questionnaire plugins"
          title="Give a specialty the input it needs."
          clip="questionnaire-plugin"
          clipLabel="A plugin question type being added to a form in Questionnaire Studio"
          points={[
            'New question types appear in Questionnaire Studio for any form',
            'Answers are saved as structured data',
            'Dental odontogram, vision prescription, pressure sore chart and intake/output balance ship this way',
          ]}
        >
          A questionnaire plugin turns a chart or a calculator into a question
          type, so form builders can use it anywhere without code.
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

function GettingStarted() {
  return (
    <Section tone="muted" id="start-building" aria-labelledby="start-title">
      <SectionHeader
        eyebrow="Your first build"
        title="From an idea to your first plugin."
        lead="Start small. Make one workflow work from end to end."
        titleId="start-title"
      />
      <Steps
        className="mt-12"
        steps={[
          {
            title: 'Choose a focused workflow',
            children: (
              <p>
                Define the user, their problem, and one useful outcome. Choose a
                small feature you can demonstrate with synthetic data.
              </p>
            ),
          },
          {
            title: 'Set up your workspace',
            children: (
              <>
                <p>
                  The CARE scaffold brings together plugin-building guidance and
                  frontend and backend templates in an isolated development
                  workspace.
                </p>
                <p className="text-sm/6">
                  Have Git, Node.js/npm, Python 3, and Docker with Compose
                  available. Check the setup instructions for required versions.
                </p>
                <p className="flex flex-col gap-1">
                  <TextLink href={resources.scaffold.href}>
                    Open the scaffold
                  </TextLink>
                  <TextLink href={bootstrapUrl}>Setup instructions</TextLink>
                </p>
              </>
            ),
          },
          {
            title: 'Build with the right tools',
            children: (
              <>
                <p>
                  <strong className="font-semibold text-foreground">
                    With an AI coding agent:
                  </strong>{' '}
                  use the starter prompt and let the scaffold&apos;s guidance
                  shape your implementation.
                </p>
                <p>
                  <strong className="font-semibold text-foreground">
                    With the documentation:
                  </strong>{' '}
                  follow the plugin guide and use the templates.
                </p>
                <p>
                  <TextLink href={resources.docs.href}>
                    Read the plugin guide
                  </TextLink>
                </p>
              </>
            ),
          },
          {
            title: 'Test the workflow',
            children: (
              <p>
                Run the demo end to end. Check permissions, write clear setup
                instructions, and document limitations. A working prototype is
                the starting point for further validation.
              </p>
            ),
          },
        ]}
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <StarterPrompt />
        </div>
        <aside className="rounded-2xl border border-primary-200 bg-primary-50 p-6 lg:col-span-4">
          <ShieldCheck className="size-6 text-primary" aria-hidden="true" />
          <h3 className="mt-4 text-lg/7 font-semibold text-foreground">
            Build with synthetic data.
          </h3>
          <p className="mt-2 text-sm/6 text-muted-foreground sm:text-base/7">
            Use synthetic data while developing and demonstrating your project.
            Before using a solution in clinical care, validate the workflow and
            review security, access controls, privacy and operational
            requirements.
          </p>
        </aside>
      </div>
    </Section>
  )
}

function Toolkit() {
  const icons = {
    scaffold: Layers3,
    docs: BookOpen,
    skills: Bot,
    backendTemplate: FileCode2,
  }
  const items = ['scaffold', 'docs', 'skills', 'backendTemplate'] as const
  return (
    <Section id="resources" aria-labelledby="resources-title">
      <SectionHeader
        eyebrow="The toolkit"
        title="Keep these within reach."
        lead="A short path to the source. Start with the scaffold and the docs; go deeper when your idea needs it."
        titleId="resources-title"
      />
      <FeatureGrid columns={4} className="mt-12">
        {items.map((key) => {
          const resource = resources[key]
          return (
            <ResourceCard
              key={key}
              kind={resource.kind}
              icon={icons[key]}
              title={resource.title}
              href={resource.href}
              action={resource.action}
            >
              {resource.description}
            </ResourceCard>
          )
        })}
      </FeatureGrid>
    </Section>
  )
}

function Examples() {
  const examples = [
    { resource: resources.backendExample, icon: GitBranch },
    { resource: resources.frontendExample, icon: Code2 },
  ]
  return (
    <Section tone="muted" id="examples" aria-labelledby="examples-title">
      <SectionHeader
        eyebrow="In the open"
        title="Real code. Useful starting points."
        lead="Look inside two extensions to see how the pieces fit. These are reference implementations; check their setup, dependencies and compatibility with your CARE version."
        titleId="examples-title"
      />
      <FeatureGrid columns={2} className="mt-12">
        {examples.map(({ resource, icon }) => (
          <ResourceCard
            key={resource.href}
            kind={resource.kind}
            icon={icon}
            title={resource.title}
            href={resource.href}
            action={resource.action}
            meta={resource.repository}
          >
            <p>{resource.description}</p>
            <p className="mt-2 font-medium text-foreground">
              {resource.detail}
            </p>
          </ResourceCard>
        ))}
      </FeatureGrid>
    </Section>
  )
}

function Ideas() {
  const ideas = [
    'A care-team view for follow-ups and coordination',
    'An integration with a device or external service',
    'AI-assisted documentation with human review',
    'A focused operational dashboard',
  ]
  const checklist = [
    'Problem & intended user',
    'Working workflow',
    'Setup instructions',
    'Synthetic sample data',
    'Known limitations',
  ]
  return (
    <Section aria-labelledby="ideas-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeader
            eyebrow="Ideas to explore"
            title="What will you build?"
            lead="Find a small problem worth solving. Use these ideas as a starting point."
            titleId="ideas-title"
          />
          <ol className="mt-10 divide-y divide-border border-y border-border">
            {ideas.map((idea, index) => (
              <li
                key={idea}
                className="flex items-baseline gap-4 py-4 text-base/7 text-foreground sm:text-lg/8"
              >
                <span className="font-mono text-sm text-muted-foreground tabular-nums">
                  0{index + 1}
                </span>
                {idea}
              </li>
            ))}
          </ol>
        </div>
        <aside className="self-start rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8 lg:col-span-5">
          <h3 className="text-xl/7 font-semibold text-foreground">
            Building at a hackathon?
          </h3>
          <p className="mt-2 text-sm/6 text-muted-foreground sm:text-base/7">
            Start with one workflow, use synthetic data, and make the demo easy
            for someone else to run.
          </p>
          <p className="mt-6 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Your demo checklist
          </p>
          <ul className="mt-3 space-y-2">
            {checklist.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm/6 text-foreground sm:text-base/7"
              >
                <Check
                  className="size-4 shrink-0 text-primary"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  )
}

export default function BuildOnCarePage() {
  return (
    <main>
      <Hero />
      <WalkthroughSection />
      <Architecture />
      <WhatsNew />
      <GettingStarted />
      <Toolkit />
      <Examples />
      <Ideas />
      <CtaBand
        eyebrow="Built in the open. Built to be extended."
        title="Bring your idea to CARE."
        lead="Start with the scaffold, explore an example, and build a focused workflow. Want to improve the shared platform instead? Contribute to CARE."
        primary={{ href: '#start-building', label: 'Start building' }}
        secondary={{ href: '/developers', label: 'Contribute to CARE' }}
      />
    </main>
  )
}
