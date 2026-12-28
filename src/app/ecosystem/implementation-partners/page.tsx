import type { Metadata } from 'next'

import {
  ButtonLink,
  CtaBand,
  DemoFeature,
  MediaHero,
  PhotoCards,
  Section,
  SectionHeader,
  TextPoints,
} from '@/components/site'
import { pageMetadata } from '@/lib/share-metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Implementation Partners - Deploy and Extend CARE',
  description:
    'Join the OHC implementation ecosystem to deploy, localize, and extend CARE while strengthening the shared open core. CARE 3.1 adds runtime plugins from the App Store and Workspace Studio for per-department screens.',
  keywords:
    'CARE implementation partners, healthcare system integrators, CARE plugins, CARE App Store, open source healthcare deployment, HMIS implementation',
  path: '/ecosystem/implementation-partners',
})

const shapes = [
  {
    src: '/field/gh-civil-hospital.webp',
    alt: 'The emergency block of a district hospital in Northeast India',
    title: 'Hospital HMIS and EMR',
    text: 'Registration to discharge, with labs, pharmacy and billing.',
    href: '/solutions/hospital-management',
  },
  {
    src: '/field/gh-ward-doctor.webp',
    alt: 'A doctor in a district hospital ward with a bedside monitor',
    title: 'TeleICU',
    text: 'Hub-and-spoke critical care across districts.',
    href: '/solutions/teleicu',
  },
  {
    src: '/field/arike-office.webp',
    alt: 'The Arike Palliative Home Care office in Kochi',
    title: 'Palliative and home care',
    text: 'Field teams following patients at home.',
    href: '/solutions/palliative-care',
  },
]

const modules = [
  {
    title: 'National rails',
    text: 'ABDM, identity and registry integrations.',
  },
  {
    title: 'Forms and reports',
    text: 'Custom forms, terminology bindings and dashboards.',
  },
  {
    title: 'Plugins',
    text: 'Local integrations from the App Store, no fork.',
  },
]

const expectations = [
  {
    title: 'Configure before you fork',
    text: 'Localise through configuration, plugins and documented extensions.',
  },
  {
    title: 'Contribute back',
    text: 'Fixes, modules, forms and docs strengthen the shared core.',
  },
  {
    title: 'Stay on supported releases',
    text: 'Track upgrade paths and security advisories.',
  },
  {
    title: 'Build clinical trust',
    text: 'Test changes with frontline staff before they go live.',
  },
]

/** The CARE Experience Hub runs the partner programme and the partner list. */
const hub = 'https://experience.ohc.network'
const partnerProgramme = `${hub}/partner-programme/`
const partnerList = `${hub}/partners/`

const perks = [
  'A private CARE sandbox',
  'Support from the CARE team',
  'CARE training and certification',
  'A place in the App Store',
  'Office hours and events',
  'A page in the official partner list',
]

const steps = [
  {
    title: '1. Create a free account',
    text: 'On the CARE Experience Hub. OHC verifies every company, usually within a business day.',
  },
  {
    title: '2. Show your work',
    text: 'Describe your services and record each CARE deployment you have put live.',
  },
  {
    title: '3. Get listed',
    text: 'OHC reads your page and publishes it to the list hospitals choose from.',
  },
]

const maturity = [
  {
    title: 'CARE Ready',
    text: 'Trained, and has taken a patient through a full visit in its own sandbox.',
  },
  {
    title: 'CARE Proven',
    text: "At least one facility uses CARE every day with this partner's support.",
  },
  {
    title: 'CARE Leading',
    text: 'Supports several facilities on supported releases and contributes back.',
  },
]

