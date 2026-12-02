import {
  ArrowUpRight,
  CalendarDays,
  CalendarPlus,
  Clock3,
  GitBranch,
  PanelsTopLeft,
  Video,
  Workflow,
} from 'lucide-react'
import type { Metadata } from 'next'
import { Figtree } from 'next/font/google'
import Image from 'next/image'
import Link from 'next/link'
import styles from './page.module.css'

const figtree = Figtree({ subsets: ['latin'], display: 'swap' })
const eventPath = '/events/3.1-demo'
const assets = '/events/care-matcha'
const shareImage = `${assets}/matcha-demo-day.jpg`
const zoomUrl =
  'https://us06web.zoom.us/j/87289907190?pwd=XDN7aEXGI5HwmalmdbX8w98xyG0HBz.1'
const title = 'Care Matcha Demo Day'
const description =
  'Join Open Healthcare Network for a live demo of Care 3.1 on Thursday, 3 December 2026 at 3:00 PM IST.'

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
        alt: 'Care Matcha Demo Day · 3 December 2026 · 3:00 PM IST',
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

const highlights = [
  {
    icon: PanelsTopLeft,
    title: 'Build clinical forms',
    text: 'Design and preview questionnaires in a visual editor, and keep a history of every revision.',
  },
  {
    icon: Workflow,
    title: 'Automate routine work',
    text: 'Set up rules that trigger actions when a form is filled out, without writing code.',
  },
  {
    icon: GitBranch,
    title: 'Coordinate referrals',
    text: 'Follow a referral from request to completion and keep teams in sync across care settings.',
  },
]

export default function MatchaDemoPage() {
  return (
    <div className={`${figtree.className} ${styles.page}`}>
      <header className={styles.header}>
        <div className={`${styles.container} ${styles.headerInner}`}>
          <div className={styles.brand}>
            <Link href="/" aria-label="Care, Open Healthcare Network home">
              <Image
                src={`${assets}/care-logo.svg`}
                alt="Care"
                width={100}
                height={26}
              />
            </Link>
            <span>Events</span>
          </div>
          <Link href="/" className={styles.network}>
            Open Healthcare Network{' '}
            <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </header>

      <main className={styles.container}>
        <section className={styles.invite} aria-labelledby="event-title">
          <div className={styles.poster}>
            <div className={styles.posterCopy}>
              <div className={styles.labels}>
                <span className={styles.live}>
                  <span aria-hidden="true" /> Live webinar
                </span>
                <span>Release 3.1</span>
              </div>
              <h1 id="event-title">
                Care Matcha <span>Demo Day</span>
              </h1>
              <p>
                Join the Care team for a live walkthrough of new ways to build
                clinical forms, automate routine work and coordinate care.
              </p>
            </div>
            <div className={styles.art} aria-hidden="true">
              <div className={styles.pixels} />
              <Image
                src={`${assets}/matcha-leaf.svg`}
                alt=""
                width={176}
                height={291}
                priority
              />
            </div>
          </div>
          <div className={styles.schedule}>
            <div className={styles.scheduleItem}>
              <span className={styles.scheduleIcon}>
                <CalendarDays aria-hidden="true" />
              </span>
              <div>
                <span className={styles.caption}>Date</span>
                <time dateTime="2026-12-03">Thu, 3 Dec 2026</time>
              </div>
            </div>
            <div className={styles.scheduleItem}>
              <span className={styles.scheduleIcon}>
                <Clock3 aria-hidden="true" />
              </span>
              <div>
                <span className={styles.caption}>Time</span>
                <time dateTime="2026-12-03T15:00:00+05:30">3:00 PM IST</time>
              </div>
            </div>
            <div className={styles.actions}>
              <a className={styles.join} href={zoomUrl}>
                <Video aria-hidden="true" /> Join on Zoom
              </a>
              <a
                className={styles.calendar}
                href={`${assets}/demo-day.ics`}
                download="care-matcha-demo-day.ics"
              >
                <CalendarPlus aria-hidden="true" /> Add to calendar
              </a>
            </div>
          </div>
        </section>

        <div className={styles.details}>
          <section aria-labelledby="release-title">
            <h2 id="release-title">What’s new in Care Matcha</h2>
            <ul className={styles.highlights}>
              {highlights.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <span className={styles.featureIcon}>
                    <Icon aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <aside className={styles.meeting} aria-labelledby="meeting-title">
            <h2 id="meeting-title">Joining details</h2>
            <p>Hosted by Open Healthcare Network Foundation.</p>
            <dl>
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
            <p className={styles.recording}>
              A recording will be shared after the session.
            </p>
          </aside>
        </div>

        <section className={styles.impact} aria-labelledby="impact-title">
          <div>
            <h2 id="impact-title">Care across India</h2>
            <p>Hospital management, palliative care and TeleICU.</p>
          </div>
          <dl>
            <div>
              <dt>Live deployments</dt>
              <dd>16</dd>
            </div>
            <div>
              <dt>Healthcare facilities</dt>
              <dd>3,400+</dd>
            </div>
            <div>
              <dt>Patient care encounters</dt>
              <dd>4.7M+</dd>
            </div>
          </dl>
        </section>
      </main>
      <footer className={styles.footer}>
        <div className={`${styles.container} ${styles.footerInner}`}>
          <span>Open Healthcare Network Foundation</span>
          <Link href="/">
            ohc.network <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </footer>
    </div>
  )
}
