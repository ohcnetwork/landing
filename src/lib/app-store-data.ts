import snapshot from '@/data/app-store.json'

import {
  fetchStoreApp,
  fetchStoreApps,
  isPageableId,
  toCatalogueApp,
  type StoreApp,
} from './app-store'

/**
 * The App Store at build time, for the static pages. It reads the live store,
 * so every deploy picks up newly approved apps, and falls back to the saved
 * snapshot (src/data/app-store.json) if the store can't be reached. Set
 * APP_STORE_OFFLINE=1 to use only the snapshot.
 */
let apps: Promise<StoreApp[]> | undefined

const saved = snapshot.apps as StoreApp[]

export function getStoreApps() {
  apps ??= (
    process.env.APP_STORE_OFFLINE ? Promise.resolve(saved) : loadLive()
  ).then((list) => list.filter((app) => isPageableId(app.id)))
  return apps
}

export async function getCatalogueApps() {
  return (await getStoreApps()).map(toCatalogueApp)
}

export async function getStoreAppById(id: string) {
  return (await getStoreApps()).find((app) => app.id === id)
}

async function loadLive(): Promise<StoreApp[]> {
  const signal = AbortSignal.timeout(30_000)
  try {
    const list = await fetchStoreApps(signal)
    const savedById = new Map(saved.map((app) => [app.id, app]))
    return await Promise.all(
      list.map((app) =>
        fetchStoreApp(app.id, signal).catch(() => ({
          ...app,
          readme: savedById.get(app.id)?.readme,
        })),
      ),
    )
  } catch (error) {
    console.warn('App Store unreachable; using the saved snapshot.', error)
    return saved
  }
}
