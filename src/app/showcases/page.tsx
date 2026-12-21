import { ArrowUpRight, Award, Presentation } from 'lucide-react'
import type { Metadata } from 'next'

import { FilmPlayer } from '@/components/home/film-player'
import { StoryFilm } from '@/components/home/story-film'
import { Link } from '@/components/link'
import { YouTubePlayer } from '@/components/showcases/youtube-player'
import { CtaBand, PageHero, Section, SectionHeader } from '@/components/site'
import {
  decks,
  demos,
  films,
  press,
  recognition,
  type ShowcaseMedia,
  talks,
  type Video,
} from '@/data/showcases'
import { pageMetadata } from '@/lib/share-metadata'
import { cn } from '@/lib/utils'

export const metadata: Metadata = pageMetadata({
  title: 'Showcases - Talks, demos and films about CARE',
  description:
    'Every talk, keynote, demo, film, deck and press feature about CARE and Open Healthcare Network, from the first CoronaSafe demo in 2020 to the CARE 3.1 launch.',
  keywords:
    'CARE talks, Open Healthcare Network keynote, CARE demo, CoronaSafe, 10BedICU, TeleICU film, GitHub Universe, IndiaFOSS, COSCUP, CARE press',
  path: '/showcases',
})

const jump = [
  { href: '#talks', label: 'Talks' },
  { href: '#demos', label: 'Demos' },
  { href: '#films', label: 'Films' },
  { href: '#decks', label: 'Decks' },
  { href: '#press', label: 'Press' },
]

const isExternal = (href: string) => /^https?:/.test(href)

function hostLabel(href: string) {
  if (href.includes('loom.com')) return 'Watch on Loom'
  if (href.includes('vimeo.com')) return 'Watch on Vimeo'
  if (href.includes('youtube.com')) return 'Watch on YouTube'
  return isExternal(href) ? 'Open' : 'Watch'
}

function Meta({ items }: { items: (string | undefined)[] }) {
  const parts = items.filter(Boolean)
  return (
    <p className="text-sm/6 font-semibold text-primary">
      {parts[0]}
      {parts.length > 1 ? (
        <span className="font-normal text-muted-foreground">
          {' · '}
          {parts.slice(1).join(' · ')}
        </span>
      ) : null}
    </p>
  )
}

function ExternalOrInternal({
  href,
  className,
  children,
  label,
}: {
  href: string
  className?: string
  children: React.ReactNode
  label?: string
}) {
  return isExternal(href) ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={className}
    >
      {children}
    </a>
  ) : (
    <Link href={href} aria-label={label} className={className}>
      {children}
    </Link>
  )
}

/** The picture or player at the top of a card. */
function Media({
  media,
  title,
  href,
  by,
}: {
  media: ShowcaseMedia
  title: string
  href?: string
  by?: string
}) {
  if (media.kind === 'youtube') {
    return (
      <YouTubePlayer
        id={media.id}
        poster={media.poster}
        title={title}
        meta={by}
        className="ring-1 ring-border"
      />
    )
  }
  if (media.kind === 'film') {
    return (
      <FilmPlayer
        src={media.src}
        poster={media.poster}
        title={title}
        duration={media.duration}
        className="ring-1 ring-border"
      />
    )
  }
  const img = (
    <img
      src={media.src}
      alt={media.alt}
      loading="lazy"
      decoding="async"
      className={cn(
        'block h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]',
        media.position,
      )}
    />
  )
  if (!href) {
    return (
      <div className="aspect-video overflow-hidden rounded-2xl bg-muted ring-1 ring-border">
        {img}
      </div>
    )
  }
  return (
    <ExternalOrInternal
      href={href}
      label={`${hostLabel(href)}: ${title}`}
      className="group relative block aspect-video overflow-hidden rounded-2xl bg-muted ring-1 ring-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
    >
      {img}
      <span className="dark tone-ink absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-background/85 to-transparent px-4 pt-10 pb-4 text-sm/5 font-semibold text-foreground">
        {hostLabel(href)}
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </span>
    </ExternalOrInternal>
  )
}

function VideoCard({ v }: { v: Video }) {
  return (
    <li data-reveal="">
      <Media media={v.media} title={v.title} href={v.href} by={v.by} />
      <div className="mt-5">
        <Meta items={[v.kind, v.by, v.date]} />
        <h3 className="mt-1 text-lg/7 font-semibold text-balance text-foreground">
          {v.title}
        </h3>
        <p className="mt-1 text-base/7 text-pretty text-muted-foreground">
          {v.summary}
        </p>
      </div>
    </li>
  )
}

const linkClass =
  'group inline-flex items-center gap-1 rounded-sm text-sm font-semibold text-primary hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'

