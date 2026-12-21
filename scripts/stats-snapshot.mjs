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

try {
  const saved = JSON.parse(await readFile(OUT, 'utf8'))
  const response = await fetch(URL_, { signal: AbortSignal.timeout(15_000) })
  if (!response.ok) throw new Error(`${URL_} answered ${response.status}`)
  const next = await response.json()
  if (
    next?.schema !== 1 ||
    !(next?.totals?.users > 0) ||
    typeof next?.coverage?.population !== 'number'
  ) {
    throw new Error('unexpected stats.json shape')
  }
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
