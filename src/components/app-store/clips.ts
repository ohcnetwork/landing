import type { DemoClipProps } from '@/components/site'
import {
  extractReadmeImages,
  screenshotAlt,
  type StoreApp,
} from '@/lib/app-store'
import type { ShareImage } from '@/lib/share-metadata'

export type AppClip = Pick<DemoClipProps, 'slug' | 'label' | 'toggleClassName'>

/**
 * The site's own demo clips of App Store apps (public/releases/care-matcha),
 * by app id. An app page plays its clip; a card without a README screenshot
 * uses the clip's poster as artwork, and a link to the app's page shows it.
 */
export const appClips: Record<string, AppClip> = {
  care_dental_fe: {
    slug: 'dental',
    label: 'Marking tooth surfaces and selecting a zirconia crown in CARE',
    // Keep the chart's Done button visible during the close-up.
    toggleClassName: 'right-auto left-3',
  },
  care_vision_prescription_fe: {
    slug: 'vision-prescription',
    label: 'Entering a spectacle prescription for each eye in CARE',
  },
  care_pressure_sore_fe: {
    slug: 'pressure-sore',
    label: 'Marking a pressure sore on a body map in CARE',
  },
  care_io_balance_fe: {
    slug: 'io-balance',
    label: 'Charting fluid intake and output through the day in CARE',
  },
  'care-filly': {
    slug: 'filly',
    label:
      'Filly, the CARE AI scribe, filling a consultation form from a doctor-patient conversation',
  },
  'care-ai-vision': {
    slug: 'ai-vision',
    label:
      'CARE AI Vision extracting values from a lab report image into form fields',
  },
}

export const clipBase = '/releases/care-matcha'

export function clipPoster(id: string) {
  const clip = appClips[id]
  return clip ? `${clipBase}/${clip.slug}.jpg` : undefined
}

// Every poster is a 1280×720 frame of its clip.
const posterSize = { width: 1280, height: 720 }

/** The App Store in CARE, for links to the store as a whole. */
export const appStoreShareImage: ShareImage = {
  url: `${clipBase}/app-store.jpg`,
  alt: 'The App Store inside CARE',
  ...posterSize,
}

/**
 * The picture for a link to an app's page: its demo poster, as the page's
 * hero shows (served from this site, with a known size), or else the first
 * screenshot of its README, or else the App Store.
 */
export function appShareImage(
  app: Pick<StoreApp, 'id' | 'name' | 'readme'>,
): ShareImage {
  const clip = appClips[app.id]
  if (clip) {
    return {
      url: `${clipBase}/${clip.slug}.jpg`,
      alt: clip.label,
      ...posterSize,
    }
  }
  const [screenshot] = extractReadmeImages(app.readme)
  if (screenshot) {
    return { url: screenshot.src, alt: screenshotAlt(screenshot, app.name) }
  }
  return appStoreShareImage
}
