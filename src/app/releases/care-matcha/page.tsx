import {
  ArrowRight,
  ArrowUpRight,
  Github,
  PlayCircle,
  Presentation,
} from 'lucide-react'
import type { Metadata } from 'next'

import { HeroReel } from '@/components/home/hero-reel'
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
  StatBand,
} from '@/components/site'
import { Badge } from '@/components/ui/badge'
import { Muted } from '@/components/ui/typography'
import { siteOpenGraph, siteTwitter } from '@/lib/share-metadata'

import {
  actionRules,
  careToday,
  chapters,
  contributors,
  platform,
  releaseNumbers,
  thanks,
} from './content'
import { ReleaseNotes } from './release-notes'

const release = '/releases/care-matcha'
const keynote = 'https://decks.ohc.network/core/care-3-1-keynote/'
const keynoteVideo =
  'https://www.loom.com/embed/235b63155780496a933f3786e57d9bdf?hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true'
const github = 'https://github.com/ohcnetwork/care_fe'
const experience = 'https://experience.ohc.network/'
const title = 'CARE Matcha · CARE 3.1 release'
const description =
  'CARE 3.1, Matcha: one-screen admissions, forms that act, customisable encounter workspaces, a plugin App Store and CARE AI. See every feature in short demos.'
const shareImage = `${release}/release-card.jpg`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: release },
  openGraph: {
    ...siteOpenGraph,
    url: release,
    title,
    description,
    images: [
      {
        url: shareImage,
        width: 1200,
        height: 630,
        alt: 'CARE Matcha, release 3.1 of the open-source EMR',
      },
    ],
  },
  twitter: {
    ...siteTwitter,
    title,
    description,
    images: [shareImage],
  },
}

function DemoCard({
  slug,
  title,
  children,
}: {
  slug: string
  title: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <article className="flex flex-col">
      <MediaFrame>
        <DemoClip slug={slug} label={`${title} demo`} />
      </MediaFrame>
      <h3 className="mt-5 text-lg/7 font-semibold tracking-tight text-foreground">
        {title}
      </h3>
      <p className="mt-1.5 text-base/7 text-pretty text-muted-foreground">
        {children}
      </p>
    </article>
  )
}

