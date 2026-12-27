import type { Metadata } from 'next'

import { JsonLd } from '@/app/product/_components'
import { AppCatalogue } from '@/components/app-store/app-catalogue'
import { AppStoreCount } from '@/components/app-store/app-store-strip'
import { appStoreShareImage } from '@/components/app-store/clips'
import { CareLinks } from '@/components/product'
import {
  ButtonLink,
  CtaBand,
  DemoFeature,
  MediaHero,
  Section,
  SectionHeader,
} from '@/components/site'
import { APP_STORE_HUB } from '@/lib/app-store'
import { getCatalogueApps } from '@/lib/app-store-data'
import { shareMetadata, SITE_URL as site } from '@/lib/share-metadata'

const title = 'CARE App Store: apps for the open-source EMR'

function describe(names: string[]) {
  return `Browse the ${names.length} apps in the CARE App Store${
    names.length ? `, including ${listOf(names.slice(0, 4))}` : ''
  }. Install them into CARE at runtime, with no rebuild.`
}

export async function generateMetadata(): Promise<Metadata> {
  const names = (await getCatalogueApps()).map((app) => app.name)
  const description = describe(names)

  return {
    title,
    description,
    keywords: [
      'CARE App Store',
      'CARE apps',
      'CARE plugins',
      'open-source EMR apps',
      'HMIS plugins',
      'healthcare app marketplace',
      ...names,
    ].join(', '),
    alternates: { canonical: '/apps' },
    ...shareMetadata({
      title,
      description,
      path: '/apps',
      image: appStoreShareImage,
    }),
  }
}

export default async function AppsPage() {
  const apps = await getCatalogueApps()

  return (
    <main>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'CARE App Store',
          description: describe(apps.map((app) => app.name)),
          url: `${site}/apps`,
          isPartOf: {
            '@type': 'WebSite',
            name: 'Open Healthcare Network',
            url: site,
          },
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: apps.length,
            itemListElement: apps.map((app, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              url: `${site}/apps/${app.id}`,
              name: app.name,
            })),
          },
        }}
      />

      <MediaHero
        poster="/field/ramgarh-care-screen.webp"
        position="object-[60%_45%]"
        label="CARE open on a computer at Sadar Hospital, Ramgarh"
        eyebrow="CARE App Store"
        title="Apps for CARE,"
        accent="ready to install."
        lead="Dental charts, prescriptions, AI scribes and more, from OHC and its partners. Every app here installs into CARE at runtime, with no rebuild and no redeploy."
        actions={
          <>
            <ButtonLink href="#apps" size="xl">
              Browse apps
            </ButtonLink>
            <ButtonLink
              href={APP_STORE_HUB}
              external
              variant="outline"
              size="xl"
            >
              Submit your app
            </ButtonLink>
          </>
        }
      >
        <div className="mt-8">
          <AppStoreCount apps={apps} />
        </div>
        <CareLinks current="/apps" />
      </MediaHero>

      <AppCatalogue initialApps={apps} />

      <Section aria-labelledby="how-title">
        <SectionHeader
          eyebrow="How it works"
          title="From the App Store to the bedside."
          lead="Publishers list their apps here. Hospitals install them from inside CARE, and every department gets them without waiting for a new release."
          titleId="how-title"
        />
        <DemoFeature
          className="mt-16"
          title="Install from Admin › Apps, in CARE."
          clip="app-store"
          clipLabel="Browsing the App Store in CARE and installing an app"
          points={[
            'Featured apps and tags help admins find what their teams need',
            'Before installing, CARE checks for the app’s server plugin and asks for its settings',
            'Updates arrive from the App Store, one click for every app',
          ]}
          link={{
            href: '/product/apps-integrations',
            label: 'How plugins work',
          }}
        >
          Apps run in the browser, and some add a plugin on the CARE server. One
          CARE build serves every deployment; each turns on the apps it needs.
        </DemoFeature>
      </Section>

      <CtaBand
        eyebrow="For builders"
        title="Built something for CARE?"
        lead="List your app in the App Store, and every CARE deployment can install it."
        primary={{
          href: APP_STORE_HUB,
          label: 'Submit your app',
          external: true,
        }}
        secondary={{ href: '/build-on-care', label: 'Build on CARE' }}
      />
    </main>
  )
}

function listOf(items: string[]) {
  return items.length < 2
    ? items.join('')
    : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`
}