export default function ImplementationPartners() {
  return (
    <main>
      <MediaHero
        poster="/field/gh-hospital-street.webp"
        label="The OPD complex of a district hospital in Manipur, with an auto-rickshaw outside"
        eyebrow="Implementation partners"
        title="Deploy it locally."
        accent="Keep one core."
        lead="Partners deploy, localise and support CARE for governments, hospitals and NGOs, and every improvement flows back to everyone."
        actions={
          <>
            <ButtonLink href={partnerProgramme} external size="xl">
              Become a CARE partner
            </ButtonLink>
            <ButtonLink href={partnerList} external variant="outline" size="xl">
              Find a partner
            </ButtonLink>
          </>
        }
      />

      <Section aria-labelledby="capabilities-title">
        <SectionHeader
          eyebrow="What partners deploy"
          title="Many deployment shapes, one platform."
          titleId="capabilities-title"
        />
        <PhotoCards className="mt-12" columns={3} cards={shapes} />
        <TextPoints className="mt-12" columns={3} items={modules} />
      </Section>
      <Section tone="muted" aria-labelledby="localize-title">
        <SectionHeader
          eyebrow="New in CARE 3.1"
          title="Localize by configuration, not by fork."
          titleId="localize-title"
        />
        <div className="mt-16 space-y-20 sm:space-y-28">
          <DemoFeature
            eyebrow="App Store"
            title="Switch plugins on per deployment."
            clip="app-store"
            clipLabel="Browsing the App Store in CARE, opening an app and installing it"
            points={[
              'Install plugins from the App Store inside CARE, each with its own settings',
              'No rebuild and no redeploy; updates arrive from the App Store',
              'Prebuilt CARE bundles, configured at runtime with environment variables',
            ]}
            link={{
              href: '/build-on-care',
              label: 'Build a plugin for your deployment',
            }}
          >
            Partners ship local integrations as plugins, and every deployment
            stays on the same upgradeable core.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Workspace Studio"
            title="Give every department its own encounter screen."
            clip="workspace-studio"
            clipLabel="Composing an encounter workspace from clinical widgets in Workspace Studio"
            points={[
              'Compose the encounter screen from clinical widgets',
              'Per role, per department, per facility',
              'Plugin widgets sit in the same library',
            ]}
            link={{ href: '/releases/care-matcha', label: 'See CARE 3.1' }}
          >
            The TeleICU hub, the ward round and the OPD each see the same
            patient record, laid out for their work.
          </DemoFeature>
        </div>
      </Section>

      <Section aria-labelledby="expectations-title">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted lg:col-span-6">
            <img
              src="/field/gh-hub-wall.webp"
              alt="Doctors at a TeleICU hub watch live ICU feeds on the wall screens"
              loading="lazy"
              decoding="async"
              className="block h-full w-full object-cover"
            />
          </div>
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="Partner expectations"
              title="Commercial work and public-good discipline, together."
              titleId="expectations-title"
            />
            <TextPoints className="mt-10" items={expectations} />
          </div>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="program-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="The CARE partner programme"
              title="How to become a CARE partner."
              titleId="program-title"
            />
            <ul role="list" className="mt-8 flex flex-wrap gap-2">
              {perks.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-background px-4 py-1.5 text-sm/6 font-medium text-foreground ring-1 ring-border"
                >
                  {item}
                </li>
              ))}
            </ul>
            <ButtonLink
              href={partnerProgramme}
              external
              size="lg"
              className="mt-10"
            >
              Join on the CARE Experience Hub
            </ButtonLink>
          </div>
          <div className="space-y-12 lg:col-span-7">
            <TextPoints columns={3} items={steps} />
            <div>
              <p className="text-sm/6 font-semibold text-foreground">
                CARE maturity levels
              </p>
              <TextPoints className="mt-4" columns={3} items={maturity} />
            </div>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Deploy CARE with us."
        lead="Create a free account on the CARE Experience Hub, show your CARE work and get listed where hospitals look for partners."
        primary={{
          href: partnerProgramme,
          label: 'Become a CARE partner',
          external: true,
        }}
        secondary={{
          href: partnerList,
          label: 'Find a partner',
          external: true,
        }}
      />
    </main>
  )
}
