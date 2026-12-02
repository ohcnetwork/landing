import { Logo } from '@/components/logo'
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  CalendarPlus,
  Clock3,
  Globe2,
} from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import styles from './page.module.css'

const eventPath = '/events/3.1-demo'
const assets = '/events/care-matcha'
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
        url: `${assets}/invitation.jpg`,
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
    images: [`${assets}/invitation.jpg`],
  },
}

export default function MatchaDemoPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={`${styles.width} ${styles.headerInner}`}>
          <Link href="/" aria-label="Open Healthcare Network home">
            <Logo className={styles.logo} />
          </Link>
          <a className={styles.detailsLink} href="#event-details">
            Event details <ArrowDownRight aria-hidden="true" size={16} />
          </a>
        </div>
      </header>

      <main>
        <section
          aria-labelledby="event-title"
          className={`${styles.width} ${styles.hero}`}
        >
          <div className={styles.heroCopy}>
            <div className={styles.kicker}>
              <span className={styles.dot} /> Demo Day
              <span className={styles.slash} aria-hidden="true">
                /
              </span>
              Release 3.1
            </div>
            <h1 id="event-title" className={styles.title}>
              Care <em>Matcha</em>
            </h1>
            <p className={styles.intro}>
              Join the team behind Care for a live demo of the new features and
              simpler workflows in our open-source healthcare platform.
            </p>
            <div className={styles.when}>
              <time dateTime="2026-12-03">
                <CalendarDays aria-hidden="true" /> Thu, 3 Dec 2026
              </time>
              <time dateTime="2026-12-03T15:00:00+05:30">
                <Clock3 aria-hidden="true" /> 3:00 PM IST
              </time>
            </div>
            <div className={styles.actions}>
              <a className={styles.join} href={zoomUrl}>
                Join on Zoom <ArrowUpRight size={19} aria-hidden="true" />
              </a>
              <a
                className={styles.calendar}
                href={`${assets}/demo-day.ics`}
                download="care-matcha-demo-day.ics"
              >
                <CalendarPlus size={17} aria-hidden="true" /> Add to calendar
              </a>
            </div>
          </div>
          <div className={styles.art}>
            <Image
              src={`${assets}/hero.webp`}
              alt="A sunlit matcha tin bearing the Care Matcha release 3.1 label"
              width={1254}
              height={1254}
              sizes="(max-width: 760px) 100vw, (max-width: 1500px) 49vw, 675px"
              priority
            />
          </div>
        </section>

        <section className={styles.impact} aria-labelledby="impact-title">
          <div className={`${styles.width} ${styles.impactInner}`}>
            <div className={styles.impactHeading}>
              <Globe2 aria-hidden="true" size={20} strokeWidth={1.4} />
              <h2 id="impact-title">Care across India</h2>
            </div>
            <dl className={styles.stats}>
              <div>
                <dt>Live deployments</dt>
                <dd>16</dd>
              </div>
              <div>
                <dt>Healthcare facilities</dt>
                <dd>
                  3,400<span>+</span>
                </dd>
              </div>
              <div>
                <dt>Patient care encounters</dt>
                <dd>
                  4.7M<span>+</span>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section
          id="event-details"
          aria-labelledby="details-title"
          className={`${styles.width} ${styles.session}`}
        >
          <div className={styles.about}>
            <p className={styles.kicker}>About the session</p>
            <h2 id="details-title">Inside the release</h2>
            <p>
              Care supports hospital management, palliative care and TeleICU
              across India. See what’s changing for the teams using it, as Open
              Healthcare Network Foundation walks through Care Matcha.
            </p>
            <p>A recording will be shared after the session.</p>
          </div>
          <div className={styles.meeting}>
            <h3>Joining details</h3>
            <dl>
              <div>
                <dt>Where</dt>
                <dd>
                  <a href={zoomUrl}>
                    Zoom webinar <ArrowUpRight size={15} aria-hidden="true" />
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
      </main>
      <footer className={styles.footer}>
        <div className={`${styles.width} ${styles.footerInner}`}>
          <span>Open Healthcare Network Foundation</span>
          <Link href="/">
            ohc.network <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </footer>
    </div>
  )
}
