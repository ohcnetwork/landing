import { ArrowUpRight, Quote } from 'lucide-react'
import type { Metadata } from 'next'

import { FilmPlayer } from '@/components/home/film-player'
import { StoryFilm } from '@/components/home/story-film'
import { Link } from '@/components/link'
import { YouTubePlayer } from '@/components/showcases/youtube-player'
import {
  Backdrop,
  ButtonLink,
  CtaBand,
  MediaHero,
  PhotoMosaic,
  Section,
  SectionHeader,
} from '@/components/site'
import {
  deckImage,
  decks,
  demos,
  films,
  highlight,
  onTheGround,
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
  { href: '#highlight', label: 'Highlight' },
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

/** A typeset cover in the keynote-deck look, for items with no picture. */
function Cover({
  label,
  sub,
  className,
}: {
  label: string
  sub?: string
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'dark tone-ink relative isolate flex h-full w-full flex-col justify-end overflow-hidden bg-background p-5 text-foreground sm:p-6',
        className,
      )}
    >
      <Backdrop glow="center" grid={false} />
      {sub ? (
        <span className="font-mono text-xs tracking-wide text-primary uppercase">
          {sub}
        </span>
      ) : null}
      <span className="mt-1 block text-2xl/7 font-bold tracking-[-0.02em] text-balance sm:text-3xl/9">
        {label}
      </span>
    </div>
  )
}

/** The picture or player at the top of a card. */
function Media({
  media,
  title,
  href,
  by,
  linkLabel,
  aspect = 'aspect-video',
}: {
  media: ShowcaseMedia
  title: string
  href?: string
  by?: string
  /** Overrides the "Watch on …" label on linked pictures. */
  linkLabel?: string
  aspect?: string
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
  const img =
    media.kind === 'cover' ? (
      <Cover
        label={media.label}
        sub={media.sub}
        className="transition-transform duration-700 group-hover:scale-[1.03]"
      />
    ) : (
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
      <div
        className={cn(
          'overflow-hidden rounded-2xl bg-muted ring-1 ring-border',
          aspect,
        )}
      >
        {img}
      </div>
    )
  }
  return (
    <ExternalOrInternal
      href={href}
      label={`${linkLabel ?? hostLabel(href)}: ${title}`}
      className={cn(
        'group relative block overflow-hidden rounded-2xl bg-muted ring-1 ring-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500',
        aspect,
      )}
    >
      {img}
      {media.kind === 'cover' ? null : (
        <span className="dark tone-ink absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-background/85 to-transparent px-4 pt-10 pb-4 text-sm/5 font-semibold text-foreground">
          {linkLabel ?? hostLabel(href)}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      )}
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
      </div>
    </li>
  )
}

const linkClass =
  'group inline-flex items-center gap-1 rounded-sm text-sm font-semibold text-primary hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'

