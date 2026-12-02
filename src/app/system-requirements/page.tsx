import {
  ArrowRight,
  Check,
  ChevronRight,
  Globe,
  Info,
  Monitor,
  Wifi,
} from 'lucide-react'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { TextLink } from '@/components/developers/text-link'
import { Link } from '@/components/link'
import { ButtonLink, Container } from '@/components/site'
import { Eyebrow, Lead, PageTitle } from '@/components/ui/typography'
import { ArticleActions, ArticleNavigation } from './article-navigation'
import {
  practicalSpecifications,
  requirementGroups,
  type RequirementGroup,
} from './requirements'

const title = 'CARE browser requirements'
const description =
  'Practical browser, processor, RAM and connection specifications for using CARE on your device, including alongside video calls.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/system-requirements' },
  openGraph: {
    title,
    description,
    url: '/system-requirements',
    type: 'website',
    siteName: 'Open Healthcare Network',
    images: [
      {
        url: '/og/ohc-landing-cover.png',
        width: 1920,
        height: 1080,
        alt: 'CARE browser requirements',
      },
    ],
  },
  twitter: {
    title,
    description,
    card: 'summary_large_image',
    site: '@ohcnetwork',
    images: ['/og/ohc-landing-cover.png'],
  },
}

const prose =
  'text-base/7 text-pretty text-muted-foreground [&_a]:font-semibold [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4'

function ArticleSection({
  id,
  number,
  title,
  children,
}: {
  id: string
  number: string
  title: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-28 border-t border-border pt-10 first:border-t-0 first:pt-0"
    >
      <div className="flex items-baseline gap-3">
        <span
          aria-hidden="true"
          className="font-mono text-sm text-primary tabular-nums"
        >
          {number}
        </span>
        <h2
          id={`${id}-title`}
          className="text-2xl/8 font-semibold tracking-tight text-balance text-foreground sm:text-3xl/10"
        >
          {title}
        </h2>
      </div>
      <div className={`mt-5 space-y-5 ${prose}`}>{children}</div>
    </section>
  )
}

function Note({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex gap-3 rounded-xl border border-primary-200 bg-primary-50 p-4 sm:p-5">
      <Info
        className="mt-0.5 size-5 shrink-0 text-primary-700"
        aria-hidden="true"
      />
      <div>
        <p className="font-semibold text-foreground">{title}</p>
        <div className="mt-1 text-sm/6 text-muted-foreground sm:text-base/7">
          {children}
        </div>
      </div>
    </div>
  )
}

const tableWrap =
  'overflow-hidden rounded-xl border border-border bg-card shadow-xs'
const th =
  'px-4 py-3 text-left text-xs font-semibold tracking-wide text-muted-foreground uppercase'

