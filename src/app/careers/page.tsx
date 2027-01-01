import { Check, Clock, MapPin } from 'lucide-react'
import type { Metadata } from 'next'

import {
  ButtonLink,
  CtaBand,
  MediaHero,
  PhotoMosaic,
  Section,
  SectionHeader,
  TextPoints,
} from '@/components/site'
import { Badge } from '@/components/ui/badge'
import careersData from '@/data/careers.json'
import { pageMetadata } from '@/lib/share-metadata'
import { headline } from '@/lib/stats'

export const metadata: Metadata = pageMetadata({
  title: 'Careers — Join Open Healthcare Network',
  description: `Join the Open Healthcare Network Foundation team building CARE, open healthcare infrastructure live for ${headline.people} people. See open roles and internships.`,
  path: '/careers',
})

const positions = careersData.positions

export default function Careers() {
  const hasPositions = positions.length > 0

  return (
    <main>
      <MediaHero
        poster="/field/team-in-bhutan.webp"
        label="Five of the OHC team, arms around each other, on a visit to Bhutan"
        position="object-[50%_70%]"
        aside
        eyebrow="Careers"
        title={hasPositions ? 'Build software' : 'No open roles'}
        accent={hasPositions ? 'a country can own.' : 'right now.'}
        lead={
          hasPositions
            ? `Work in the open on CARE, used by ${headline.users} health workers in states home to ${headline.people} people.`
            : 'Check back soon, or start contributing on GitHub today.'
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
        <Section id="open-roles" className="scroll-mt-16">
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
        <PhotoMosaic
          className="mt-12"
          tiles={[
            {
              src: '/field/teleicu-team.webp',
              alt: 'The OHC team with the TeleICU hub doctors in Ranchi',
              caption: 'Time in hospitals',
              meta: 'TeleICU hub, Ranchi',
            },
            {
              src: '/field/team-celebration.webp',
              alt: 'The OHC team together at its year-end celebration, December 2026',
              caption: 'Year-end together',
              meta: 'The OHC team, 2026',
            },
            {
              src: '/field/team-on-the-road.webp',
              alt: 'Three of the OHC team share an auto-rickshaw',
              caption: 'On the road',
              meta: 'With the team',
            },
            {
              src: '/blog/activities/care-3-1-matcha/less-clicking-more-caring.jpg',
              alt: 'The OHC team presents CARE to doctors at JNIMS, under a slide that reads “Less clicking. More caring.”',
              caption: 'Demos for doctors',
              meta: 'JNIMS, Imphal',
              position: 'object-[50%_22%]',
              wide: true,
            },
          ]}
        />
        <TextPoints
          className="mt-12"
          columns={3}
          items={[
            {
              title: 'Built in the open',
              text: 'MIT licensed, shaped by 1,491 contributors.',
            },
            {
              title: 'Used at public scale',
              text: 'Palliative care, hospitals and TeleICU, across whole states.',
            },
            {
              title: 'Shipping now',
              text: (
                <>
                  127 features in{' '}
                  <a
                    href="/releases/care-matcha"
                    className="font-medium text-primary underline-offset-4 hover:underline"
                  >
                    CARE 3.1
                  </a>
                  .
                </>
              ),
            },
          ]}
        />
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
