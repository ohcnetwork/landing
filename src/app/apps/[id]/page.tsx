import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { JsonLd } from '@/app/product/_components'
import { AppDetail } from '@/components/app-store/app-detail'
import { clipPoster } from '@/components/app-store/clips'
import {
  extractReadmeImages,
  getAppTags,
  humanize,
  toCatalogueApp,
} from '@/lib/app-store'
import {
  getCatalogueApps,
  getStoreAppById,
  getStoreApps,
} from '@/lib/app-store-data'
import { renderReadme } from '@/lib/app-store-readme'

const site = 'https://ohc.network'

// One page per app the store listed when the site was built. Apps approved
// since then open at /apps/view?id=… until the next deploy.
export const dynamicParams = false

export async function generateStaticParams() {
  return (await getStoreApps()).map((app) => ({ id: app.id }))
}

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const app = await getStoreAppById((await params).id)
  if (!app) return {}

  const title = `${app.name}: CARE App Store`
  const description =
    app.description ??
    `${app.name} by ${app.organisation.name}, an app for CARE, the open-source EMR.`
  const [screenshot] = extractReadmeImages(app.readme)
  const image = screenshot?.src ?? clipPoster(app.id)

  return {
    title,
    description,
    keywords: [
      app.name,
      'CARE App Store',
      'CARE plugin',
      app.organisation.name,
      ...getAppTags(app).map((tag) => tag.name),
      ...(app.categories ?? []).map(humanize),
    ].join(', '),
    alternates: { canonical: `/apps/${app.id}` },
    openGraph: {
      type: 'website',
      title,
      description,
      url: `/apps/${app.id}`,
      images: image ? [{ url: image, alt: `${app.name} in CARE` }] : undefined,
    },
    twitter: { card: image ? 'summary_large_image' : 'summary' },
  }
}

export default async function AppPage({ params }: Props) {
  const app = await getStoreAppById((await params).id)
  if (!app) notFound()
  const allApps = await getCatalogueApps()
  const screenshots = extractReadmeImages(app.readme)
  const url = `${site}/apps/${app.id}`

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: app.name,
            description: app.description,
            url,
            applicationCategory: 'HealthApplication',
            applicationSubCategory:
              getAppTags(app)
                .map((tag) => tag.name)
                .join(', ') || undefined,
            operatingSystem: 'Web',
            isAccessibleForFree: true,
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            image: app.icon,
            screenshot: screenshots.map((image) => image.src),
            softwareRequirements: app.care_version
              ? `CARE ${app.care_version} or later`
              : 'CARE',
            license: app.license,
            datePublished: app.approved_at ?? undefined,
            dateModified: app.updated_at ?? undefined,
            sameAs: app.repository,
            publisher: {
              '@type': 'Organization',
              name: app.organisation.name,
              logo: app.organisation.logo ?? undefined,
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'App Store',
                item: `${site}/apps`,
              },
              { '@type': 'ListItem', position: 2, name: app.name, item: url },
            ],
          },
        ]}
      />
      <AppDetail
        app={toCatalogueApp(app)}
        readmeHtml={app.readme ? renderReadme(app.readme, app) : undefined}
        allApps={allApps}
      />
    </>
  )
}