function ActionRules() {
  return (
    <div className="mt-16">
      <h3 className="text-xl/8 font-semibold tracking-tight text-foreground sm:text-2xl/9">
        When the form says this, CARE does that.
      </h3>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {actionRules.map((r) => (
          <li
            key={r.when}
            className="rounded-xl border border-border bg-card p-5 shadow-xs"
          >
            <p className="flex items-start gap-2 text-base/7 font-medium text-foreground">
              <Badge variant="primary" size="sm" className="mt-0.5">
                If
              </Badge>
              {r.when}
            </p>
            <ul className="mt-3 space-y-2 border-t border-border pt-3">
              {r.then.map((t) => (
                <li
                  key={t}
                  className="flex gap-2 text-sm/6 text-muted-foreground"
                >
                  <ArrowRight
                    className="mt-1 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  {t}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function CareMatchaRelease() {
  return (
    <main>
      <PageHero
        eyebrow={
          <Badge variant="primary" size="sm">
            Release 3.1 · December 2026
          </Badge>
        }
        title="CARE Matcha"
        lead="The open-source EMR, rebuilt around the bedside. One-screen admissions, forms that act, workspaces for every department, a plugin App Store and CARE AI."
        actions={
          <>
            <ButtonLink href="#clinical" size="xl">
              See what&apos;s new
            </ButtonLink>
            <ButtonLink href="#keynote" variant="outline" size="xl">
              <PlayCircle className="size-4" aria-hidden="true" />
              Watch the keynote
            </ButtonLink>
            <ButtonLink href={experience} external variant="outline" size="xl">
              Try CARE 3.1
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </>
        }
        media={<HeroReel />}
      >
        <nav aria-label="Release chapters">
          <ul className="flex flex-wrap justify-center gap-2">
            {[
              { id: 'keynote', name: 'Keynote' },
              ...chapters.map((c) => ({ id: c.id, name: c.name })),
              { id: 'notes', name: 'Release notes' },
            ].map((c) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  className="inline-flex rounded-full border border-border bg-card px-3 py-1 text-sm/6 font-medium text-muted-foreground shadow-xs transition-colors hover:border-primary-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                >
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <Section
        id="keynote"
        aria-labelledby="keynote-title"
        className="scroll-mt-16"
      >
        <SectionHeader
          eyebrow="Keynote"
          titleId="keynote-title"
          title="Watch the CARE 3.1 keynote"
          lead="A 33-minute walkthrough of every chapter of Matcha, with live demos."
          actions={
            <ButtonLink href={keynote} external variant="outline" size="lg">
              <Presentation className="size-4" aria-hidden="true" />
              View the slides
            </ButtonLink>
          }
        />
        <MediaFrame className="mx-auto mt-12 max-w-5xl">
          <div className="relative aspect-video w-full">
            <iframe
              src={keynoteVideo}
              title="CARE 3.1 Matcha keynote"
              loading="lazy"
              allow="fullscreen; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </MediaFrame>
      </Section>

      <Section tone="muted" aria-labelledby="numbers-title">
        <SectionHeader
          eyebrow="CARE 3.1 in numbers"
          titleId="numbers-title"
          title="Three months of planning. Nine weeks of shipping."
        />
        <StatBand className="mt-12" stats={releaseNumbers} />
      </Section>

      {chapters.map((chapter, index) => {
        const [lead, ...rest] = chapter.demos
        return (
          <Section
            key={chapter.id}
            id={chapter.id}
            tone={index % 2 ? 'muted' : 'default'}
            aria-labelledby={`${chapter.id}-title`}
            className="scroll-mt-16"
          >
            <SectionHeader
              eyebrow={`${chapter.number} · ${chapter.name}`}
              titleId={`${chapter.id}-title`}
              title={chapter.title}
              lead={chapter.lead}
            />
            <DemoFeature
              className="mt-12 sm:mt-16"
              title={lead.title}
              clip={lead.slug}
              clipLabel={`${lead.title} demo`}
            >
              {lead.text}
            </DemoFeature>

            {chapter.id === 'forms' && <ActionRules />}

            {rest.length > 0 && (
              <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((d) => (
                  <DemoCard key={d.slug} slug={d.slug} title={d.title}>
                    {d.text}
                  </DemoCard>
                ))}
              </div>
            )}

            {chapter.cards && (
              <FeatureGrid className="mt-12" columns={3}>
                {chapter.cards.map((c) => (
                  <FeatureCard key={c.title} title={c.title}>
                    {c.text}
                  </FeatureCard>
                ))}
              </FeatureGrid>
            )}

            {chapter.id === 'plugins' && (
              <ButtonLink
                href="/build-on-care"
                variant="outline"
                size="lg"
                className="mt-10"
              >
                Build your own plugin
                <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            )}
          </Section>
        )
      })}

      <Section
        id="metrics"
        tone={chapters.length % 2 ? 'muted' : 'default'}
        aria-labelledby="metrics-title"
        className="scroll-mt-16"
      >
        <SectionHeader
          eyebrow="Metrics"
          titleId="metrics-title"
          title="193M people. 16 deployments."
          lead="Built in the open, measured in the open."
        />
        <StatBand className="mt-12" stats={careToday} />
        <Muted className="mt-4 text-sm/6 sm:text-sm/6">
          Source: metrics.ohc.network, 3 December 2026
        </Muted>
        <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2">
          <DemoCard
            slug="metrics"
            title={
              <a
                href="https://metrics.ohc.network/"
                className="inline-flex items-center gap-1 hover:text-primary"
              >
                metrics.ohc.network
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            }
          >
            Live and public. Anyone can see how CARE is used, as it happens.
          </DemoCard>
          <DemoCard
            slug="contributors"
            title={
              <a
                href="https://contributors.ohc.network/"
                className="inline-flex items-center gap-1 hover:text-primary"
              >
                contributors.ohc.network
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            }
          >
            1,491 contributors over six years. 54 active in the last 30 days
            alone.
          </DemoCard>
        </div>
      </Section>

      <Section
        tone={chapters.length % 2 ? 'default' : 'muted'}
        aria-labelledby="platform-title"
      >
        <SectionHeader
          eyebrow="Under the hood"
          titleId="platform-title"
          title="A stronger foundation. Secure by default."
        />
        <FeatureGrid className="mt-12" columns={4}>
          {platform.map((c) => (
            <FeatureCard key={c.title} title={c.title}>
              {c.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section
        id="notes"
        tone={chapters.length % 2 ? 'muted' : 'default'}
        aria-labelledby="notes-title"
        className="scroll-mt-16"
      >
        <SectionHeader
          eyebrow="Release notes"
          titleId="notes-title"
          title="And 200+ more."
          lead="Every feature in CARE 3.1, searchable by area."
          actions={
            <ButtonLink href={github} external variant="outline" size="lg">
              <Github className="size-4" aria-hidden="true" />
              Source on GitHub
            </ButtonLink>
          }
        />
        <ReleaseNotes />
      </Section>

      <Section
        tone={chapters.length % 2 ? 'default' : 'muted'}
        aria-labelledby="thanks-title"
      >
        <SectionHeader
          eyebrow="Thank you"
          titleId="thanks-title"
          title="CARE is built together."
        />
        <FeatureGrid className="mt-12" columns={4}>
          {thanks.map((c) => (
            <FeatureCard key={c.title} title={c.title}>
              {c.text}
            </FeatureCard>
          ))}
        </FeatureGrid>
        <p className="mt-10 max-w-4xl text-sm/7 text-pretty text-muted-foreground">
          <span className="font-semibold text-foreground">
            And to everyone who shipped 3.1:{' '}
          </span>
          {contributors.join(' · ')}
        </p>
      </Section>

      <CtaBand
        eyebrow="CARE 3.1 Matcha"
        title="Bring CARE 3.1 to your health system"
        lead="Run it on your own servers, extend it with plugins, or talk to us about a deployment."
        primary={{ href: '/contact', label: 'Partner with us' }}
        secondary={{
          href: experience,
          label: 'Try CARE 3.1',
          external: true,
          icon: <ArrowUpRight className="size-4" aria-hidden="true" />,
        }}
        tertiary={{ href: '/releases', label: 'All releases' }}
      />
    </main>
  )
}
