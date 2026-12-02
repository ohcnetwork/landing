import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  CalendarDays,
  ClipboardList,
  FlaskConical,
  Github,
  LayoutPanelLeft,
  Play,
  Video,
} from 'lucide-react'
import type { Metadata } from 'next'
import { Figtree } from 'next/font/google'
import Image from 'next/image'
import Link from 'next/link'
import { DemoGallery } from './demo-gallery'
import { FeatureIndex } from './feature-index'
import styles from './page.module.css'

const figtree = Figtree({ subsets: ['latin'], display: 'swap' })
const release = '/releases/care-matcha'
const event = '/events/3.1-demo'
const brand = '/events/care-matcha'
const title = 'Care Matcha — Care 3.1 release'
const description =
  'Explore Care 3.1 through 20 short product demos, from one-screen admissions and visual form building to lab collection and pharmacy dispensing.'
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
        alt: 'Care Matcha, release 3.1 of the open-source EMR',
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

const stories = [
  {
    icon: BedDouble,
    category: 'Clinical care',
    title: 'Admit a patient in one pass.',
    text: 'Choose a bed, assign the care team and open a billing account on one screen. The ward board shows which beds are occupied, reserved or ready for the next patient.',
    link: 'See one-screen admission',
    demo: 'admission',
  },
  {
    icon: ClipboardList,
    category: 'Forms & workspaces',
    title: 'Give every form a next step.',
    text: 'Design a questionnaire with a live preview, then choose what happens on submission. An answer can trigger a warning, raise an encounter’s priority or add a patient tag.',
    link: 'See questionnaire actions',
    demo: 'questionnaire-actions',
  },
  {
    icon: FlaskConical,
    category: 'Diagnostics',
    title: 'Collect specimens in batches.',
    text: 'Select the tests, scan the labels and collect specimens together. Lab teams can track each sample and issue multiple reports against a single order.',
    link: 'See lab collection',
    demo: 'diagnostics',
  },
]

export default function MatchaReleasePage() {
  return (
    <div className={`${figtree.className} ${styles.page}`}>
      <header className={styles.header}>
        <div className={`${styles.wrap} ${styles.headerInner}`}>
          <div className={styles.brand}>
            <Link href="/" aria-label="Care, Open Healthcare Network home">
              <Image
                src={`${brand}/care-logo.svg`}
                alt="Care"
                width={100}
                height={26}
              />
            </Link>
            <span>Releases</span>
          </div>
          <nav className={styles.nav} aria-label="Release navigation">
            <a href="#release-notes">Release notes</a>
            <Link className={styles.eventLink} href={event}>
              Demo Day <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section aria-labelledby="release-title" className={styles.hero}>
          <div className={`${styles.wrap} ${styles.heroInner}`}>
            <Image
              className={styles.leaf}
              src={`${brand}/matcha-leaf.svg`}
              alt=""
              width={176}
              height={291}
            />
            <div className={styles.heroCopy}>
              <div className={styles.edition}>
                <span>Release 3.1</span>
                <time dateTime="2026-12">December 2026</time>
              </div>
              <h1 id="release-title">
                Care <span>Matcha</span>
              </h1>
              <p>The open-source EMR, rebuilt around the bedside.</p>
              <div className={styles.heroActions}>
                <a className={styles.cta} href="#demos">
                  <Play size={16} aria-hidden="true" /> Explore 20 demos
                </a>
                <a className={styles.noteLink} href="#release-notes">
                  Release notes <ArrowDown size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className={styles.stage}>
              <a
                className={styles.product}
                href="#demo-workspace-studio"
                aria-label="View the Workspace Studio demo"
              >
                <div className={styles.productBar}>
                  <span>
                    <LayoutPanelLeft size={15} aria-hidden="true" /> Workspace
                    Studio
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </div>
                <Image
                  className={styles.productShot}
                  src={`${release}/workspace-studio-hero.webp`}
                  alt="Care Workspace Studio with the ward rounds layout, vitals and quick actions"
                  width={1600}
                  height={900}
                  sizes="(max-width: 800px) 94vw, 53vw"
                  priority
                />
              </a>
            </div>
          </div>
          <dl
            className={`${styles.wrap} ${styles.metrics}`}
            aria-label="Release in numbers"
          >
            <div>
              <dt>New features</dt>
              <dd>127</dd>
            </div>
            <div>
              <dt>Fixes and refinements</dt>
              <dd>115</dd>
            </div>
            <div>
              <dt>Engineering upgrades</dt>
              <dd>27</dd>
            </div>
          </dl>
        </section>

        <section
          className={`${styles.wrap} ${styles.gallerySection}`}
          aria-labelledby="demo-heading"
        >
          <div className={styles.sectionLead}>
            <h2 id="demo-heading">See Matcha in action.</h2>
            <p>
              Pick a workflow to see how it works in Care. Each walkthrough
              takes less than 30 seconds.
            </p>
          </div>
          <DemoGallery />
        </section>

        <section
          className={styles.storySection}
          aria-labelledby="story-heading"
        >
          <div className={styles.wrap}>
            <h2 id="story-heading">From the front desk to the bedside.</h2>
            <div className={styles.stories}>
              {stories.map(
                ({ icon: Icon, category, title, text, link, demo }) => (
                  <article key={demo}>
                    <div className={styles.category}>
                      <Icon size={19} aria-hidden="true" />
                      {category}
                    </div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <a href={`#demo-${demo}`}>
                      {link}
                      <ArrowRight size={15} aria-hidden="true" />
                    </a>
                  </article>
                ),
              )}
            </div>
          </div>
        </section>

        <section
          id="release-notes"
          className={`${styles.wrap} ${styles.notes}`}
          aria-labelledby="notes-heading"
        >
          <div className={styles.notesLead}>
            <div>
              <h2 id="notes-heading">Care 3.1 release notes</h2>
              <p>
                Explore the changes across clinical care, scheduling, pharmacy,
                billing, accessibility and the open-source platform underneath.
              </p>
            </div>
            <a href="https://github.com/ohcnetwork/care_fe">
              <Github size={17} aria-hidden="true" /> View source{' '}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <FeatureIndex />
        </section>

        <section
          className={`${styles.wrap} ${styles.event}`}
          aria-labelledby="event-heading"
        >
          <div className={styles.eventCopy}>
            <p>
              <CalendarDays size={16} aria-hidden="true" /> 3 December 2026{' '}
              <span aria-hidden="true">·</span> 3:00 PM IST
            </p>
            <h2 id="event-heading">Care Matcha Demo Day</h2>
            <span>
              Join the team behind Care for a live walkthrough of the release.
            </span>
          </div>
          <Link className={styles.cta} href={event}>
            <Video size={17} aria-hidden="true" /> Event details{' '}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>
      </main>
      <footer className={styles.footer}>
        <div className={`${styles.wrap} ${styles.footerInner}`}>
          <span>Open Healthcare Network Foundation</span>
          <Link href="/">
            ohc.network <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </footer>
    </div>
  )
}
