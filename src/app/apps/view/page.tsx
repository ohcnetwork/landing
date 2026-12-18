import type { Metadata } from 'next'

import { appStoreShareImage } from '@/components/app-store/clips'
import { getCatalogueApps } from '@/lib/app-store-data'
import { shareMetadata } from '@/lib/share-metadata'
import { LiveAppDetail } from './live-app-detail'

const title = 'CARE App Store'
const description =
  'An app for CARE, the open-source EMR, from the CARE App Store. Install it into CARE at runtime, with no rebuild.'

// The page of an app the App Store approved after this site was built. Each
// deploy gives such an app its own static page, which search engines index.
// This one has no canonical: it is not indexed, and the layout's would name
// the home page.
export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: true },
  alternates: { canonical: null },
  ...shareMetadata({ title, description, image: appStoreShareImage }),
}

export default async function AppViewPage() {
  return <LiveAppDetail allApps={await getCatalogueApps()} />
}
