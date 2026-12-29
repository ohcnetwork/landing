import '@/styles/tailwind.css'
import '@fontsource-variable/figtree'
import '@fontsource-variable/geist-mono'
import type { Metadata } from 'next'

import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import {
  siteOpenGraph,
  siteShareImage,
  siteTwitter,
} from '@/lib/share-metadata'
import { headline } from '@/lib/stats'

// Figtree (CareUI's typeface) is bundled from npm, not fetched from Google at
// build time: next/font's download has failed on Cloudflare Pages.

export const metadata: Metadata = {
  metadataBase: new URL('https://ohc.network'),
  title: {
    template: '%s - Open Healthcare Network',
    default:
      'Open Healthcare Network Foundation - Open Healthcare Infrastructure',
  },
  description:
    'CARE is the open-source HMIS and EMR that runs public hospitals, primary health centres, home care and TeleICU. MIT licensed, FHIR-aligned and AI-ready, stewarded by the non-profit Open Healthcare Network Foundation.',
  keywords:
    'open source HMIS, open source EMR, open source hospital management system, open source hospital information system, open source EHR, CARE HMIS, CARE EMR, Digital Public Goods, Open Healthcare Network, FHIR, ABDM, TeleICU, AI Scribe, MIT License',
  authors: [{ name: 'Open Healthcare Network (OHC)' }],
  robots: {
    index: true,
    follow: true,
  },
  // Only what holds for every page: each page gives its own title, URL and
  // canonical (see pageMetadata), or every page would claim to be the home
  // page. Twitter takes its title, description and image from openGraph.
  openGraph: {
    ...siteOpenGraph,
    images: [siteShareImage],
  },
  twitter: siteTwitter,
}

// Who OHC is and what CARE is, on every page, so search engines and AI
// assistants file CARE under open source HMIS / EMR / HIS.
const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'NGO'],
      '@id': 'https://ohc.network/#org',
      name: 'Open Healthcare Network Foundation',
      alternateName: ['Open Healthcare Network', 'OHC', 'CoronaSafe Network'],
      url: 'https://ohc.network',
      logo: 'https://ohc.network/favicon.ico',
      email: 'hello@ohc.network',
      sameAs: [
        'https://github.com/ohcnetwork',
        'https://linkedin.com/company/ohcnetwork',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://ohc.network/#site',
      name: 'Open Healthcare Network',
      url: 'https://ohc.network',
      publisher: { '@id': 'https://ohc.network/#org' },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://ohc.network/#care',
      name: 'CARE',
      alternateName: [
        'CARE HMIS',
        'CARE EMR',
        'CARE Hospital Information System',
      ],
      description: `Open-source hospital management information system (HMIS) and electronic medical record (EMR). FHIR-aligned, MIT licensed and AI-ready; used by ${headline.users} health workers across medical colleges, district hospitals, primary health centres, home care and TeleICU.`,
      applicationCategory: 'HealthApplication',
      applicationSubCategory: 'Hospital Management Information System',
      operatingSystem: 'Web, Linux server',
      url: 'https://ohc.network/product/care-core',
      softwareVersion: '3.1',
      license: 'https://opensource.org/license/mit/',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      codeRepository: 'https://github.com/ohcnetwork/care',
      programmingLanguage: ['Python', 'TypeScript'],
      keywords:
        'open source HMIS, open source EMR, open source EHR, hospital information system, FHIR, Digital Public Good',
      publisher: { '@id': 'https://ohc.network/#org' },
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="antialiased">
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Open Healthcare Network Blog"
          href="/blog/feed.xml"
        />
        <link
          rel="alternate"
          type="text/plain"
          title="CARE for AI assistants (llms.txt)"
          href="/llms.txt"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteJsonLd).replace(/</g, '\\u003c'),
          }}
        />
      </head>
      <body className="bg-background font-sans text-foreground antialiased">
        <div>
          <SiteHeader />
          <div id="site-content" tabIndex={-1} className="outline-none">
            {children}
          </div>
          <SiteFooter />
        </div>
      </body>
    </html>
  )
}
