import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Github,
  Presentation,
} from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Clip } from './clip'
import {
  actionRules,
  careToday,
  chapters,
  contributors,
  platform,
  releaseNumbers,
  thanks,
} from './content'
import styles from './page.module.css'
import { ReleaseNotes } from './release-notes'

// Fonts load in the browser: next/font's build-time download fails on
// Cloudflare Pages for Inter Tight.
const fonts =
  'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600;700;800&family=Inter:wght@400;500;600&display=swap'

const release = '/releases/care-matcha'
const keynote = 'https://decks.ohc.network/core/care-3-1-keynote/'
const title = 'CARE Matcha · CARE 3.1 release'
const description =
  'CARE 3.1, Matcha: one-screen admissions, forms that act, customisable encounter workspaces, a plugin App Store and CARE AI. See every feature in short demos.'
const shareImage = `${release}/release-card.jpg`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: release },
  openGraph: {
    type: 'website',
    siteName: 'Open Healthcare Network',
    url: release,
    title,
    description,
    images: [
      {
        url: shareImage,
        width: 1200,
        height: 630,
        alt: 'CARE Matcha, release 3.1 of the open-source EMR',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [shareImage],
  },
}

export default function CareMatchaRelease() {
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
              src={`${release}/care-logo.svg`}
              alt="CARE"
              width={108}
              height={28}
              priority
            />
            <span>3.1</span>
          </Link>
          <nav className={styles.chapterNav} aria-label="Release chapters">
            {chapters.map((c) => (
              <a key={c.id} href={`#${c.id}`}>
                {c.name}
              </a>
            ))}
            <a href="#notes">Release notes</a>
          </nav>
          <a className={styles.headerCta} href={keynote}>
            Keynote <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="release-title">
          <div className={styles.glow} aria-hidden="true" />
          <p className={styles.eyebrow}>Release 3.1 · December 2026</p>
          <h1 id="release-title" className={styles.heroTitle}>
            CARE <span>Matcha</span>
          </h1>
          <p className={styles.heroLead}>
            The open-source EMR, rebuilt around the bedside.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.primary} href="#clinical">
              See what’s new <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a className={styles.secondary} href={keynote}>
              <Presentation size={16} aria-hidden="true" /> Watch the keynote
            </a>
          </div>
          <div className={styles.heroFrame}>
            <Clip
              slug="ws-teleicu"
              label="A TeleICU workspace with a live bedside camera and vitals"
              priority
            />
          </div>
        </section>

        <section className={styles.numbers} aria-labelledby="numbers-title">
          <h2 id="numbers-title" className={styles.statement}>
            <span>3 months of planning.</span> Nine weeks of shipping.
          </h2>
          <dl className={styles.stats}>
            {releaseNumbers.map((n) => (
              <div key={n.label}>
                <dd>{n.value}</dd>
                <dt>{n.label}</dt>
              </div>
            ))}
          </dl>
        </section>

        {chapters.map((chapter) => {
          const [lead, ...rest] = chapter.demos
          return (
            <section
              key={chapter.id}
              id={chapter.id}
              className={styles.chapter}
              aria-labelledby={`${chapter.id}-title`}
            >
              <div className={styles.chapterHead}>
                <p className={styles.chapterNum}>
                  {chapter.number} · {chapter.name}
                </p>
                <h2 id={`${chapter.id}-title`}>{chapter.title}</h2>
                <p>{chapter.lead}</p>
              </div>

              <article className={styles.leadDemo}>
                <div className={styles.leadCopy}>
                  <h3>{lead.title}</h3>
                  <p>{lead.text}</p>
                </div>
                <Clip slug={lead.slug} label={`${lead.title} demo`} />
              </article>

              {chapter.id === 'forms' && (
                <div className={styles.rules} aria-labelledby="rules-title">
                  <h3 id="rules-title">
                    When the form says this, CARE does that.
                  </h3>
                  <ul>
                    {actionRules.map((r) => (
                      <li key={r.when}>
                        <p className={styles.ruleIf}>
                          <span>If</span> {r.when}
                        </p>
                        {r.then.map((t) => (
                          <p key={t} className={styles.ruleThen}>
                            {t}
                          </p>
                        ))}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className={styles.demoGrid}>
                {rest.map((d) => (
                  <article key={d.slug} className={styles.demo}>
                    <Clip slug={d.slug} label={`${d.title} demo`} />
                    <h3>{d.title}</h3>
                    <p>{d.text}</p>
                  </article>
                ))}
              </div>

              {chapter.cards && (
                <div className={styles.cards}>
                  {chapter.cards.map((c) => (
                    <article key={c.title} className={styles.card}>
                      <h3>{c.title}</h3>
                      <p>{c.text}</p>
                    </article>
                  ))}
                </div>
              )}

              {chapter.id === 'plugins' && (
                <a
                  className={styles.inlineLink}
                  href="https://ohc.network/build-on-care"
                >
                  Build your own plugin{' '}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              )}
            </section>
          )
        })}

        <section
          id="metrics"
          className={styles.chapter}
          aria-labelledby="metrics-title"
        >
          <div className={styles.chapterHead}>
            <p className={styles.chapterNum}>08 · Metrics</p>
            <h2 id="metrics-title">193M people. 16 deployments.</h2>
            <p>Built in the open, measured in the open.</p>
          </div>
          <dl className={styles.stats}>
            {careToday.map((n) => (
              <div key={n.label}>
                <dd>{n.value}</dd>
                <dt>{n.label}</dt>
              </div>
            ))}
          </dl>
          <p className={styles.source}>
            Source: metrics.ohc.network, 3 December 2026
          </p>
          <div className={styles.demoGrid}>
            <article className={styles.demo}>
              <Clip slug="metrics" label="The public CARE metrics dashboard" />
              <h3>
                <a href="https://metrics.ohc.network/">
                  metrics.ohc.network{' '}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </h3>
              <p>
                Live and public. Anyone can see how CARE is used, as it happens.
              </p>
            </article>
            <article className={styles.demo}>
              <Clip
                slug="contributors"
                label="The OHC contributors leaderboard"
              />
              <h3>
                <a href="https://contributors.ohc.network/">
                  contributors.ohc.network{' '}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </h3>
              <p>
                1,491 contributors over six years. 54 active in the last 30 days
                alone.
              </p>
            </article>
          </div>
        </section>

        <section className={styles.chapter} aria-labelledby="platform-title">
          <div className={styles.chapterHead}>
            <p className={styles.chapterNum}>Under the hood</p>
            <h2 id="platform-title">
              A stronger foundation. Secure by default.
            </h2>
          </div>
          <div className={`${styles.cards} ${styles.cardsFour}`}>
            {platform.map((c) => (
              <article key={c.title} className={styles.card}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="notes"
          className={styles.chapter}
          aria-labelledby="notes-title"
        >
          <div className={styles.chapterHead}>
            <p className={styles.chapterNum}>Release notes</p>
            <h2 id="notes-title">And 200+ more.</h2>
            <p>Every feature in CARE 3.1, searchable by area.</p>
          </div>
          <ReleaseNotes />
          <a
            className={styles.inlineLink}
            href="https://github.com/ohcnetwork/care_fe"
          >
            <Github size={16} aria-hidden="true" /> View the source on GitHub
          </a>
        </section>

        <section className={styles.chapter} aria-labelledby="thanks-title">
          <div className={styles.chapterHead}>
            <p className={styles.chapterNum}>Thank you</p>
            <h2 id="thanks-title">CARE is built together.</h2>
          </div>
          <div className={`${styles.cards} ${styles.cardsFour}`}>
            {thanks.map((c) => (
              <article key={c.title} className={styles.card}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </article>
            ))}
          </div>
          <p className={styles.names}>
            <span>And to everyone who shipped 3.1: </span>
            {contributors.join(' · ')}
          </p>
        </section>

        <section className={styles.finale} aria-labelledby="finale-title">
          <div className={styles.glow} aria-hidden="true" />
          <Image
            src={`${release}/care-logo.svg`}
            alt="CARE"
            width={240}
            height={62}
          />
          <h2 id="finale-title" className={styles.heroTitle}>
            CARE <span>Matcha</span>
          </h2>
          <div className={styles.heroActions}>
            <a className={styles.primary} href={keynote}>
              <Presentation size={16} aria-hidden="true" /> Watch the keynote
            </a>
            <Link className={styles.secondary} href="/events/3.1-demo">
              Demo Day <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              className={styles.secondary}
              href="https://github.com/ohcnetwork/care_fe"
            >
              <Github size={16} aria-hidden="true" /> GitHub
            </a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>Open Healthcare Network Foundation</span>
        <Link href="/releases">All releases</Link>
        <Link href="/">
          ohc.network <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </footer>
    </div>
  )
}
