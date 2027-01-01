import {
  BookOpen,
  Github,
  HandCoins,
  Landmark,
  Mail,
  MessageCircle,
  Newspaper,
  Rocket,
} from 'lucide-react'
import type { Metadata } from 'next'

import {
  ButtonLink,
  FeatureCard,
  FeatureGrid,
  MediaHero,
  Section,
  SectionHeader,
} from '@/components/site'
import { Muted } from '@/components/ui/typography'
import { pageMetadata } from '@/lib/share-metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Contact OHC - Build Open Health Systems',
  description:
    'Contact Open Healthcare Network Foundation for deployments, partnerships, funding conversations, contribution pathways, and community participation.',
  keywords:
    'OHC contact, open healthcare foundation, CARE deployment, healthcare collaboration',
  path: '/contact',
})

const contactPaths = [
  {
    title: 'Partnerships and deployments',
    description:
      'For governments, hospitals, public health programmes, funders and implementation partners exploring CARE or related open healthcare infrastructure.',
    href: 'mailto:support@ohc.network',
    label: 'support@ohc.network',
    icon: Mail,
  },
  {
    title: 'Funding and donations',
    description:
      'Grants, sponsorships, donation receipts, wire instructions and compliance documents.',
    href: 'mailto:finance@ohc.network',
    label: 'finance@ohc.network',
    icon: HandCoins,
  },
  {
    title: 'Developer community',
    description:
      'Join the open-source community, read the docs and contribute to CARE Core, apps, integrations and implementation guides.',
    href: 'https://github.com/ohcnetwork',
    label: 'Explore GitHub',
    icon: Github,
  },
  {
    title: 'Slack and ecosystem',
    description:
      'Connect with maintainers, contributors, clinicians and implementation teams working across the OHC ecosystem.',
    href: 'https://slack.ohc.network',
    label: 'Join Slack',
    icon: MessageCircle,
  },
]

const resources = [
  {
    title: 'Foundation',
    description: 'Mission, stewardship and governance.',
    href: '/about',
    icon: Landmark,
  },
  {
    title: 'CARE Core',
    description: 'Platform primitives and architecture.',
    href: '/product/care-core',
    icon: BookOpen,
  },
  {
    title: 'CARE 3.1',
    description: 'Everything in the latest release.',
    href: '/releases/care-matcha',
    icon: Rocket,
  },
  {
    title: 'Press & media',
    description: 'Boilerplate, public facts and assets.',
    href: '/press-media',
    icon: Newspaper,
  },
]

export default function Contact() {
  return (
    <main>
      <MediaHero
        poster="/field/care-stall-team.webp"
        label="Five of the OHC team, smiling behind the CARE stall at IndiaFOSS 2026"
        position="object-[55%_20%]"
        aside
        eyebrow="Contact"
        title="Talk to"
        accent="a real person."
        lead="Deployments, partnerships, funding, contributing or clinical review: start here."
        actions={
          <ButtonLink href="mailto:support@ohc.network" size="xl">
            Email support@ohc.network
          </ButtonLink>
        }
      />

      <Section>
        <ul
          role="list"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
        >
          {contactPaths.map((path) => {
            const external = path.href.startsWith('http')
            return (
              <li
                key={path.title}
                className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-xs"
              >
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary-50 text-primary-800 ring-1 ring-primary-100 ring-inset">
                  <path.icon
                    className="size-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
                <h2 className="mt-5 text-lg/7 font-semibold tracking-tight text-foreground">
                  {path.title}
                </h2>
                <p className="mt-2 grow text-sm/6 text-pretty text-muted-foreground">
                  {path.description}
                </p>
                <ButtonLink
                  href={path.href}
                  external={external}
                  variant="outline"
                  className="mt-6 max-w-full self-start"
                >
                  <span className="truncate">{path.label}</span>
                </ButtonLink>
              </li>
            )
          })}
        </ul>
      </Section>

      <Section tone="muted">
        <SectionHeader
          align="center"
          eyebrow="Before you write"
          title="Useful starting points."
          lead="These pages answer most first questions about the foundation, CARE, governance, implementation and contribution."
        />
        <FeatureGrid columns={4} className="mt-12">
          {resources.map((item) => (
            <FeatureCard
              key={item.title}
              icon={item.icon}
              title={item.title}
              href={item.href}
              linkLabel="Open"
            >
              {item.description}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section spacing="compact">
        <Muted className="mx-auto max-w-3xl text-center">
          OHC stewards healthcare Digital Public Goods under the MIT licence.
          Data ownership remains with deploying governments and institutions.
        </Muted>
      </Section>
    </main>
  )
}
