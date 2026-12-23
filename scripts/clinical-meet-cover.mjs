// Cover art for the Clinical Call series (posts in the `clinical-meet`
// category). Every cover shares the keynote-deck look: near-black to emerald,
// a heartbeat line, and a card that maps the week's clinical term to the FHIR
// resource CARE records it as. Each post sets that card in its frontmatter:
//
//   cover:
//     term: Continuous infusion
//     resource: MedicationAdministration
//     fields:
//       - rate[x] · UCUM
//       - dosage.route
//       - effective[x]

const sans = "Figtree, 'Helvetica Neue', Helvetica, Arial, sans-serif"
const mono = "'Geist Mono', 'SF Mono', Menlo, Consolas, monospace"

const ink = {
  base: '#0a0a0a',
  deep: '#022c22',
  text: '#fafafa',
  muted: '#a3a3a3',
  soft: '#d4d4d4',
  faint: '#737373',
  green: '#34d399',
  greenSoft: '#6ee7b7',
  glow: '#10b981',
}

// The CARE mark, from public/brand/Care-Icon-on-light.svg (1024 x 920).
const careMark = [
  'M614,460v-204h-204v204h-204v174.86c0,16.1,13.04,29.14,29.14,29.14h174.86v174.86c0,16.1,13.04,29.14,29.14,29.14h145.71c16.1,0,29.14-13.04,29.14-29.14v-174.86h174.86c16.1,0,29.14-13.04,29.14-29.14v-174.86s-204,0-204,0Z',
  'M818,81.14v174.86h-204V81.14c0-16.1,13.04-29.14,29.14-29.14h145.71c16.1,0,29.14,13.04,29.14,29.14ZM992.86,256h-174.86v204h174.86c16.1,0,29.14-13.04,29.14-29.14v-145.71c0-16.1-13.04-29.14-29.14-29.14ZM380.86,52h-145.71c-16.1,0-29.14,13.04-29.14,29.14v174.86h204V81.14c0-16.1-13.04-29.14-29.14-29.14ZM2,285.14v145.71c0,16.1,13.04,29.14,29.14,29.14h174.86v-204H31.14c-16.1,0-29.14,13.04-29.14,29.14Z',
]

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function wrap(text, maxCharacters) {
  const lines = []
  let line = ''
  for (const word of String(text).split(/\s+/)) {
    const next = line ? `${line} ${word}` : word
    if (next.length > maxCharacters && line) {
      lines.push(line)
      line = word
    } else {
      line = next
    }
  }
  if (line) lines.push(line)
  return lines
}

function coverDate(value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date
    .toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    })
    .toUpperCase()
}

/** Three heartbeats: P wave, QRS spike, T wave, on a flat baseline. */
function heartbeat(x, y) {
  const beat =
    'l 60 0 q 15 -16 30 0 l 20 0 l 8 12 l 12 -92 l 12 112 l 10 -32 l 30 0 q 25 -34 50 0 l 43 0'
  return `M ${x} ${y} ${beat} ${beat} ${beat} l 60 0`
}

