'use client'

import { useEffect, useState } from 'react'

import {
  fetchStoreApps,
  isPageableId,
  toCatalogueApp,
  type CatalogueApp,
  type StoreApp,
} from '@/lib/app-store'

// One request per page view, shared by every list on the page.
let live: Promise<StoreApp[]> | undefined

/**
 * The App Store's apps: the list the page was built with, then the live list
 * once the browser has it, so apps approved since the last deploy appear.
 * Screenshots found at build time are kept.
 */
export function useStoreApps(initial: CatalogueApp[]) {
  const [apps, setApps] = useState(initial)
  const [status, setStatus] = useState<'built' | 'live' | 'offline'>('built')

  useEffect(() => {
    let active = true
    live ??= fetchStoreApps()
    live.then(
      (list) => {
        if (!active) return
        const built = new Map(initial.map((app) => [app.id, app]))
        setApps(
          list
            .filter((app) => isPageableId(app.id))
            .map((app) => ({
              ...toCatalogueApp(app),
              screenshot: built.get(app.id)?.screenshot,
            })),
        )
        setStatus('live')
      },
      () => {
        live = undefined
        if (active) setStatus('offline')
      },
    )
    return () => {
      active = false
    }
  }, [initial])

  return { apps, status }
}
