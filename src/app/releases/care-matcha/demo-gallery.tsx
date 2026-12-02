'use client'

import { CirclePlay, Film, ListVideo, Play } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import styles from './demo-gallery.module.css'
import type { Demo } from './gallery-data'
import { demoGroups } from './gallery-data'

const groupsBySlug = new Map(
  demoGroups.flatMap((group) =>
    group.demos.map((demo) => [demo.slug, group] as const),
  ),
)
const assetPath = '/releases/care-matcha'

function DemoPlayer({ demo }: { demo: Demo }) {
  const [active, setActive] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const poster = `${assetPath}/${demo.slug}.webp`
  const src = `${assetPath}/${demo.slug}.mp4`

  function startDemo() {
    // Mount the player while the browser can still associate play() with this gesture.
    flushSync(() => setActive(true))
    const video = videoRef.current
    if (!video) return
    video.focus({ preventScroll: true })
    // Native controls remain available if the browser asks for another gesture.
    void video.play().catch(() => {})
  }

  if (active) {
    return (
      <video
        ref={videoRef}
        className={styles.player}
        controls
        playsInline
        preload="none"
        width={1920}
        height={1080}
        src={src}
        poster={poster}
        aria-label={`${demo.title} demo`}
        aria-describedby="demo-description"
      >
        <a href={src}>Watch {demo.title}</a>
      </video>
    )
  }

  return (
    <button
      type="button"
      className={styles.posterButton}
      aria-label={`Play ${demo.title} demo`}
      aria-describedby="demo-description"
      onClick={startDemo}
    >
      <Image width={1920} height={1080} src={poster} alt="" />
      <span className={styles.playIcon}>
        <Play
          size={26}
          fill="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </span>
    </button>
  )
}

export function DemoGallery() {
  const [current, setCurrent] = useState(demoGroups[0].demos[0])
  const galleryRef = useRef<HTMLDivElement>(null)
  const group = groupsBySlug.get(current.slug)!

  useEffect(() => {
    function openLinkedDemo() {
      const hash = window.location.hash
      if (!hash.startsWith('#demo-')) return
      const slug = hash.slice('#demo-'.length)
      const demo = groupsBySlug
        .get(slug)
        ?.demos.find((item) => item.slug === slug)
      if (!demo) return
      setCurrent(demo)
      galleryRef.current?.scrollIntoView({ block: 'start' })
    }

    openLinkedDemo()
    window.addEventListener('hashchange', openLinkedDemo)
    return () => window.removeEventListener('hashchange', openLinkedDemo)
  }, [])

  function selectDemo(demo: Demo) {
    setCurrent(demo)
    window.history.replaceState(window.history.state, '', `#demo-${demo.slug}`)
  }

  return (
    <div className={styles.gallery} id="demos" ref={galleryRef}>
      {Array.from(groupsBySlug.keys(), (slug) => (
        <span
          key={slug}
          id={`demo-${slug}`}
          className={styles.anchor}
          aria-hidden="true"
        />
      ))}
      <div className={styles.groups} role="group" aria-label="Demo categories">
        {demoGroups.map((item) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={group === item}
            className={styles.groupButton}
            onClick={() => {
              if (group !== item) selectDemo(item.demos[0])
            }}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className={styles.stage}>
        <label className={styles.mobilePicker}>
          <ListVideo size={18} aria-hidden="true" />
          <span className={styles.srOnly}>Choose a demo in {group.name}</span>
          <select
            value={current.slug}
            onChange={(event) => {
              const demo = group.demos.find(
                (item) => item.slug === event.target.value,
              )
              if (demo) selectDemo(demo)
            }}
          >
            {group.demos.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.title} · 0:{item.seconds}
              </option>
            ))}
          </select>
        </label>
        <figure className={styles.feature}>
          <DemoPlayer key={current.slug} demo={current} />
          <figcaption
            className={styles.caption}
            aria-live="polite"
            aria-atomic="true"
          >
            <div className={styles.captionTop}>
              <h3>{current.title}</h3>
              <span>
                <Film size={15} aria-hidden="true" /> Silent demo · 0:
                {current.seconds}
              </span>
            </div>
            <p id="demo-description">{current.description}</p>
          </figcaption>
        </figure>
        <div className={styles.playlist}>
          <div className={styles.listTitle} aria-hidden="true">
            <span>
              <ListVideo size={17} /> Playlist
            </span>
            <span>{group.demos.length} demos</span>
          </div>
          <ul key={group.name} aria-label={`${group.name} demos`}>
            {group.demos.map((item) => (
              <li key={item.slug}>
                <button
                  className={styles.item}
                  type="button"
                  aria-pressed={current === item}
                  onClick={() => selectDemo(item)}
                >
                  {current === item ? (
                    <Play size={15} fill="currentColor" aria-hidden="true" />
                  ) : (
                    <CirclePlay size={17} aria-hidden="true" />
                  )}
                  <span>{item.title}</span>
                  <span className={styles.duration}>0:{item.seconds}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
