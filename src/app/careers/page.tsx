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
      <MediaHero
        poster="/home/today/engineers.webp"
        label="The CARE engineering team, about twenty people, standing together and smiling outside their office"
        position="object-[50%_25%]"
        eyebrow="Careers"
        title={hasPositions ? 'Build software' : 'No open roles'}
        accent={hasPositions ? 'a country can own.' : 'right now.'}
        lead={
          hasPositions
            ? 'Work in the open on CARE, used by 20,833 health workers in states home to 193 million people.'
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
              src: '/home/today/imphal-outpatients.webp',
              alt: 'The OHC team and hospital staff talking in an outpatient department',
              caption: 'Time on the wards',
              meta: 'JNIMS, Imphal',
            },
            {
              src: '/blog/activities/dev-days-ernakulam-calicut/cover.jpg',
              alt: 'Contributors at a CARE Dev Day in Kerala',
              caption: 'Dev Days',
              meta: 'Kerala',
            },
            {
              src: '/blog/activities/indiafoss-2026/care-stall.jpg',
              alt: 'The CARE team at their stall at IndiaFOSS 2026',
              caption: 'Talks and meetups',
              meta: 'IndiaFOSS 2026',
            },
            {
              src: '/home/today/ramgarh-visit.webp',
              alt: 'The OHC team and hospital staff gathered around a laptop in Ramgarh',
              caption: 'Shipping with hospitals',
              meta: 'Ramgarh, Jharkhand',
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
