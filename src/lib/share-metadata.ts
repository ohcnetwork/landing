import type { Metadata } from 'next'

export const SITE_URL = 'https://ohc.network'

export interface ShareImage {
  /** A site path or an absolute URL. */
  url: string
  alt: string
  width?: number
  height?: number
}

/*
 * Next.js doesn't merge a page's openGraph and twitter with the layout's: a
 * page that sets either replaces the layout's whole object. So a page that
 * sets one starts it from these, or it loses the site name and @ohcnetwork.
 */
export const siteOpenGraph = {
  type: 'website',
  siteName: 'Open Healthcare Network',
} as const

export const siteTwitter = {
  card: 'summary_large_image',
  site: '@ohcnetwork',
} as const

/** The site's cover, for a page with no picture of its own. */
export const siteShareImage: ShareImage = {
  url: '/og/ohc-landing-cover.png',
  width: 2548,
  height: 1238,
  alt: 'Open Healthcare Network — Digital Public Goods for Healthcare',
}

/** A page's complete Open Graph and Twitter tags. */
export function shareMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string
  description: string
  /** The page's canonical path, if it has one. */
  path?: string
  image: ShareImage
}): Pick<Metadata, 'openGraph' | 'twitter'> {
  return {
    openGraph: {
      ...siteOpenGraph,
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: {
      ...siteTwitter,
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  }
}

/**
 * A page's title, description, canonical URL and share tags, all its own,
 * plus any other metadata it gives (keywords, robots).
 */
export function pageMetadata({
  title,
  description,
  path,
  image = siteShareImage,
  ...metadata
}: {
  title: string
  description: string
  path: string
  image?: ShareImage
} & Omit<
  Metadata,
  'title' | 'description' | 'alternates' | 'openGraph' | 'twitter'
>): Metadata {
  return {
    title,
    description,
    ...metadata,
    alternates: { canonical: path },
    ...shareMetadata({ title, description, path, image }),
  }
}
