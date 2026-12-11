import type { Metadata } from 'next'

import { getCatalogueApps } from '@/lib/app-store-data'
import { LiveAppDetail } from './live-app-detail'

// The page of an app the App Store approved after this site was built. Each
// deploy gives such an app its own static page, which search engines index.
export const metadata: Metadata = {
  title: 'CARE App Store',
  robots: { index: false, follow: true },
}

export default async function AppViewPage() {
  return <LiveAppDetail allApps={await getCatalogueApps()} />
}
