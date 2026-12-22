/**
 * Plays a silent clip, and copes with phones that refuse to.
 *
 * iPhones in Low Power Mode (and some Android battery and data savers) block
 * every autoplay, even muted inline video, so `play()` rejects and the clip
 * sits on its poster. When that happens the clip is remembered, and the
 * viewer's next tap or key press anywhere on the page starts it, since a
 * gesture lifts the block. Taps on a clip's own play/pause button (marked
 * `data-clip-toggle`) are left to that button.
 */

const blocked = new Set<HTMLVideoElement>()
const gestures = ['touchend', 'pointerup', 'click', 'keydown'] as const
let listening = false

function onGesture(event: Event) {
  const target = event.target
  if (target instanceof Element && target.closest('[data-clip-toggle]')) return
  stopListening()
  const clips = [...blocked]
  blocked.clear()
  for (const video of clips) if (video.isConnected) playMuted(video)
}

function listen() {
  if (listening) return
  listening = true
  for (const type of gestures)
    window.addEventListener(type, onGesture, { passive: true })
}

function stopListening() {
  if (!listening) return
  listening = false
  for (const type of gestures) window.removeEventListener(type, onGesture)
}

/** Start a muted clip, retrying on the next gesture if the phone blocks it. */
export function playMuted(video: HTMLVideoElement) {
  // Set as properties too: some browsers only allow muted autoplay when the
  // live `muted` state is set, whatever the markup said.
  video.defaultMuted = true
  video.muted = true
  video
    .play()
    .then(() => {
      blocked.delete(video)
      if (blocked.size === 0) stopListening()
    })
    .catch((error: unknown) => {
      // AbortError means a pause() or new source cut in; nothing to retry.
      if (error instanceof DOMException && error.name === 'AbortError') return
      blocked.add(video)
      listen()
    })
}

/** Pause a clip and stop waiting to start it. */
export function pauseClip(video: HTMLVideoElement) {
  blocked.delete(video)
  if (blocked.size === 0) stopListening()
  video.pause()
}
