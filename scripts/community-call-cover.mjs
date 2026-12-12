// Cover art for the Community Call series (posts in the `community-call`
// category). It shares the Clinical Meet covers' dark keynote look, in indigo,
// with a commit graph in place of the heartbeat and an "On the call" card that
// lists the first demos from the post's `demos` frontmatter with their area:
//
//   demos:
//     - title: One frontend build, configured at runtime
//       area: Platform
//       pr: care_fe#17239

const sans = "Figtree, 'Helvetica Neue', Helvetica, Arial, sans-serif"
const mono = "'Geist Mono', 'SF Mono', Menlo, Consolas, monospace"

const ink = {
  base: '#0a0a0a',
  deep: '#1e1b4b',
  text: '#fafafa',
  muted: '#a3a3a3',
  soft: '#d4d4d4',
  faint: '#737373',
  accent: '#818cf8',
  accentSoft: '#a5b4fc',
  glow: '#6366f1',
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

/** A main line with commits, and a feature branch that merges back in. */
function commitGraph(id, x, y) {
  const end = x + 885
  const commits = [x + 40, x + 190, x + 640, x + 770]
  const branchCommits = [x + 330, x + 440]
  return `
  <path d="M ${x} ${y} H ${end}" stroke="${ink.accent}" stroke-opacity="0.18" stroke-width="14" stroke-linecap="round"/>
  <path d="M ${x} ${y} H ${end}" stroke="url(#line-${id})" stroke-width="5" stroke-linecap="round"/>
  <path d="M ${x + 250} ${y} C ${x + 290} ${y}, ${x + 270} ${y - 64}, ${x + 310} ${y - 64} H ${x + 470} C ${x + 510} ${y - 64}, ${x + 490} ${y}, ${x + 530} ${y}" fill="none" stroke="${ink.accentSoft}" stroke-opacity="0.75" stroke-width="4" stroke-linecap="round"/>
  ${commits
    .map(
      (cx) =>
        `<circle cx="${cx}" cy="${y}" r="11" fill="${ink.base}" stroke="${ink.accent}" stroke-width="4"/>`,
    )
    .join('\n  ')}
  ${branchCommits
    .map(
      (cx) =>
        `<circle cx="${cx}" cy="${y - 64}" r="10" fill="${ink.base}" stroke="${ink.accentSoft}" stroke-width="4"/>`,
    )
    .join('\n  ')}
  <circle cx="${x + 530}" cy="${y}" r="15" fill="${ink.accent}" opacity="0.3"/>
  <circle cx="${x + 530}" cy="${y}" r="8" fill="${ink.accentSoft}"/>
  <circle cx="${end}" cy="${y}" r="14" fill="${ink.accent}" opacity="0.25"/>
  <circle cx="${end}" cy="${y}" r="7" fill="${ink.accentSoft}"/>`
}

export function createCommunityCallCover({
  slug,
  title,
  excerpt,
  publishedAt,
  demos = [],
}) {
  const id = slug.replace(/[^a-z0-9-]/gi, '')
  const listed = demos
    .filter((demo) => demo && typeof demo.title === 'string')
    .slice(0, 4)

  let titleSize = 72
  let titleLines = wrap(title, 21)
  if (titleLines.length > 4) {
    titleSize = 60
    titleLines = wrap(title, 26)
  }
  const titleLeading = Math.round(titleSize * 1.16)
  // Centre the title block in the band between the eyebrow and the graph.
  const titleBlock = (titleLines.length - 1) * titleLeading + titleSize
  const titleTop = Math.round(236 + (440 - titleBlock) / 2 + titleSize * 0.78)

  // Rows in the "On the call" card: an area line, then up to two title
  // lines. Rows are added while they fit above the tally line.
  let rowY = 286
  const rows = []
  for (const demo of listed) {
    const label = {
      label: String(demo.area || 'Demo').toUpperCase(),
      color: ink.accentSoft,
    }
    const wrapped = wrap(demo.title, 23)
    const lines = wrapped.slice(0, 2)
    if (wrapped.length > 2) lines[1] = `${lines[1]}…`
    const height = 36 + lines.length * 33 + 30
    if (rowY - 20 + height > 760) break
    rows.push(`
      <circle cx="1104" cy="${rowY - 7}" r="7" fill="${label.color}"/>
      <text x="1124" y="${rowY}" font-family="${mono}" font-size="18" font-weight="600" fill="${label.color}" letter-spacing="2">${label.label}</text>
      ${lines
        .map(
          (line, index) =>
            `<text x="1096" y="${rowY + 38 + index * 33}" font-family="${sans}" font-size="28" font-weight="600" fill="${ink.text}">${escapeXml(line)}</text>`,
        )
        .join('\n      ')}`)
    rowY += height
  }

  const date = coverDate(publishedAt)
  const tally = `${demos.length} ${demos.length === 1 ? 'DEMO' : 'DEMOS'}`

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 1600 1000" role="img" aria-labelledby="title-${id} desc-${id}">
  <title id="title-${id}">${escapeXml(title)}</title>
  <desc id="desc-${id}">${escapeXml(`Community Call, ${date}. ${demos.length} demos. ${excerpt}`)}</desc>
  <defs>
    <linearGradient id="bg-${id}" x1="0" y1="0" x2="0.9" y2="1">
      <stop offset="0" stop-color="${ink.base}"/>
      <stop offset="0.38" stop-color="${ink.base}"/>
      <stop offset="1" stop-color="${ink.deep}"/>
    </linearGradient>
    <radialGradient id="glow-top-${id}" cx="800" cy="-60" r="760" gradientUnits="userSpaceOnUse" gradientTransform="translate(800 -60) scale(1 0.5) translate(-800 60)">
      <stop offset="0" stop-color="${ink.glow}" stop-opacity="0.34"/>
      <stop offset="1" stop-color="${ink.glow}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow-corner-${id}" cx="1520" cy="980" r="560" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${ink.accent}" stop-opacity="0.16"/>
      <stop offset="1" stop-color="${ink.accent}" stop-opacity="0"/>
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
    <linearGradient id="line-${id}" x1="112" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${ink.accent}" stop-opacity="0"/>
      <stop offset="0.18" stop-color="${ink.accent}" stop-opacity="0.9"/>
      <stop offset="1" stop-color="${ink.accentSoft}"/>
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
    <rect x="112" y="122" width="320" height="52" rx="26" fill="${ink.accent}" fill-opacity="0.12" stroke="${ink.accent}" stroke-opacity="0.38" stroke-width="2"/>
    <circle cx="144" cy="148" r="12" fill="${ink.accent}" opacity="0.25"/>
    <circle cx="144" cy="148" r="6" fill="${ink.accentSoft}"/>
    <text x="168" y="156" fill="${ink.accentSoft}" font-family="${sans}" font-size="22" font-weight="700" letter-spacing="4">COMMUNITY CALL</text>
    <text x="460" y="156" fill="${ink.muted}" font-family="${sans}" font-size="22" font-weight="600" letter-spacing="3">ALTERNATE TUESDAYS · 5 PM IST</text>
  </g>

  <g font-family="${sans}" font-size="${titleSize}" font-weight="700" fill="${ink.text}" letter-spacing="-1">
    ${titleLines
      .map(
        (line, index) =>
          `<text x="112" y="${titleTop + index * titleLeading}">${escapeXml(line)}</text>`,
      )
      .join('\n    ')}
  </g>
${commitGraph(id, 112, 760)}

  <text x="112" y="872" font-family="${mono}" font-size="26" font-weight="600" fill="${ink.accentSoft}" letter-spacing="2">${escapeXml(date)}</text>
  <text x="${112 + date.length * 18 + 28}" y="872" font-family="${sans}" font-size="22" font-weight="600" fill="${ink.muted}" letter-spacing="3">OPEN HEALTHCARE NETWORK</text>

  <g>
    <rect x="1056" y="150" width="432" height="700" rx="32" fill="#ffffff" fill-opacity="0.045" stroke="#ffffff" stroke-opacity="0.12" stroke-width="2"/>
    <text x="1096" y="222" font-family="${sans}" font-size="20" font-weight="700" fill="${ink.muted}" letter-spacing="4">ON THE CALL</text>
    ${rows.join('\n')}
    <path d="M1096 772 H1448" stroke="#ffffff" stroke-opacity="0.12" stroke-width="2"/>
    <text x="1096" y="814" font-family="${mono}" font-size="20" font-weight="600" fill="${ink.soft}" letter-spacing="2">${escapeXml(tally)}</text>
  </g>
</svg>
`
}
