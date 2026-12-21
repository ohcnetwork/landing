// Saves CARE's latest numbers from metrics.ohc.network to src/data/stats.json.
// Runs before every build (npm "prebuild"), so each deploy ships current
// numbers. If the metrics site can't be reached or answers with something
// unexpected, the saved copy is kept and the build carries on.
// Set STATS_OFFLINE=1 to skip. Run by hand: npm run stats:snapshot
import { readFile, writeFile } from 'node:fs/promises'

const URL_ =
  process.env.STATS_URL || 'https://metrics.ohc.network/data/stats.json'
const OUT = new URL('../src/data/stats.json', import.meta.url)

if (process.env.STATS_OFFLINE) {
  console.log('stats: STATS_OFFLINE set, using the saved src/data/stats.json')
  process.exit(0)
}

// Everything the pages read while rendering must be there, or the build would
// crash instead of keeping the saved copy.
function invalid(s) {
  const COUNTS = [
    'deployments',
    'live',
    'patients',
    'encounters',
    'users',
    'facilities',
  ]
  const isCounts = (c) =>
    c &&
    COUNTS.every((k) => Number.isFinite(c[k])) &&
    typeof c.encounters_by_type === 'object'
  if (s?.schema !== 1) return 'schema is not 1'
  if (typeof s.as_of !== 'string') return 'no as_of'
  if (!Number.isFinite(s.coverage?.population)) return 'no coverage.population'
  if (!Array.isArray(s.coverage?.states) || s.coverage.states.length === 0)
    return 'no coverage.states'
  if (!isCounts(s.totals) || !(s.totals.users > 0)) return 'totals incomplete'
  if (!s.by_setting || typeof s.by_setting !== 'object') return 'no by_setting'
  for (const [key, c] of Object.entries(s.by_setting))
    if (!isCounts(c)) return `by_setting.${key} incomplete`
  if (!Array.isArray(s.deployments)) return 'no deployments list'
  // The palliative care pages quote Kerala's own row.
  const kerala = s.deployments.find((d) => d?.id === 'kerala')
  if (!kerala || !(kerala.patients > 0) || !(kerala.users > 0))
    return 'no usable kerala deployment'
  return null
}

try {
  const saved = JSON.parse(await readFile(OUT, 'utf8'))
  const response = await fetch(URL_, { signal: AbortSignal.timeout(15_000) })
  if (!response.ok) throw new Error(`${URL_} answered ${response.status}`)
  const next = await response.json()
  const problem = invalid(next)
  if (problem) throw new Error(`unexpected stats.json: ${problem}`)
  if ((next.as_of ?? '') < (saved.as_of ?? '')) {
    throw new Error(
      `live numbers (${next.as_of}) are older than the saved ones (${saved.as_of})`,
    )
  }
  await writeFile(OUT, `${JSON.stringify(next, null, 2)}\n`)
  console.log(
    `stats: saved numbers as of ${next.as_of} (${next.totals.users} users)`,
  )
} catch (error) {
  console.warn(
    `stats: keeping the saved src/data/stats.json (${error.message})`,
  )
}
