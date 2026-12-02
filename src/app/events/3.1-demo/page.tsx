import {
  ArrowRight,
  ArrowUpRight,
  CalendarPlus,
  Presentation,
  Video,
} from 'lucide-react'
import type { Metadata } from 'next'
import { Inter, Inter_Tight } from 'next/font/google'
import Image from 'next/image'
import Link from 'next/link'
import { Clip } from '../../releases/care-matcha/clip'
import { Countdown } from './countdown'
import styles from './page.module.css'

const display = Inter_Tight({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
})
const text = Inter({
  subsets: ['latin'],
  variable: '--font-text',
  display: 'swap',
})

const eventPath = '/events/3.1-demo'
const assets = '/events/care-matcha'
const release = '/releases/care-matcha'
const keynote = 'https://decks.ohc.network/core/care-3-1-keynote/'
const shareImage = `${assets}/matcha-demo-day.jpg`
const zoomUrl =
  'https://us06web.zoom.us/j/87289907190?pwd=XDN7aEXGI5HwmalmdbX8w98xyG0HBz.1'
const googleCalendar =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=CARE%20Matcha%20Demo%20Day' +
  '&dates=20261203T093000Z/20261203T110000Z' +
  `&details=${encodeURIComponent(`A live tour of CARE 3.1. Join on Zoom: ${zoomUrl} (Meeting ID 872 8990 7190, passcode ohcn)`)}` +
  `&location=${encodeURIComponent(zoomUrl)}`