export default function Showcases() {
  return (
    <main>
      <MediaHero
        sources={[
          { src: '/showcases/reel/reel-960.mp4', media: '(max-width: 1024px)' },
          { src: '/showcases/reel/reel.mp4' },
        ]}
        poster="/showcases/reel/reel.webp"
        label="The CARE Clinic launch in Kochi, the CARE stall at IndiaFOSS, Satya Nadella on stage in front of the Open Healthcare Network logo, a panel at the Centre for AI in Keralam, the Maintainer of the Year award, a CARE demonstration in Bhutan, a Dev Day in Kerala and the home care team in Bhutan"
        eyebrow="Showcases"
        title="CARE, on stage"
        accent="and on screen."
        lead="Keynotes, talks, demos, films and press about CARE, since its CoronaSafe days in 2020."
        actions={
          <>
            <ButtonLink href="#highlight" size="xl">
              Watch the highlight
            </ButtonLink>
            <ButtonLink href="#talks" variant="outline" size="xl">
              Browse the talks
            </ButtonLink>
          </>
        }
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
      </MediaHero>

      {/* Highlight: Satya Nadella */}
      <Section
        tone="ink"
        id="highlight"
        aria-labelledby="highlight-title"
        className="scroll-mt-16"
      >
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <FilmPlayer
            src={highlight.film.src}
            poster={highlight.film.poster}
            captions={highlight.film.captions}
            title={highlight.title}
            duration={highlight.film.duration}
            large
            className="shadow-xl lg:order-last lg:col-span-7"
          />
          <div className="lg:col-span-5">
            <p className="text-sm/6 font-semibold text-primary">
              Highlight · Keynote
            </p>
            <Quote
              className="mt-6 size-8 text-primary"
              fill="currentColor"
              aria-hidden="true"
            />
            <h2
              id="highlight-title"
              className="mt-4 text-3xl/9 font-semibold tracking-tight text-balance text-foreground sm:text-4xl/11"
            >
              “{highlight.quote}”
            </h2>
            <p className="mt-4 text-base/7 text-muted-foreground">
              Satya Nadella, Chairman and CEO of Microsoft, on Open Healthcare
              Network
            </p>
            <a
              href={highlight.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(linkClass, 'mt-6 text-base')}
            >
              Watch the longer clip
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Section>

      {/* On the ground */}
      <Section aria-labelledby="ground-title">
        <SectionHeader
          eyebrow="In person"
          titleId="ground-title"
          title="Launches, demos and meetups"
        />
        <PhotoMosaic
          className="mt-12"
          tiles={onTheGround.map((g, i) => ({
            src: g.image.src,
            alt: g.image.alt,
            position: g.image.position,
            caption: g.title,
            meta: `${g.place} · ${g.date}`,
            href: g.href,
            wide: i >= 3,
          }))}
        />
      </Section>

      {/* The film */}
      <Section tone="muted" aria-labelledby="film-title">
        <SectionHeader
          eyebrow="A film by GitHub"
          titleId="film-title"
          title="The story of Open Healthcare Network"
        />
        <StoryFilm className="mt-12" />
      </Section>

      {/* Talks */}
      <Section
        id="talks"
        aria-labelledby="talks-title"
        className="scroll-mt-16"
      >
        <SectionHeader
          eyebrow="Talks and keynotes"
          titleId="talks-title"
          title="Where the team has told the story"
        />
        <ul className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {talks.map((t) => (
            <li key={t.title} data-reveal="">
              <Media
                media={t.media}
                title={t.title}
                href={t.href}
                by={t.event}
                linkLabel={t.linkLabel}
                aspect="aspect-[4/3]"
              />
              <div className="mt-5">
                <Meta items={[t.kind, t.event, t.date]} />
                <h3 className="mt-1 text-xl/7 font-semibold tracking-tight text-balance text-foreground">
                  <ExternalOrInternal
                    href={t.href}
                    className="rounded-sm hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                  >
                    {t.title}
                  </ExternalOrInternal>
                </h3>
                {t.speakers ? (
                  <p className="mt-1 text-sm/6 text-muted-foreground">
                    {t.speakers}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* Demos */}
      <Section
        tone="muted"
        id="demos"
        aria-labelledby="demos-title"
        className="scroll-mt-16"
      >
        <SectionHeader
          eyebrow="Product demos"
          titleId="demos-title"
          title="See CARE in use, screen by screen"
        />
        <ul className="mt-12 grid gap-10 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {demos.map((v) => (
            <VideoCard key={v.title} v={v} />
          ))}
        </ul>
      </Section>

      {/* Films */}
      <Section
        id="films"
        aria-labelledby="films-title"
        className="scroll-mt-16"
      >
        <SectionHeader
          eyebrow="Films and field stories"
          titleId="films-title"
          title="The places CARE runs, in their own words"
        />
        <ul className="mt-12 grid gap-10 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {films.map((v) => (
            <VideoCard key={v.title} v={v} />
          ))}
        </ul>
      </Section>

      {/* Decks */}
      <Section
        tone="muted"
        id="decks"
        aria-labelledby="decks-title"
        className="scroll-mt-16"
      >
        <SectionHeader
          eyebrow="Decks"
          titleId="decks-title"
          title="The slides behind the talks"
        />
        <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {decks.map((d) => (
            <li key={d.href}>
              <a
                href={d.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500"
              >
                <div className="aspect-[40/21] overflow-hidden rounded-xl bg-muted ring-1 ring-border">
                  <img
                    src={deckImage(d.href)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-4 text-sm/6 text-muted-foreground">
                  {[d.context, d.date].filter(Boolean).join(' · ')}
                </p>
                <h3 className="mt-0.5 flex items-start gap-1 text-base/6 font-semibold text-balance text-foreground group-hover:text-primary">
                  {d.title}
                  <ArrowUpRight
                    className="mt-0.5 size-4 shrink-0 text-muted-foreground group-hover:text-primary"
                    aria-hidden="true"
                  />
                </h3>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      {/* Press */}
      <Section
        id="press"
        aria-labelledby="press-title"
        className="scroll-mt-16"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="In the press"
            titleId="press-title"
            title="What others have written"
          />
          <Link
            href="/press-media"
            className={cn(linkClass, 'shrink-0 text-base')}
          >
            Press kit
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {press.map((p) => (
            <li key={p.href}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-muted ring-1 ring-border">
                  <img
                    src={p.image.src}
                    alt={p.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4">
                  <Meta items={[p.publisher, p.date]} />
                </div>
                <h3 className="mt-1 text-base/6 font-semibold text-balance text-foreground group-hover:text-primary">
                  {p.title}
                </h3>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      {/* Recognition */}
      <Section tone="muted" aria-labelledby="recognition-title">
        <SectionHeader
          eyebrow="Recognition"
          titleId="recognition-title"
          title="Recognised as public infrastructure"
        />
        <ul className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-3">
          {recognition.map((r) => (
            <li key={r.title}>
              <Media
                media={r.media}
                title={r.title}
                href={r.href}
                linkLabel="Read more"
                aspect="aspect-[4/3]"
              />
              <h3 className="mt-4 text-lg/7 font-semibold text-balance text-foreground">
                {r.title}
              </h3>
              <p className="mt-1 text-sm/6 text-muted-foreground">
                {r.by} · {r.date}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        eyebrow="Showcases"
        title="Seen CARE somewhere we missed, or want us to speak?"
        primary={{ href: '/contact', label: 'Get in touch' }}
        secondary={{ href: '/press-media', label: 'Press kit' }}
      />
    </main>
  )
}