export function createClinicalMeetCover({
  slug,
  title,
  excerpt,
  publishedAt,
  cover = {},
}) {
  const id = slug.replace(/[^a-z0-9-]/gi, '')
  const term = cover.term || 'Clinical review'
  const resource = cover.resource || 'Encounter'
  const fields = (cover.fields || []).slice(0, 3)

  let titleSize = 72
  let titleLines = wrap(title, 21)
  if (titleLines.length > 4) {
    titleSize = 60
    titleLines = wrap(title, 26)
  }
  const titleLeading = Math.round(titleSize * 1.16)
  // Centre the title block in the band between the eyebrow and the heartbeat.
  const titleBlock = (titleLines.length - 1) * titleLeading + titleSize
  const titleTop = Math.round(236 + (440 - titleBlock) / 2 + titleSize * 0.78)

  const termLines = wrap(term, 15).slice(0, 2)
  const termSize = termLines.some((line) => line.length > 13) ? 40 : 46
  // Sit the "maps to" connector midway between the term and the resource.
  const termBottom = 288 + (termLines.length - 1) * (termSize + 8) + 14
  const mid = Math.round((termBottom + 530) / 2)

  const chipFont = Math.min(34, Math.floor(316 / (resource.length * 0.62)))
  const chipWidth = Math.round(resource.length * chipFont * 0.62) + 52

  const date = coverDate(publishedAt)

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 1600 1000" role="img" aria-labelledby="title-${id} desc-${id}">
  <title id="title-${id}">${escapeXml(title)}</title>
  <desc id="desc-${id}">${escapeXml(`Clinical Call, ${date}. ${term} maps to the FHIR ${resource} resource. ${excerpt}`)}</desc>
  <defs>
    <linearGradient id="bg-${id}" x1="0" y1="0" x2="0.9" y2="1">
      <stop offset="0" stop-color="${ink.base}"/>
      <stop offset="0.38" stop-color="${ink.base}"/>
      <stop offset="1" stop-color="${ink.deep}"/>
    </linearGradient>
    <radialGradient id="glow-top-${id}" cx="800" cy="-60" r="760" gradientUnits="userSpaceOnUse" gradientTransform="translate(800 -60) scale(1 0.5) translate(-800 60)">
      <stop offset="0" stop-color="${ink.glow}" stop-opacity="0.32"/>
      <stop offset="1" stop-color="${ink.glow}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow-corner-${id}" cx="1520" cy="980" r="560" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${ink.green}" stop-opacity="0.16"/>
      <stop offset="1" stop-color="${ink.green}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid-${id}" width="56" height="56" patternUnits="userSpaceOnUse">
      <path d="M56 0H0V56" fill="none" stroke="#ffffff" stroke-opacity="0.06" stroke-width="1"/>
    </pattern>
    <radialGradient id="grid-fade-${id}" cx="800" cy="0" r="900" gradientUnits="userSpaceOnUse" gradientTransform="translate(800 0) scale(1 0.62) translate(-800 0)">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="1" stop-color="#000000"/>
    </radialGradient>
    <mask id="grid-mask-${id}">
      <rect width="1600" height="1000" fill="url(#grid-fade-${id})"/>
    </mask>
    <linearGradient id="pulse-${id}" x1="112" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${ink.green}" stop-opacity="0"/>
      <stop offset="0.18" stop-color="${ink.green}" stop-opacity="0.9"/>
      <stop offset="1" stop-color="${ink.greenSoft}"/>
    </linearGradient>
  </defs>

  <rect width="1600" height="1000" fill="url(#bg-${id})"/>
  <rect width="1600" height="1000" fill="url(#glow-top-${id})"/>
  <rect width="1600" height="1000" fill="url(#glow-corner-${id})"/>
  <rect width="1600" height="1000" fill="url(#grid-${id})" mask="url(#grid-mask-${id})"/>
  <g transform="translate(1296 716) scale(0.56)" fill="#ffffff" opacity="0.025">
    <path d="${careMark[0]}"/>
    <path d="${careMark[1]}"/>
  </g>

  <g>
    <rect x="112" y="122" width="288" height="52" rx="26" fill="${ink.green}" fill-opacity="0.12" stroke="${ink.green}" stroke-opacity="0.38" stroke-width="2"/>
    <circle cx="144" cy="148" r="12" fill="${ink.green}" opacity="0.25"/>
    <circle cx="144" cy="148" r="6" fill="${ink.green}"/>
    <text x="168" y="156" fill="${ink.greenSoft}" font-family="${sans}" font-size="22" font-weight="700" letter-spacing="4">CLINICAL CALL</text>
    <text x="428" y="156" fill="${ink.muted}" font-family="${sans}" font-size="22" font-weight="600" letter-spacing="3">EVERY MONDAY · 8 PM IST</text>
  </g>

  <g font-family="${sans}" font-size="${titleSize}" font-weight="700" fill="${ink.text}" letter-spacing="-1">
    ${titleLines
      .map(
        (line, index) =>
          `<text x="112" y="${titleTop + index * titleLeading}">${escapeXml(line)}</text>`,
      )
      .join('\n    ')}
  </g>

  <path d="${heartbeat(112, 760)}" fill="none" stroke="${ink.green}" stroke-opacity="0.18" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${heartbeat(112, 760)}" fill="none" stroke="url(#pulse-${id})" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="997" cy="760" r="14" fill="${ink.green}" opacity="0.25"/>
  <circle cx="997" cy="760" r="7" fill="${ink.greenSoft}"/>

  <text x="112" y="872" font-family="${mono}" font-size="26" font-weight="600" fill="${ink.greenSoft}" letter-spacing="2">${escapeXml(date)}</text>
  <text x="${112 + date.length * 18 + 28}" y="872" font-family="${sans}" font-size="22" font-weight="600" fill="${ink.muted}" letter-spacing="3">OPEN HEALTHCARE NETWORK</text>

  <g>
    <rect x="1056" y="150" width="432" height="700" rx="32" fill="#ffffff" fill-opacity="0.045" stroke="#ffffff" stroke-opacity="0.12" stroke-width="2"/>
    <text x="1096" y="222" font-family="${sans}" font-size="20" font-weight="700" fill="${ink.muted}" letter-spacing="4">CLINICAL TERM</text>
    <g font-family="${sans}" font-size="${termSize}" font-weight="700" fill="${ink.text}">
      ${termLines
        .map(
          (line, index) =>
            `<text x="1096" y="${288 + index * (termSize + 8)}">${escapeXml(line)}</text>`,
        )
        .join('\n      ')}
    </g>

    <path d="M1112 ${mid - 39} V${mid + 39}" stroke="${ink.green}" stroke-opacity="0.7" stroke-width="3" stroke-dasharray="6 9" stroke-linecap="round"/>
    <path d="M1100 ${mid + 29} L1112 ${mid + 45} L1124 ${mid + 29}" fill="none" stroke="${ink.green}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="1144" y="${mid + 8}" font-family="${sans}" font-size="20" font-weight="600" fill="${ink.faint}" letter-spacing="2">MAPS TO</text>

    <text x="1096" y="552" font-family="${sans}" font-size="20" font-weight="700" fill="${ink.muted}" letter-spacing="4">FHIR R5 RESOURCE</text>
    <rect x="1096" y="572" width="${chipWidth}" height="72" rx="16" fill="${ink.green}" fill-opacity="0.14" stroke="${ink.green}" stroke-opacity="0.45" stroke-width="2"/>
    <text x="1120" y="${608 + Math.round(chipFont * 0.36)}" font-family="${mono}" font-size="${chipFont}" font-weight="600" fill="${ink.greenSoft}">${escapeXml(resource)}</text>

    <g font-family="${mono}" font-size="23" fill="${ink.soft}">
      ${fields
        .map(
          (field, index) =>
            `<text x="1096" y="${704 + index * 44}"><tspan fill="${ink.green}">.</tspan>${escapeXml(field)}</text>`,
        )
        .join('\n      ')}
    </g>
  </g>
</svg>
`
}