const title = 'CARE Matcha Demo Day'
const description =
  'A live tour of CARE 3.1, Matcha: admissions, forms that act, encounter workspaces, plugins and CARE AI. 3 December 2026, 3:00 PM IST on Zoom.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: eventPath },
  openGraph: {
    type: 'website',
    siteName: 'Open Healthcare Network',
    url: eventPath,
    title,
    description,
    images: [
      {
        url: shareImage,
        width: 1200,
        height: 630,
        alt: 'CARE Matcha Demo Day · 3 December 2026 · 3:00 PM IST',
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

const agenda = [
  {
    n: '01',
    title: 'Clinical care',
    text: 'Global search, one-screen admission, the bed board, referrals, immunizations and safety alerts.',
    slug: 'admission',
    href: `${release}#clinical`,
  },
  {
    n: '02',
    title: 'Forms that act',
    text: 'Questionnaire Studio, actions on submit, drafts, amend and form templates.',
    slug: 'questionnaire-actions',
    href: `${release}#forms`,
  },
  {
    n: '03',
    title: 'Workspaces',
    text: 'Encounter screens for TeleICU, ward rounds, OPD, emergency and a mother & child clinic.',
    slug: 'ws-teleicu',
    href: `${release}#workspaces`,
  },
  {
    n: '04',
    title: 'Operations',
    text: 'Schedule-driven encounters, batch specimen collection, medications and printouts.',
    slug: 'schedule-encounter',
    href: `${release}#operations`,
  },
  {
    n: '05',
    title: 'Plugins',
    text: 'The App Store, questionnaire plugins, dental, vision, pressure sore and fluid balance.',
    slug: 'app-store',
    href: `${release}#plugins`,
  },
  {
    n: '06',
    title: 'CARE AI',
    text: 'Filly the scribe, Vision for documents, Care Ask and AI discharge summaries.',
    slug: 'filly',
    href: `${release}#ai`,
  },
]

export default function MatchaDemoDay() {
  return (
    <div className={`${display.variable} ${text.variable} ${styles.page}`}>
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
            <span>Demo Day</span>
          </Link>
          <a className={styles.headerCta} href={zoomUrl}>
            <Video size={15} aria-hidden="true" /> Join on Zoom
          </a>
        </div>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="event-title">
          <div className={styles.glow} aria-hidden="true" />
          <p className={styles.eyebrow}>
            <span className={styles.dot} aria-hidden="true" /> Live webinar ·
            Release 3.1
          </p>
          <h1 id="event-title" className={styles.title}>
            CARE <span>Matcha</span>
            <br />
            Demo Day
          </h1>
          <p className={styles.when}>
            <time dateTime="2026-12-03T15:00:00+05:30">
              Thursday, 3 December 2026 · 3:00 PM IST
            </time>
          </p>
          <Countdown />
          <div className={styles.actions}>
            <a className={styles.primary} href={zoomUrl}>
              <Video size={17} aria-hidden="true" /> Join on Zoom
            </a>
            <a className={styles.secondary} href={googleCalendar}>
              <CalendarPlus size={17} aria-hidden="true" /> Google Calendar
            </a>
            <a
              className={styles.secondary}
              href={`${assets}/demo-day.ics`}
              download="care-matcha-demo-day.ics"
            >
              <CalendarPlus size={17} aria-hidden="true" /> Apple / Outlook
            </a>
          </div>
          <div className={styles.frame}>
            <Clip
              slug="ws-teleicu"
              label="A TeleICU workspace in CARE 3.1"
              priority
            />
          </div>
        </section>

        <section className={styles.section} aria-labelledby="agenda-title">
          <p className={styles.kicker}>On the agenda</p>
          <h2 id="agenda-title">Six chapters. One patient journey.</h2>
          <p className={styles.lead}>
            Follow a patient from the front desk to discharge, and see what
            changes for the people caring for them at every step.
          </p>
          <ol className={styles.agenda}>
            {agenda.map((a) => (
              <li key={a.n}>
                <Clip slug={a.slug} label={`${a.title} preview`} />
                <div>
                  <span>{a.n}</span>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                  <Link href={a.href}>
                    See the demos <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="join-title">
          <div className={styles.joinGrid}>
            <div>
              <p className={styles.kicker}>Joining details</p>
              <h2 id="join-title">See you on Zoom.</h2>
              <p className={styles.lead}>
                Hosted by Open Healthcare Network Foundation. A recording will
                be shared after the session.
              </p>
            </div>
            <dl className={styles.details}>
              <div>
                <dt>Date</dt>
                <dd>Thursday, 3 December 2026</dd>
              </div>
              <div>
                <dt>Time</dt>
                <dd>3:00 PM IST (09:30 UTC)</dd>
              </div>
              <div>
                <dt>Platform</dt>
                <dd>
                  <a href={zoomUrl}>
                    Zoom <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </dd>
              </div>
              <div>
                <dt>Meeting ID</dt>
                <dd>872 8990 7190</dd>
              </div>
              <div>
                <dt>Passcode</dt>
                <dd>ohcn</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="impact-title">
          <p className={styles.kicker}>CARE today</p>
          <h2 id="impact-title">193M people. 16 deployments.</h2>
          <dl className={styles.stats}>
            <div>
              <dd>4.7M</dd>
              <dt>patient-care records</dt>
            </div>
            <div>
              <dd>1.9M</dd>
              <dt>patients</dt>
            </div>
            <div>
              <dd>3,456</dd>
              <dt>facilities</dt>
            </div>
            <div>
              <dd>20,375</dd>
              <dt>care-team users</dt>
            </div>
          </dl>
          <p className={styles.source}>
            Source:{' '}
            <a href="https://metrics.ohc.network/">metrics.ohc.network</a>, 3
            December 2026
          </p>
        </section>

        <section className={styles.finale} aria-labelledby="finale-title">
          <div className={styles.glow} aria-hidden="true" />
          <h2 id="finale-title">Can’t wait?</h2>
          <p className={styles.lead}>
            Every CARE 3.1 feature is already on the release page, with a short
            demo for each.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primary} href={release}>
              Explore CARE Matcha <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a className={styles.secondary} href={keynote}>
              <Presentation size={17} aria-hidden="true" /> The keynote deck
            </a>
          </div>
        </section>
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