export default function Showcases() {
  const pictured = talks.filter((t) => t.media?.kind === 'image')
  const recorded = talks.filter((t) => t.media?.kind === 'youtube')
  const more = talks.filter((t) => !t.media)

  return (
    <main>
      <PageHero
        size="page"
        align="left"
        eyebrow="Showcases"
        title="CARE, on stage and on screen"
        lead="Talks, keynotes, product demos, films and press about CARE and the people who run it. Open Healthcare Network was called CoronaSafe Network in 2020 and 2021, so the story starts with the first CoronaSafe demo in April 2020 and runs to the CARE 3.1 launch."
      >
        <nav aria-label="On this page" className="mt-10">
          <ul className="flex flex-wrap gap-2">
            {jump.map((j) => (
              <li key={j.href}>
                <a
                  href={j.href}
                  className="inline-flex rounded-full bg-background/50 px-4 py-1.5 text-sm/6 font-medium text-foreground ring-1 ring-strong-border backdrop-blur transition-colors hover:bg-background/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                >
                  {j.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      {/* The film */}
      <Section aria-labelledby="film-title">
        <SectionHeader
          eyebrow="Start here · A film by GitHub"
          titleId="film-title"
          title="The story of Open Healthcare Network"
          lead="GitHub went to Northeast India to meet the doctors, nurses and families behind CARE, and the engineers who turn a request from the ward into a release."
        />
        <StoryFilm className="mt-12" />
      </Section>

      {/* Talks */}
      <Section
        tone="muted"
        id="talks"
        aria-labelledby="talks-title"
        className="scroll-mt-16"
      >
        <SectionHeader
          eyebrow="Talks and keynotes"
          titleId="talks-title"
          title="Where the team has told the story"
          lead="From open-source conferences in Bengaluru and Taipei to the GitHub Universe main stage and state launches in Kerala."
        />
        <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {pictured.map((t) => (
            <li key={t.title} data-reveal="">
              <ExternalOrInternal
                href={t.href}
                className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500"
              >
                {t.media?.kind === 'image' ? (
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted ring-1 ring-border">
                    <img
                      src={t.media.src}
                      alt={t.media.alt}
                      loading="lazy"
                      decoding="async"
                      className={cn(
                        'block h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]',
                        t.media.position,
                      )}
                    />
                  </div>
                ) : null}
                <div className="mt-5">
                  <Meta items={[t.kind, t.event, t.date]} />
                  <h3 className="mt-1 text-xl/7 font-semibold tracking-tight text-balance text-foreground group-hover:text-primary">
                    {t.title}
                  </h3>
                  <p className="mt-2 text-base/7 text-pretty text-muted-foreground">
                    {t.summary}
                  </p>
                  <p className="mt-3 text-sm/6 text-muted-foreground">
                    {[t.speakers, t.place].filter(Boolean).join(' · ')}
                  </p>
                  <span className={cn(linkClass, 'mt-3')}>
                    {t.linkLabel}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </ExternalOrInternal>
            </li>
          ))}
        </ul>

        <ul className="mt-16 grid gap-10 md:grid-cols-2 md:gap-8">
          {recorded.map((t) =>
            t.media?.kind === 'youtube' ? (
              <li key={t.title} data-reveal="">
                <YouTubePlayer
                  id={t.media.id}
                  poster={t.media.poster}
                  title={t.title}
                  meta={t.event}
                  className="ring-1 ring-border"
                />
                <div className="mt-5">
                  <Meta items={[t.kind, t.event, t.date]} />
                  <h3 className="mt-1 text-xl/7 font-semibold tracking-tight text-balance text-foreground">
                    {t.title}
                  </h3>
                  <p className="mt-2 text-base/7 text-pretty text-muted-foreground">
                    {t.summary}
                  </p>
                  {t.speakers ? (
                    <p className="mt-3 text-sm/6 text-muted-foreground">
                      {t.speakers}
                    </p>
                  ) : null}
                </div>
              </li>
            ) : null,
          )}
        </ul>

        <ul className="mt-16 divide-y divide-border border-y border-border">
          {more.map((t) => (
            <li key={t.title}>
              <ExternalOrInternal
                href={t.href}
                className="group grid gap-2 py-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:grid-cols-12 sm:gap-8"
              >
                <p className="text-sm/6 text-muted-foreground sm:col-span-3">
                  <span className="block font-semibold text-foreground">
                    {t.date}
                  </span>
                  {t.event}
                  {t.place ? `, ${t.place}` : ''}
                </p>
                <div className="sm:col-span-8">
                  <p className="text-sm/6 font-semibold text-primary">
                    {t.kind}
                    {t.speakers ? (
                      <span className="font-normal text-muted-foreground">
                        {' · '}
                        {t.speakers}
                      </span>
                    ) : null}
                  </p>
                  <h3 className="mt-1 text-lg/7 font-semibold text-balance text-foreground group-hover:text-primary">
                    {t.title}
                  </h3>
                  <p className="mt-1 text-base/7 text-pretty text-muted-foreground">
                    {t.summary}
                  </p>
                </div>
                <span className="hidden justify-end sm:col-span-1 sm:flex">
                  <ArrowUpRight
                    className="mt-1 size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                    aria-label={t.linkLabel}
                  />
                </span>
              </ExternalOrInternal>
            </li>
          ))}
        </ul>
      </Section>

      {/* Demos */}
      <Section
        id="demos"
        aria-labelledby="demos-title"
        className="scroll-mt-16"
      >
        <SectionHeader
          eyebrow="Product demos"
          titleId="demos-title"
          title="See CARE in use, screen by screen"
          lead="Walkthroughs of the product as it is today, and the demos that came before it."
        />
        <ul className="mt-12 grid gap-10 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {demos.map((v) => (
            <VideoCard key={v.title} v={v} />
          ))}
        </ul>
      </Section>

      {/* Films */}
      <Section
        tone="muted"
        id="films"
        aria-labelledby="films-title"
        className="scroll-mt-16"
      >
        <SectionHeader
          eyebrow="Films and field stories"
          titleId="films-title"
          title="The places CARE runs, in their own words"
          lead="District hospitals, TeleICU hubs, palliative home care and the COVID-19 war room where CARE began."
        />
        <ul className="mt-12 grid gap-10 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {films.map((v) => (
            <VideoCard key={v.title} v={v} />
          ))}
        </ul>
      </Section>

      {/* Decks and recognition */}
      <Section
        id="decks"
        aria-labelledby="decks-title"
        className="scroll-mt-16"
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <SectionHeader
              eyebrow="Decks"
              titleId="decks-title"
              title="The slides behind the talks"
              lead="Keynotes, release overviews and talks, open for anyone to read or reuse."
            />
            <ul className="mt-10 grid gap-x-8 border-t border-border sm:grid-cols-2">
              {decks.map((d) => (
                <li key={d.href} className="border-b border-border">
                  <a
                    href={d.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-4 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                  >
                    <Presentation
                      className="mt-1 size-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-base/6 font-semibold text-foreground group-hover:text-primary">
                        {d.title}
                      </span>
                      <span className="mt-1 block text-sm/6 text-muted-foreground">
                        {[d.context, d.date].filter(Boolean).join(' · ')}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="mt-1 size-4 shrink-0 text-muted-foreground group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <aside aria-labelledby="recognition-title" className="lg:col-span-4">
            <h2
              id="recognition-title"
              className="text-sm/6 font-semibold text-primary"
            >
              Recognition
            </h2>
            <ul className="mt-6 space-y-4">
              {recognition.map((r) => (
                <li key={r.title}>
                  <ExternalOrInternal
                    href={r.href}
                    className="group flex gap-4 rounded-xl border border-border bg-card p-5 shadow-xs transition-colors hover:border-strong-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                  >
                    <Award
                      className="mt-0.5 size-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-base/6 font-semibold text-foreground group-hover:text-primary">
                        {r.title}
                      </span>
                      <span className="mt-1 block text-sm/6 text-muted-foreground">
                        {r.by} · {r.date}
                      </span>
                    </span>
                  </ExternalOrInternal>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>

      {/* Press */}
      <Section
        tone="muted"
        id="press"
        aria-labelledby="press-title"
        className="scroll-mt-16"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="In the press"
            titleId="press-title"
            title="What others have written"
            lead="Features, case studies and research about CARE, the 10BedICU TeleICUs and the CoronaSafe response."
          />
          <Link
            href="/press-media"
            className={cn(linkClass, 'shrink-0 text-base')}
          >
            Press kit
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
          {press.map((p) => (
            <li key={p.href} className="bg-background md:last:odd:col-span-2">
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col p-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-500 sm:p-8"
              >
                <Meta items={[p.publisher, p.date]} />
                <h3 className="mt-2 text-lg/7 font-semibold text-balance text-foreground group-hover:text-primary">
                  {p.title}
                </h3>
                <p className="mt-2 text-base/7 text-pretty text-muted-foreground">
                  {p.summary}
                </p>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        eyebrow="Showcases"
        title="Seen CARE somewhere we missed, or want us to speak?"
        lead="Send us the link to a talk, film or article, or invite the team to your event."
        primary={{ href: '/contact', label: 'Get in touch' }}
        secondary={{ href: '/press-media', label: 'Press kit' }}
      />
    </main>
  )
}
