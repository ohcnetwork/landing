'use client'

import { useEffect, useState } from 'react'
import styles from './page.module.css'

const start = new Date('2026-12-03T15:00:00+05:30').getTime()
// The session is planned for 90 minutes.
const end = start + 90 * 60 * 1000

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000))
  return [
    { value: Math.floor(s / 86400), label: 'days' },
    { value: Math.floor((s % 86400) / 3600), label: 'hours' },
    { value: Math.floor((s % 3600) / 60), label: 'minutes' },
    { value: s % 60, label: 'seconds' },
  ]
}

export function Countdown() {
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    setNow(Date.now())
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  // Static export: render nothing time-dependent until the browser knows the time.
  if (now === null)
    return <div className={styles.countdown} aria-hidden="true" />

  if (now >= end) {
    return (
      <div className={styles.countdown}>
        <p className={styles.status}>
          Thank you for joining. The recording will be shared here soon.
        </p>
      </div>
    )
  }

  if (now >= start) {
    return (
      <div className={styles.countdown}>
        <p className={`${styles.status} ${styles.liveNow}`}>
          <span aria-hidden="true" /> Live now
        </p>
      </div>
    )
  }

  const p = parts(start - now).filter((x, i) => i > 0 || x.value > 0)
  return (
    <div
      className={styles.countdown}
      role="timer"
      aria-label="Time until Demo Day"
    >
      {p.map((x) => (
        <div key={x.label}>
          <span>{String(x.value).padStart(2, '0')}</span>
          <small>{x.label}</small>
        </div>
      ))}
    </div>
  )
}
