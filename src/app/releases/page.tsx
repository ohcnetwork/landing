import { ArrowRight, ArrowUpRight, Github, Presentation } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Clip } from './care-matcha/clip'
import styles from './releases.module.css'

// Fonts load in the browser: next/font's build-time download fails on
// Cloudflare Pages for Inter Tight.
const fonts =
  'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600;700;800&family=Inter:wght@400;500;600&display=swap'

const title = 'CARE releases'
const description =
  'Every major version of CARE, the open-source EMR: CARE 3.1 Matcha, the CARE 3.0 re-architecture and the 1.x series.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/releases' },
  openGraph: {
    type: 'website',
    siteName: 'Open Healthcare Network',
    url: '/releases',
    title,
    description,
    images: [
      {
        url: '/releases/care-matcha/release-card.jpg',
        width: 1200,
        height: 630,
        alt: 'CARE Matcha, release 3.1 of the open-source EMR',
      },
    ],
  },
}

const past = [
  {
    version: '3.0',
    name: 'The re-architecture',
    date: 'February 2025',
    text: 'CARE rebuilt from the ground up on a FHIR-aligned data model, for interoperability and a more flexible EMR and HMIS. Followed by 32 patch releases through December 2025.',
    links: [
      { label: 'Keynote', href: 'https://decks.ohc.network/core/care-3-0/' },
      {
        label: 'Release notes',
        href: 'https://github.com/ohcnetwork/care/releases/tag/v3.0.0',
      },
      {
        label: 'Patch releases',
        href: 'https://github.com/ohcnetwork/care_fe/releases',
      },
    ],
  },
  {
    version: '1.x',
    name: 'Where CARE began',
    date: '2020 – 2023',
    text: 'The original CARE, built to coordinate care during COVID-19 and grown into a hospital management system used across Indian states.',
    links: [
      { label: 'Keynote', href: 'https://decks.ohc.network/core/care-1-0/' },
      {
        label: 'Release notes',
        href: 'https://github.com/ohcnetwork/care/releases?q=v1&expanded=true',
      },
    ],
  },
]

export default function Releases() {
  return (
    <div className={styles.page}>
      <link rel="stylesheet" href={fonts} precedence="default" />
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link
            href="/"
            className={styles.logo}
            aria-label="Open Healthcare Network home"
          >
            <Image
              src="/releases/care-matcha/care-logo.svg"
              alt="CARE"
              width={108}
              height={28}
              priority
            />
            <span>Releases</span>
          </Link>
          <a
            className={styles.headerLink}
            href="https://github.com/ohcnetwork/care_fe"
          >
            <Github size={15} aria-hidden="true" /> GitHub
          </a>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>Releases</h1>
          <p>Every major version of CARE, the open-source EMR.</p>
        </div>

        <article className={styles.latest} aria-labelledby="v31">
          <div className={styles.latestCopy}>
            <p className={styles.meta}>
              <span className={styles.badge}>Latest</span> Version 3.1 ·
              December 2026
            </p>
            <h2 id="v31">
              CARE <span>Matcha</span>
            </h2>
            <p className={styles.lead}>
              One-screen admissions, forms that act, encounter workspaces for
              every bedside, a plugin App Store and CARE AI. 127 new features
              and 115 fixes in nine weeks.
            </p>
            <div className={styles.actions}>
              <Link className={styles.primary} href="/releases/care-matcha">
                Explore CARE 3.1 <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                className={styles.secondary}
                href="https://decks.ohc.network/core/care-3-1-keynote/"
              >
                <Presentation size={16} aria-hidden="true" /> Keynote
              </a>
              <Link className={styles.secondary} href="/events/3.1-demo">
                Demo Day
              </Link>
            </div>
          </div>
          <div className={styles.latestMedia}>
            <Clip
              slug="ws-teleicu"
              label="A TeleICU workspace in CARE 3.1"
              priority
            />
          </div>
        </article>

        <h2 className={styles.pastTitle}>Earlier versions</h2>
        <ol className={styles.past}>
          {past.map((r) => (
            <li key={r.version}>
              <div className={styles.version}>{r.version}</div>
              <div>
                <p className={styles.meta}>{r.date}</p>
                <h3>{r.name}</h3>
                <p>{r.text}</p>
                <div className={styles.links}>
                  {r.links.map((l) => (
                    <a key={l.label} href={l.href}>
                      {l.label} <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </main>

      <footer className={styles.footer}>
        <span>Open Healthcare Network Foundation</span>
        <Link href="/">
          ohc.network <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </footer>
    </div>
  )
}
