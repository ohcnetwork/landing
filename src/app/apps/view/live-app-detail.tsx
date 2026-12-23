'use client'

import { PackageX } from 'lucide-react'
import { useEffect, useState } from 'react'

import { AppDetail } from '@/components/app-store/app-detail'
import { ButtonLink, Section } from '@/components/site'
import {
  fetchStoreApp,
  toCatalogueApp,
  type CatalogueApp,
} from '@/lib/app-store'

type State =
  | { status: 'loading' }
  | { status: 'missing' }
  | { status: 'ready'; app: CatalogueApp; readmeHtml?: string }

/** Reads `?id=` and shows that app, fetched from the live App Store. */
export function LiveAppDetail({ allApps }: { allApps: CatalogueApp[] }) {
  const [state, setState] = useState<State>({ status: 'loading' })

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('id')
    if (!id) {
      setState({ status: 'missing' })
      return
    }
    // A page built ahead of time is the better link, if there is one.
    if (allApps.some((app) => app.id === id)) {
      window.location.replace(`/apps/${id}`)
      return
    }
    const controller = new AbortController()
    Promise.all([
      fetchStoreApp(id, controller.signal),
      import('@/lib/app-store-readme'),
    ]).then(
      ([app, { renderReadme }]) => {
        document.title = `${app.name}: CARE App Store - Open Healthcare Network`
        setState({
          status: 'ready',
          app: toCatalogueApp(app),
          readmeHtml: app.readme ? renderReadme(app.readme, app) : undefined,
        })
      },
      () => {
        if (!controller.signal.aborted) setState({ status: 'missing' })
      },
    )
    return () => controller.abort()
  }, [allApps])

  if (state.status === 'ready') {
    return (
      <AppDetail
        app={state.app}
        readmeHtml={state.readmeHtml}
        allApps={allApps}
      />
    )
  }

  return (
    <main>
      <Section>
        <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
          {state.status === 'loading' ? (
            <p role="status" className="text-lg/7 text-muted-foreground">
              Loading the app…
            </p>
          ) : (
            <>
              <PackageX
                aria-hidden="true"
                className="size-10 text-soft-foreground"
              />
              <h1 className="mt-6 text-3xl/10 font-semibold tracking-tight text-foreground">
                App not found
              </h1>
              <p className="mt-3 max-w-md text-base/7 text-muted-foreground">
                It isn’t in the CARE App Store. It may have been removed, or the
                link may be wrong.
              </p>
              <ButtonLink href="/apps" className="mt-8" size="lg">
                Browse apps
              </ButtonLink>
            </>
          )}
        </div>
      </Section>
    </main>
  )
}
