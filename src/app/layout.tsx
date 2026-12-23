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
    'Open Healthcare Network Foundation stewards CARE and related open-source Digital Public Goods for interoperable, self-hostable, standards-based healthcare systems without vendor lock-in.',
  keywords:
    'Digital Public Goods, Open Healthcare Network, CARE HMIS, FHIR R5, Healthcare Interoperability, ABDM, TeleICU, AI Scribe, Open Source Health Infrastructure, MIT License',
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
      </head>
      <body className="bg-background font-sans text-foreground antialiased">
        <SiteHeader />
        <div id="site-content" tabIndex={-1} className="outline-none">
          {children}
        </div>
        <SiteFooter />
      </body>
    </html>
  )
}