function RequirementsTable({ group }: { group: RequirementGroup }) {
  return (
    <>
      <p>{group.description}</p>
      <div className={tableWrap}>
        <table className="w-full border-collapse text-sm/6 sm:text-base/7">
          <caption className="sr-only">{group.title}: what you need</caption>
          <thead className="hidden bg-muted sm:table-header-group">
            <tr>
              <th scope="col" className={`${th} w-1/3`}>
                Requirement
              </th>
              <th scope="col" className={th}>
                What you need
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {group.rows.map((row) => (
              <tr key={row.id} className="flex flex-col sm:table-row">
                <th
                  scope="row"
                  className="px-4 pt-4 text-left align-top font-semibold text-foreground sm:py-4"
                >
                  {row.item}
                </th>
                <td className="px-4 pt-1 pb-4 align-top text-foreground sm:py-4">
                  {row.requirement}
                  {row.guidance && (
                    <p className="mt-1 text-sm/6 text-muted-foreground">
                      {row.guidance}
                    </p>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

function PracticalSpecificationsTable() {
  return (
    <div className={tableWrap}>
      <table className="w-full border-collapse text-sm/6 sm:text-base/7">
        <caption className="sr-only">
          Practical specifications for CARE browser use and video calls
        </caption>
        <thead className="hidden bg-muted md:table-header-group">
          <tr>
            <th scope="col" className={`${th} w-1/5`}>
              Component
            </th>
            <th scope="col" className={th}>
              Practical baseline
            </th>
            <th scope="col" className={th}>
              Recommended for CARE alongside video calls
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {practicalSpecifications.map((row) => (
            <tr key={row.id} className="flex flex-col md:table-row">
              <th
                scope="row"
                className="px-4 pt-4 text-left align-top font-semibold text-foreground md:py-4"
              >
                {row.component}
              </th>
              <td className="px-4 pt-2 align-top text-foreground md:py-4">
                <span className="block text-xs font-semibold tracking-wide text-muted-foreground uppercase md:hidden">
                  Practical baseline
                </span>
                {row.baseline}
              </td>
              <td className="px-4 pt-2 pb-4 align-top text-foreground md:py-4">
                <span className="block text-xs font-semibold tracking-wide text-primary uppercase md:hidden">
                  Recommended with video calls
                </span>
                {row.recommended}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const quickLinks = [
  {
    href: '#web-browsers',
    icon: Globe,
    title: 'Browsers',
    text: 'Compatibility & updates',
  },
  {
    href: '#practical-specifications',
    icon: Monitor,
    title: 'Device specs',
    text: 'Processor, RAM & video calls',
  },
  {
    href: '#network',
    icon: Wifi,
    title: 'Connection',
    text: 'Access while you work',
  },
]

export default function SystemRequirements() {
  return (
    <main>
      <div className="border-b border-border bg-linear-to-b from-primary-50 to-background">
        <Container className="pt-8 pb-12 sm:pt-10 sm:pb-16">
          <nav aria-label="Breadcrumb" className="print:hidden">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/"
                  className="rounded-sm hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                >
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-1">
                <ChevronRight className="size-3.5" aria-hidden="true" />
                <Link
                  href="/support"
                  className="rounded-sm hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                >
                  Support
                </Link>
              </li>
              <li className="flex items-center gap-1">
                <ChevronRight className="size-3.5" aria-hidden="true" />
                <span
                  aria-current="page"
                  className="font-medium text-foreground"
                >
                  Browser requirements
                </span>
              </li>
            </ol>
          </nav>
          <div className="mt-8 max-w-3xl">
            <Eyebrow>CARE · Browser guide</Eyebrow>
            <PageTitle className="mt-3">
              Browser requirements for CARE
            </PageTitle>
            <Lead className="mt-5">
              What you need on your computer, tablet or phone to use CARE in a
              web browser. Check your browser, device, connection and settings
              before you start.
            </Lead>
            <div className="mt-6">
              <ArticleActions />
            </div>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-3 print:hidden">
            {quickLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group/quick flex items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-xs transition-colors hover:border-primary-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-800 ring-1 ring-primary-100 ring-inset">
                  <item.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-foreground">
                    {item.title}
                  </span>
                  <span className="block text-sm text-muted-foreground">
                    {item.text}
                  </span>
                </span>
                <ArrowRight
                  className="size-4 shrink-0 text-muted-foreground transition-transform group-hover/quick:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </Container>
      </div>

      <Container className="py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-3 print:hidden">
            <ArticleNavigation />
          </aside>
          <article
            id="article"
            className="space-y-12 lg:col-span-9 xl:col-span-8"
          >
            <ArticleSection
              id="general-requirements"
              number="01"
              title="Using CARE in your browser"
            >
              <p>
                Open your organisation’s CARE address in your browser and sign
                in with your CARE account. For everyday records and forms, you
                need a current browser, a suitable device and a reliable
                connection.
              </p>
              <Note title="Start with an updated browser.">
                Chrome is recommended. Keep your device software up to date and
                allow JavaScript and CARE’s site storage. Printers, cameras and
                microphones are needed only for features that use them.
              </Note>
            </ArticleSection>

            <ArticleSection
              id="practical-specifications"
              number="02"
              title="Practical specifications"
            >
              <p>
                Suggested specifications for the computer you use to access
                CARE. The recommended configuration gives you more room to use
                CARE while keeping a video call open.
              </p>
              <PracticalSpecificationsTable />
              <Note title="Compare processor performance, not just clock speed.">
                The 2.0 GHz and 2.5 GHz figures are performance guidance, not
                strict base-frequency requirements. A capable modern laptop
                processor may have a lower base clock. Check the model,
                generation, base frequency and maximum boost frequency together.{' '}
                <TextLink
                  href="https://www.intel.com/content/www/us/en/support/articles/000055639/processors.html"
                  arrow={false}
                >
                  Intel explains why base frequency alone cannot compare
                  processors across generations.
                </TextLink>
              </Note>
              <p className="text-sm/6">
                The internet figures are planning targets with spare capacity
                for each device on a video call. On a shared connection, allow
                upload and download capacity for every simultaneous call plus
                CARE, uploads and other traffic. Validate these practical
                targets with your CARE setup and chosen calling service.
              </p>
              <p className="text-sm/6">
                For reference,{' '}
                <a
                  href="https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0058323"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Zoom’s browser requirements
                </a>{' '}
                list 3.8 Mbps upload and 3.0 Mbps download for 1080p video, and
                recommend at least 8 GB RAM on Windows and macOS. The figures
                above are suggested device and connection targets, not measured
                CARE minimums.
              </p>
            </ArticleSection>

            {requirementGroups.map((group, index) => (
              <ArticleSection
                key={group.id}
                id={group.id}
                number={String(index + 3).padStart(2, '0')}
                title={group.title}
              >
                <RequirementsTable group={group} />
              </ArticleSection>
            ))}

            <ArticleSection
              id="getting-started"
              number="07"
              title="Ready to use CARE"
            >
              <p>Check these on the device you will use for your work:</p>
              <ul className="space-y-3">
                {[
                  'Update your browser and open your organisation’s CARE address.',
                  'Sign in and check that the pages and forms you need are readable and easy to use.',
                  'Check document viewing, downloads and printing if your role uses them.',
                  'Check camera and microphone permissions if you use audio or video features.',
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-foreground">
                    <Check
                      className="mt-1 size-5 shrink-0 text-primary"
                      strokeWidth={2.25}
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </ArticleSection>

            <div className="tone-primary-dark flex flex-col gap-6 rounded-2xl bg-background p-6 text-foreground sm:p-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <Eyebrow>Need help?</Eyebrow>
                <h2 className="mt-2 text-xl/7 font-semibold sm:text-2xl/8">
                  Get help using CARE in your browser.
                </h2>
                <p className="mt-2 text-sm/6 text-muted-foreground sm:text-base/7">
                  If a page does not load or a feature does not work, contact
                  your organisation’s CARE support team with your device,
                  browser version and the issue you are seeing.
                </p>
              </div>
              <ButtonLink href="/contact" size="lg" className="shrink-0">
                Contact OHC
              </ButtonLink>
            </div>
            <p className="text-sm print:hidden">
              <a
                href="#site-content"
                className="rounded-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                Back to top ↑
              </a>
            </p>
          </article>
        </div>
      </Container>
    </main>
  )
}
