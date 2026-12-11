/**
 * The site's own demo clips of App Store apps (public/releases/care-matcha),
 * by app id. An app page plays its clip; a card without a README screenshot
 * uses the clip's poster as artwork.
 */
export const appClips: Record<string, { slug: string; label: string }> = {
  care_dental_fe: {
    slug: 'dental',
    label:
      'Recording a tooth condition on the interactive dental chart in CARE',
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
