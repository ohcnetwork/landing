import type { Metadata } from 'next'

import { LogoWall, type Logo } from '@/components/company'
import {
  ButtonLink,
  CtaBand,
  MediaHero,
  PhotoCards,
  Section,
  SectionHeader,
} from '@/components/site'
import { pageMetadata } from '@/lib/share-metadata'
import { headline } from '@/lib/stats'

export const metadata: Metadata = pageMetadata({
  title: 'Supporters - Technology Partners Behind OHC',
  description:
    'The technology partners contributing software, tools, and infrastructure that volunteers use to build, upgrade, and maintain Open Healthcare Network products.',
  keywords:
    'OHC supporters, open healthcare technology partners, open source sponsors, CARE platform supporters',
  path: '/supporters',
})

const currentSupporters: Logo[] = [
  { name: 'GitHub', image: 'github.png', url: 'https://github.com' },
  {
    name: 'Cloudflare',
    image: 'cloudflare.svg',
    url: 'https://www.cloudflare.com',
  },
  { name: 'OpenAI', image: 'openai.svg', url: 'https://www.openai.com' },
  { name: 'Slack', image: 'slack.svg', url: 'https://slack.com' },
  {
    name: 'DigitalOcean',
    image: 'digitalocean.svg',
    url: 'https://www.digitalocean.com?utm_medium=opensource&utm_source=open-healthcare-network',
  },
  {
    name: '1Password',
    image: 'onepassword.svg',
    url: 'https://1password.com',
  },
  { name: 'Sentry', image: 'sentry.svg', url: 'https://sentry.io' },
  { name: 'Cypress', image: 'cypress.svg', url: 'https://cypress.io' },
  {
    name: 'BrowserStack',
    image: 'browserstack.png',
    url: 'https://browserstack.com',
  },
  { name: 'GitBook', image: 'gitbook.png', url: 'https://www.gitbook.com' },
  {
    name: 'Atlassian',
    image: 'atlassian.svg',
    url: 'https://www.atlassian.com',
  },
  {
    name: 'JetBrains',
    image: 'jetbrains.svg',
    url: 'https://www.jetbrains.com',
  },
]

const pastSupporters: Logo[] = [
  {
    name: 'Amazon Web Services',
    image: 'aws.svg',
    url: 'https://aws.amazon.com',
  },
  { name: 'Netlify', image: 'netlify.svg', url: 'https://www.netlify.com' },
  { name: 'Vercel', image: 'vercel.svg', url: 'https://vercel.com' },
  { name: 'CircleCI', image: 'circleci.svg', url: 'https://circleci.com' },
  { name: 'Exotel', image: 'exotel.svg', url: 'https://exotel.com' },
  {
    name: 'GitKraken',
    image: 'gitkraken.png',
    url: 'https://www.gitkraken.com',
  },
  { name: 'Heroku', image: 'heroku.svg', url: 'https://www.heroku.com' },
  { name: 'EUNOIANS', image: 'eunoians.png', url: 'https://eunoians.com' },
  { name: 'Mapbox', image: 'mapbox.svg', url: 'https://www.mapbox.com' },
  { name: 'New Relic', image: 'newrelic.svg', url: 'https://newrelic.com' },
  { name: 'Riafy', image: 'riafy.png', url: 'https://riafy.me' },
  {
    name: 'Wowmakers',
    image: 'wowmakers.jpeg',
    url: 'https://www.wowmakers.com',
  },
]

export default function Supporters() {
  return (
    <main>
      <MediaHero
        poster="/field/gh-river-village.webp"
        label="People carry bananas up from a river landing in Northeast India"
        position="object-[50%_35%]"
        eyebrow="Supporters"
        title="The partners"
        accent="behind the commons."
        lead="Companies that give the tools and infrastructure CARE is built and run on."
        actions={
          <>
            <ButtonLink href="/support" size="xl">
              Become a supporter
            </ButtonLink>
            <ButtonLink
              href="mailto:finance@ohc.network"
              variant="outline"
              size="xl"
            >
              Contact finance
            </ButtonLink>
          </>
        }
      />

      <Section aria-labelledby="current-title">
        <SectionHeader
          titleId="current-title"
          eyebrow="Current supporters"
          title="Contributing to the commons today."
        />
        <LogoWall className="mt-10" logos={currentSupporters} />
      </Section>

      <Section tone="muted" aria-labelledby="past-title">
        <SectionHeader
          titleId="past-title"
          eyebrow="Past supporters"
          title="Support we remain grateful for."
        />
        <LogoWall className="mt-10" logos={pastSupporters} />
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeader
            className="lg:col-span-5"
            eyebrow="Join them"
            title="Support the infrastructure open healthcare runs on."
          />
          <PhotoCards
            columns={2}
            className="lg:col-span-7 lg:grid-cols-2"
            cards={[
              {
                src: '/field/gh-specialists-screen.webp',
                alt: 'A doctor at a TeleICU hub reviews a district ICU on screen',
                title: 'Fund the commons',
                text: 'Sponsorships, grants and foundation membership.',
                href: '/support',
              },
              {
                src: '/field/gh-hub-desks.webp',
                alt: 'Monitors showing vitals and a live ICU feed at a TeleICU hub',
                title: 'Contribute technology',
                text: 'Software, tools or infrastructure credits. Write to finance@ohc.network.',
                href: '/contact',
              },
            ]}
          />
        </div>
      </Section>

      <CtaBand
        title={`Back the shared core ${headline.users} health workers use.`}
        primary={{ href: '/support/how-to-fund', label: 'How to fund us' }}
        secondary={{ href: '/contact', label: 'Talk to us' }}
      />
    </main>
  )
}
