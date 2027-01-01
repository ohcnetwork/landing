import type { MetadataRoute } from 'next'

import type { StoreApp } from '@/lib/app-store'
import { getStoreApps } from '@/lib/app-store-data'

export const dynamic = 'force-static'

const baseUrl = 'https://ohc.network'
const lastModified = new Date('2026-05-27')

const routes = [
  ['', 1],
  ['/about', 0.8],
  ['/about/team', 0.7],
  ['/about/team/foundation', 0.7],
  ['/foundation/governance', 0.8],
  ['/about/security-compliance', 0.7],
  ['/product/care-core', 0.95],
  ['/releases', 0.7, '2026-12-03'],
  ['/releases/care-matcha', 0.85, '2026-12-03'],
  ['/proposals/local-compute-for-clinical-ai', 0.6, '2026-12-25'],
  ['/product/care-ai', 0.95],
  ['/product/apps-integrations', 0.85],
  ['/apps', 0.9, '2026-12-11'],
  ['/product/standards-architecture', 0.85],
  ['/solutions', 0.8],
  ['/solutions/hospital-management', 0.95],
  ['/solutions/teleicu', 0.8],
  ['/solutions/palliative-care', 0.8],
  ['/solutions/care-clinics', 0.7],
  ['/solutions/emergency-critical-care', 0.8, '2026-12-03'],
  ['/solutions/mother-child-health', 0.8, '2026-12-27'],
  ['/solutions/diabetes', 0.8, '2026-12-27'],
  ['/solutions/specialty-clinics', 0.75, '2026-12-03'],
  ['/solutions/diagnostics-pharmacy', 0.8, '2026-12-03'],
  ['/solutions/care-janwar', 0.6],
  ['/impact', 0.85],
  ['/network', 0.75],
  ['/ecosystem/implementation-partners', 0.75],
  ['/ecosystem/clinicians', 0.7],
  ['/build-on-care', 0.85],
  ['/developers', 0.8],
  ['/support', 0.75],
  ['/supporters', 0.6],
  ['/blog', 0.75],
  ['/blog/november-2026-care-updates', 0.6, '2026-11-30'],
  ['/blog/series/from-the-field', 0.7, '2026-12-12'],
  ['/blog/foundation-first-year-celebration', 0.6, '2026-12-16'],
  ['/blog/field-visits-jharkhand-manipur', 0.6, '2026-12-12'],
  ['/blog/demonstrating-care-at-aiims-delhi', 0.6, '2026-12-08'],
  ['/blog/care-3-1-matcha-release', 0.6, '2026-12-03'],
  ['/blog/care-at-avanca-dpi-workshop-maputo', 0.6, '2026-11-27'],
  ['/blog/balagopal-chandrasekhar-visits-arike', 0.6, '2026-11-26'],
  ['/blog/care-in-hindustan-times-shared-infrastructure', 0.6, '2026-11-13'],
  ['/blog/gsoc-mentor-summit-2026', 0.6, '2026-11-11'],
  ['/blog/abdm-sandbox-2-open-source-release', 0.6, '2026-10-25'],
  ['/blog/care-telemedicine-launched-at-arike', 0.6, '2026-10-11'],
  [
    '/blog/revamping-abdm-sandbox-with-the-national-health-authority',
    0.6,
    '2026-10-09',
  ],
  ['/blog/ai-for-global-benefit-briefing-new-york', 0.6, '2026-09-22'],
  ['/blog/training-pelsups-to-set-up-care-in-bhutan', 0.6, '2026-09-05'],
  ['/blog/series/clinical-meet', 0.7, '2026-12-21'],
  ['/blog/clinical-meet-closed-case-sheets-care-3-1-tour', 0.6, '2026-12-14'],
  ['/blog/clinical-meet-designing-the-case-sheet', 0.6, '2026-12-21'],
  ['/blog/community-call-push-notifications-patient-portal', 0.6, '2026-12-23'],
  ['/blog/why-open-healthcare-needs-a-foundation', 0.7],
  ['/blog/ai-ready-not-ai-hyped', 0.75],
  ['/blog/care-core-as-operating-layer', 0.7],
  ['/press-media', 0.65],
  ['/showcases', 0.7],
  ['/faq', 0.65, '2026-12-27'],
  ['/system-requirements', 0.65, '2026-10-12'],
  ['/careers', 0.45],
  ['/contact', 0.65],
] as const

function appModified(app: StoreApp) {
  return new Date(app.updated_at ?? app.approved_at ?? lastModified)
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const storeApps = await getStoreApps()
  const pages: MetadataRoute.Sitemap = routes.map(
    ([route, priority, modified]) => {
      let date = modified ? new Date(modified) : lastModified
      // The App Store lists every app, so it changes when any of them does.
      if (route === '/apps') {
        date = new Date(
          Math.max(
            date.getTime(),
            ...storeApps.map((app) => +appModified(app)),
          ),
        )
      }
      return {
        url: `${baseUrl}${route}`,
        lastModified: date,
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority,
      }
    },
  )
  // A page per App Store app, as of this build.
  const apps: MetadataRoute.Sitemap = storeApps.map((app) => ({
    url: `${baseUrl}/apps/${app.id}`,
    lastModified: appModified(app),
    changeFrequency: 'weekly',
    priority: 0.7,
  }))
  return [...pages, ...apps]
}
