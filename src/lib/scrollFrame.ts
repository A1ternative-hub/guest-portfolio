/**
 * One passive scroll listener and one requestAnimationFrame for every
 * scroll-driven effect on the page. Components cache section offsets when the
 * document layout changes, so a scroll frame only does arithmetic and writes.
 * That keeps each 240 Hz frame free of repeated DOM queries and separate loops.
 */
type ScrollFrameListener = () => void

const listeners = new Set<ScrollFrameListener>()
let frame = 0
let listening = false

function flush() {
  frame = 0
  for (const listener of listeners) listener()
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(flush)
}

export function onScrollFrame(listener: ScrollFrameListener) {
  listeners.add(listener)
  if (!listening) {
    listening = true
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
  }
  return () => {
    listeners.delete(listener)
    if (!listeners.size && listening) {
      listening = false
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) cancelAnimationFrame(frame)
      frame = 0
    }
  }
}
