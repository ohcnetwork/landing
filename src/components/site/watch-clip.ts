import { pauseClip, playMuted } from './play-muted'

/**
 * Loads and plays a muted clip only while it is near the screen, and unloads
 * it again when it is scrolled far away, so a page of many clips stays light
 * on phones (eager video crashed iPhone Safari tabs). With reduced motion it
 * loads the clip but waits for the viewer to press play. Returns a function
 * that stops watching.
 */
export function watchClip(video: HTMLVideoElement, src: string) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

  const load = () => {
    if (!video.getAttribute('src')) video.src = src
  }
  const unload = () => {
    if (!video.getAttribute('src')) return
    pauseClip(video)
    video.removeAttribute('src')
    video.load()
  }

  // Near the viewport: load, and play unless reduced motion is on.
  const near = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        load()
        if (!motion.matches) playMuted(video)
      } else {
        pauseClip(video)
      }
    },
    { rootMargin: '200px 0px' },
  )
  // Well off screen: drop the clip so its decoded frames are released.
  const far = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) unload()
    },
    { rootMargin: '150% 0px' },
  )
  near.observe(video)
  far.observe(video)
  return () => {
    near.disconnect()
    far.disconnect()
  }
}
