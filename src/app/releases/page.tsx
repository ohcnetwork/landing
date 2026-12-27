import { ArrowUpRight, Presentation } from 'lucide-react'
import type { Metadata } from 'next'

import { CareLinks } from '@/components/product'
import {
  ButtonLink,
  DemoClip,
  MediaFrame,
  MediaHero,
  Section,
  SectionHeader,
} from '@/components/site'
import { Badge } from '@/components/ui/badge'
import { Eyebrow, SubsectionTitle } from '@/components/ui/typography'
import { siteOpenGraph } from '@/lib/share-metadata'

const title = 'CARE releases'
const description =
  'Every major version of CARE, the open-source EMR: CARE 3.1 Matcha, the CARE 3.0 re-architecture and the 1.x series.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/releases' },
  openGraph: {
    ...siteOpenGraph,
    url: '/releases',
    title,
    description,
    images: [
      {
        url: '/releases/care-matcha/release-card.jpg',
        width: 1200,
        height: 630,
        alt: 'CARE Matcha, release 3.1 of the open-source EMR',
      },
    ],
  },
}

const past = [
  {
    version: '3.0',
    name: 'The re-architecture',
    date: 'February 2025',
    text: 'CARE rebuilt from the ground up on a FHIR-aligned data model, for interoperability and a more flexible EMR and HMIS. Followed by 32 patch releases through December 2025.',
    links: [
      { label: 'Keynote', href: 'https://decks.ohc.network/core/care-3-0/' },
      {
        label: 'Release notes',
        href: 'https://github.com/ohcnetwork/care/releases/tag/v3.0.0',
      },
      {
        label: 'Patch releases',
        href: 'https://github.com/ohcnetwork/care_fe/releases',
      },
    ],
  },
  {
    version: '1.x',
    name: 'Where CARE began',
    date: '2020 – 2023',
    text: 'The original CARE, built to coordinate care during COVID-19 and grown into a hospital management system used across Indian states.',
    links: [
      { label: 'Keynote', href: 'https://decks.ohc.network/core/care-1-0/' },
      {
        label: 'Release notes',
        href: 'https://github.com/ohcnetwork/care/releases?q=v1&expanded=true',
      },
    ],
  },
]

export default function Releases() {
  return (
    <main>
      <MediaHero
        poster="/field/office-care-matcha.webp"
        position="object-[60%_40%]"
        label="The CARE team at the OHC office during the CARE 3.1 Matcha launch, with the release on screen"
        eyebrow="Releases"
        title="Every version of CARE,"
        accent="shaped on the wards."
        lead="What changed in the open-source EMR, release by release."
        className="min-h-[calc(70svh-4rem)]"
      >
        <CareLinks current="/releases" />
      </MediaHero>

      <Section spacing="compact" aria-labelledby="v31">
        <article className="grid overflow-hidden rounded-2xl border border-border bg-card shadow-xs lg:grid-cols-12">
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <div className="flex items-center gap-3">
              <Badge solid size="sm">
                Latest
              </Badge>
              <Eyebrow as="span">Version 3.1 · December 2026</Eyebrow>
            </div>
            <SubsectionTitle
              as="h2"
              id="v31"
              className="mt-3 text-3xl/10 sm:text-4xl/12"
            >
              CARE Matcha
            </SubsectionTitle>
            <p className="mt-3 text-base/7 text-pretty text-muted-foreground sm:text-lg/8">
              One-screen admissions, forms that act, encounter workspaces for
              every bedside, a plugin App Store and CARE AI. 127 new features
              and 115 fixes in nine weeks.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/releases/care-matcha" size="lg">
                Explore CARE 3.1
              </ButtonLink>
              <ButtonLink
                href="https://decks.ohc.network/core/care-3-1-keynote/"
                external
                variant="outline"
                size="lg"
              >
                <Presentation className="size-4" aria-hidden="true" />
                Keynote
              </ButtonLink>
            </div>
          </div>
          <div className="flex items-center border-t border-border bg-muted p-1.5 sm:p-2 lg:col-span-7 lg:border-t-0 lg:border-l">
            <MediaFrame className="w-full">
              <DemoClip
                slug="ws-teleicu"
                label="A TeleICU workspace in CARE 3.1"
                priority
              />
            </MediaFrame>
          </div>
        </article>
      </Section>

      <Section tone="muted" aria-labelledby="past-title">
        <SectionHeader titleId="past-title" title="Earlier versions" />
        <ol className="mt-10 divide-y divide-border border-y border-border">
          {past.map((r) => (
            <li
              key={r.version}
              className="grid gap-4 py-10 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8"
            >
              <p className="text-5xl font-bold tracking-tight text-muted-foreground/70 tabular-nums">
                {r.version}
              </p>
              <div>
                <Eyebrow>{r.date}</Eyebrow>
                <h3 className="mt-1 text-2xl/9 font-semibold tracking-tight text-foreground">
                  {r.name}
                </h3>
                <p className="mt-2 max-w-2xl text-base/7 text-pretty text-muted-foreground">
                  {r.text}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  {r.links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      className="inline-flex items-center gap-1 text-sm/6 font-semibold text-primary hover:underline hover:underline-offset-4"
                    >
                      {l.label}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </main>
  )
}
