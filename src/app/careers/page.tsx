import { Check, Clock, Code2, Globe2, MapPin } from 'lucide-react'
import type { Metadata } from 'next'

import {
  ButtonLink,
  CtaBand,
  FeatureCard,
  FeatureGrid,
  PageHero,
  Section,
  SectionHeader,
} from '@/components/site'
import { Badge } from '@/components/ui/badge'
import careersData from '@/data/careers.json'
import { pageMetadata } from '@/lib/share-metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Careers — Join Open Healthcare Network',
  description:
    'Join the Open Healthcare Network Foundation team building CARE, open healthcare infrastructure live for 193 million people. See open roles and internships.',
  path: '/careers',
})

const positions = careersData.positions

export default function Careers() {
  const hasPositions = positions.length > 0

  return (
    <main>
      <PageHero
        size="page"
        align="left"
        eyebrow="Careers"
        title={
          hasPositions
            ? 'Build healthcare infrastructure that stays open.'
            : 'No open roles right now.'
        }
        lead={
          hasPositions
            ? 'Join our mission to build open, interoperable Digital Public Goods for healthcare. CARE runs across 16 live deployments covering 193 million people, and every release is built in public.'
            : 'There are no open positions at the moment. Check back soon, or start contributing on GitHub today.'
        }
        actions={
          <>
            {hasPositions && (
              <ButtonLink href="#open-roles" size="xl">
                See open roles
              </ButtonLink>
            )}
            <ButtonLink
              href="https://github.com/ohcnetwork"
              external
              size="xl"
              variant="outline"
            >
              Contribute on GitHub
            </ButtonLink>
          </>
        }
      />

      {hasPositions && (
        <Section id="open-roles" spacing="compact" className="pt-0 sm:pt-0">
          <SectionHeader
            eyebrow="Open positions"
            title="Current opportunities."
            lead={`${positions.length} open ${positions.length === 1 ? 'role' : 'roles'}.`}
          />
          <ul role="list" className="mt-10 space-y-4 sm:space-y-6">
            {positions.map((position) => (
              <li
                key={position.title}
                className="rounded-xl border border-border bg-card p-6 shadow-xs sm:p-8"
              >
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl/7 font-semibold tracking-tight text-foreground sm:text-2xl/8">
                      {position.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Badge variant="neutral" size="sm">
                        <Clock aria-hidden="true" />
                        {position.type}
                      </Badge>
                      <Badge variant="neutral" size="sm">
                        <MapPin aria-hidden="true" />
                        {position.location}
                      </Badge>
                    </div>
                  </div>
                  <ButtonLink
                    href={position.applyUrl}
                    external
                    className="self-start"
                    aria-label={`Apply for ${position.title}`}
                  >
                    Apply now
                  </ButtonLink>
                </div>
                <h4 className="mt-8 text-sm/6 font-semibold text-foreground">
                  What we look for
                </h4>
                <ul role="list" className="mt-3 grid gap-3 sm:grid-cols-2">
                  {position.requirements.map((requirement) => (
                    <li
                      key={requirement}
                      className="flex gap-3 text-sm/6 text-muted-foreground sm:text-base/7"
                    >
                      <Check
                        className="mt-1 size-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      {requirement}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section tone="muted">
        <SectionHeader
          eyebrow="Working at OHC"
          title="Small team, public work, real deployments."
        />
        <FeatureGrid columns={3} className="mt-12">
          <FeatureCard icon={Code2} title="Built in the open">
            CARE is MIT licensed. Your work ships in public repositories that
            1,491 contributors have shaped over six years.
          </FeatureCard>
          <FeatureCard icon={Globe2} title="Used at public scale">
            Governments run CARE across entire regions for palliative care,
            hospital management and TeleICU.
          </FeatureCard>
          <FeatureCard
            icon={Check}
            title="See what we just shipped"
            href="/releases/care-matcha"
            linkLabel="CARE 3.1 release"
          >
            127 features and 115 fixes from 35+ contributors in one release.
          </FeatureCard>
        </FeatureGrid>
      </Section>

      <CtaBand
        title="Not the right role? Contribute anyway."
        lead="Every CARE release is shaped by open-source contributors. Pick an issue and open a pull request."
        primary={{
          href: 'https://github.com/ohcnetwork/care_fe',
          label: 'Start on GitHub',
          external: true,
        }}
        secondary={{ href: '/contact', label: 'Get in touch' }}
      />
    </main>
  )
}
