// Saves the CARE App Store catalogue, with each app's README, to
// src/data/app-store.json. Builds read the live store and fall back to this
// file when the store can't be reached. Run: npm run app-store:snapshot
import { writeFile } from 'node:fs/promises'

const API = 'https://experience.ohc.network/api/plugins/'
const OUT = new URL('../src/data/app-store.json', import.meta.url)

async function getJson(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20_000) })
  if (!response.ok) throw new Error(`${url} answered ${response.status}`)
  return response.json()
}

const apps = []
for (;;) {
  const page = await getJson(`${API}?limit=100&offset=${apps.length}`)
  apps.push(...page.items)
  if (page.items.length === 0 || apps.length >= page.count) break
}

const detailed = []
for (const app of apps) {
  detailed.push(await getJson(`${API}${encodeURIComponent(app.id)}/`))
}

await writeFile(OUT, `${JSON.stringify({ apps: detailed }, null, 2)}\n`)
console.log(`Saved ${detailed.length} apps to ${OUT.pathname}`)
