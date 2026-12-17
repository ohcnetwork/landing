import dayjs from 'dayjs'
import { BadgeCheck, ChevronRight, Github } from 'lucide-react'

import { Link } from '@/components/link'
import {
  ButtonLink,
  Container,
  CtaBand,
  DemoClip,
  DemoFeature,
  MediaFrame,
  Section,
} from '@/components/site'
import { Badge } from '@/components/ui/badge'
import { PageTitle, SectionTitle } from '@/components/ui/typography'
import {
  APP_STORE_HUB,
  getAppTags,
  humanize,
  needsServerPlugin,
  screenshotAlt,
  shortUrl,
  type CatalogueApp,
} from '@/lib/app-store'
import { AppIcon } from './app-icon'
import { AppStoreStrip } from './app-store-strip'
import { appClips, clipPoster } from './clips'
import { ReadmeBody } from './readme-body'

/**
 * An app's page: what it is, a demo or screenshot, its facts, its README, how
 * to install it, and more apps. Static app pages render it at build time; an
 * app approved since the last build gets it in the browser.
 */
export function AppDetail({
  app,
  readmeHtml,
  allApps,
}: {
  app: CatalogueApp
  /** The README, already rendered safely (see renderReadme). */
  readmeHtml?: string
  allApps: CatalogueApp[]
}) {
  const clip = appClips[app.id]
  const tags = getAppTags(app)
  const serverPlugin = needsServerPlugin(app)
  const facts = [
    {
      label: 'Publisher',
      value: app.organisation.name,
      detail: app.organisation.verified ? 'Verified by OHC' : 'Not verified',
    },
    app.categories?.length && {
      label: 'Category',
      value: humanize(app.categories[0]),
      detail: app.categories.slice(1).map(humanize).join(', ') || undefined,
    },
    app.care_version && {
      label: 'Built for',
      value: `CARE ${app.care_version}`,
      detail: app.branch,
    },
    {
      label: 'Runs',
      value: serverPlugin ? 'Browser and server' : 'In the browser',
      detail: serverPlugin ? 'Needs a server plugin' : 'No server plugin',
    },
    app.updated_at && {
      label: 'Updated',
      value: dayjs(app.updated_at).format('D MMM YYYY'),
    },
    app.license && { label: 'License', value: app.license },
  ].filter((fact) => !!fact) as {
    label: string
    value: string
    detail?: string
  }[]

  return (
    <main>
      <section className="relative isolate overflow-hidden bg-background text-foreground">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-[40rem] bg-linear-to-b from-primary-50 to-background"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-[40rem] bg-[linear-gradient(to_right,var(--color-primary-100)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-primary-100)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)] bg-[size:56px_56px]"
        />
        <Container className="pt-10 pb-16 sm:pt-14 sm:pb-24">
          <nav aria-label="Breadcrumb">
            <ol className="flex min-w-0 items-center gap-1.5 text-sm/6 text-muted-foreground">
              <li>
                <Link
                  href="/apps"
                  className="font-medium hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                >
                  App Store
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-4" />
              </li>
              <li aria-current="page" className="truncate text-foreground">
                {app.name}
              </li>
            </ol>
          </nav>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <AppIcon src={app.icon} name={app.name} size="xl" />
              <div className="mt-6 flex flex-wrap items-center gap-2">
                {tags.map((tag) => (
                  <Link
                    key={tag.slug}
                    href={`/apps?tag=${encodeURIComponent(tag.slug)}`}
                    className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                  >
                    <Badge variant="primary" size="md">
                      {tag.name}
                    </Badge>
                  </Link>
                ))}
              </div>
              <PageTitle className="mt-4">{app.name}</PageTitle>
              {app.description && (
                <p className="mt-5 text-lg/8 text-pretty text-muted-foreground sm:text-xl/8">
                  {app.description}
                </p>
              )}
              <p className="mt-5 flex flex-wrap items-center gap-x-1.5 text-sm/6 text-muted-foreground">
                By
                <span className="font-semibold text-foreground">
                  {app.organisation.name}
                </span>
                {app.organisation.verified && (
                  <span className="inline-flex items-center gap-1 text-primary">
                    <BadgeCheck aria-hidden="true" className="size-4" />
                    Verified publisher
                  </span>
                )}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink href="#install" size="xl">
                  How to install
                </ButtonLink>
                {app.repository && (
                  <ButtonLink
                    href={app.repository}
                    external
                    variant="outline"
                    size="xl"
                  >
                    <Github />
                    Source code
                  </ButtonLink>
                )}
              </div>
            </div>
            <div className="lg:col-span-7">
              <MediaFrame elevated>
                <HeroMedia app={app} clip={clip} />
              </MediaFrame>
            </div>
          </div>
        </Container>
      </section>

      <Section
        tone="muted"
        spacing="compact"
        aria-label={`${app.name} at a glance`}
      >
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {facts.map((fact) => (
            <div key={fact.label} className="min-w-0">
              <dt className="text-xs font-semibold tracking-wide text-soft-foreground uppercase">
                {fact.label}
              </dt>
              <dd className="mt-2 text-lg/7 font-semibold text-pretty text-foreground">
                {fact.value}
              </dd>
              {fact.detail && (
                <dd className="mt-0.5 truncate text-sm/6 text-muted-foreground">
                  {fact.detail}
                </dd>
              )}
            </div>
          ))}
        </dl>
      </Section>

      {readmeHtml && (
        <Section aria-labelledby="about-title">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="min-w-0 lg:col-span-8">
              <SectionTitle id="about-title">About {app.name}</SectionTitle>
              <ReadmeBody
                html={readmeHtml}
                className="mt-8 space-y-5 text-base/7 text-pretty text-muted-foreground [&_a]:font-semibold [&_a]:break-words [&_a]:text-primary [&_a]:underline [&_a]:decoration-primary-300 [&_a]:underline-offset-4 [&_a:hover]:decoration-primary [&_blockquote]:border-l-2 [&_blockquote]:border-primary-300 [&_blockquote]:pl-5 [&_code]:rounded [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.875em] [&_code]:text-foreground [&_h2]:pt-6 [&_h2]:text-2xl/8 [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground [&_h3]:pt-4 [&_h3]:text-xl/7 [&_h3]:font-semibold [&_h3]:text-foreground [&_h4]:font-semibold [&_h4]:text-foreground [&_hr]:border-border [&_img]:inline-block [&_img]:rounded-xl [&_img]:ring-1 [&_img]:ring-border [&_li]:ml-6 [&_li]:list-disc [&_li::marker]:text-primary [&_ol>li]:list-decimal [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-muted [&_pre]:p-4 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_strong]:font-semibold [&_strong]:text-foreground [&_table]:block [&_table]:overflow-x-auto [&_td]:border [&_td]:border-border [&_td]:px-3 [&_td]:py-2 [&_th]:border [&_th]:border-border [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:text-foreground [&_video]:block [&_video]:h-auto [&_video]:w-full [&_video]:rounded-xl [&_video]:bg-muted [&_video]:ring-1 [&_video]:ring-border"
              />
            </div>
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-xl border border-border bg-card p-6 shadow-xs lg:sticky lg:top-24">
                <p className="text-xs font-semibold tracking-wide text-soft-foreground uppercase">
                  Publisher
                </p>
                <div className="mt-4 flex items-center gap-3">
                  {app.organisation.logo && (
                    <img
                      src={app.organisation.logo}
                      alt=""
                      className="h-10 w-auto max-w-24 rounded-md bg-white object-contain p-1 ring-1 ring-border"
                    />
                  )}
                  <p className="flex items-center gap-1.5 font-semibold text-foreground">
                    {app.organisation.name}
                    {app.organisation.verified && (
                      <BadgeCheck
                        aria-label="Verified publisher"
                        className="size-4 shrink-0 text-primary"
                      />
                    )}
                  </p>
                </div>
                {app.organisation.description && (
                  <p className="mt-3 line-clamp-4 text-sm/6 whitespace-pre-line text-muted-foreground">
                    {app.organisation.description}
                  </p>
                )}
                {app.repository && (
                  <a
                    href={app.repository}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 flex items-center gap-2 border-t border-border pt-5 text-sm/6 font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                  >
                    <Github aria-hidden="true" className="size-4 shrink-0" />
                    <span className="truncate">{shortUrl(app.repository)}</span>
                  </a>
                )}
              </div>
            </aside>
          </div>
        </Section>
      )}

      <Section
        tone={readmeHtml ? 'muted' : 'default'}
        id="install"
        aria-labelledby="install-title"
      >
        <DemoFeature
          eyebrow="Install"
          title={<span id="install-title">Add {app.name} to your CARE.</span>}
          clip="app-store"
          clipLabel="Installing an app from the App Store inside CARE"
          points={[
            'Sign in to CARE 3.1 or later as an administrator, and open Admin › Apps',
            `Find ${app.name} in the Store, and choose Install`,
            serverPlugin
              ? 'It needs its plugin on your CARE server: CARE checks for it before installing'
              : 'Nothing to set up on the server: it runs in the browser',
            'CARE asks for any settings it needs, then turns it on for everyone',
          ]}
          link={{
            href: '/product/apps-integrations',
            label: 'How plugins work',
          }}
        >
          No rebuild and no redeploy: CARE loads the app at runtime, and keeps
          it up to date from the App Store.
        </DemoFeature>
      </Section>

      <Section tone={readmeHtml ? 'default' : 'muted'} aria-label="More apps">
        <AppStoreStrip
          apps={allApps}
          exclude={app.id}
          eyebrow="Keep exploring"
          title="More apps for CARE"
        />
      </Section>

      <CtaBand
        eyebrow="CARE App Store"
        title="Built something for CARE?"
        lead="List your app in the App Store, and every CARE deployment can install it."
        primary={{
          href: APP_STORE_HUB,
          label: 'Submit your app',
          external: true,
        }}
        secondary={{ href: '/build-on-care', label: 'Build on CARE' }}
      />
    </main>
  )
}

function HeroMedia({
  app,
  clip,
}: {
  app: CatalogueApp
  clip?: { slug: string; label: string }
}) {
  if (clip) {
    return <DemoClip slug={clip.slug} label={clip.label} priority />
  }
  const image = app.screenshot?.src ?? clipPoster(app.id)
  if (image) {
    return (
      <img
        src={image}
        alt={
          app.screenshot
            ? screenshotAlt(app.screenshot, app.name)
            : `${app.name} in CARE`
        }
        className="block aspect-video w-full rounded-xl object-cover object-left-top"
      />
    )
  }
  return (
    <div className="flex aspect-video items-center justify-center rounded-xl bg-linear-to-br from-primary-50 via-soft-background to-primary-100/60">
      <AppIcon
        src={app.icon}
        name={app.name}
        size="xl"
        className="scale-150 rotate-6 shadow-lg"
      />
    </div>
  )
}
