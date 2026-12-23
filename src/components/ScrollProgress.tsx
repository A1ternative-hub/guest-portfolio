import { useEffect, useRef } from 'react'
import { onScrollFrame } from '../lib/scrollFrame'

/**
 * Slim reading-progress bar driven by the shared scroll frame.
 * The scroll range is measured on layout changes, and each frame writes the
 * transform straight to the element so scrolling never re-renders React and
 * never runs a spring simulation.
 */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let max = 0

    const paint = () => {
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      el.style.transform = `scaleX(${progress.toFixed(4)})`
    }

    const measure = () => {
      max = document.documentElement.scrollHeight - window.innerHeight
      paint()
    }

    const stop = onScrollFrame(paint)
    let observer: ResizeObserver | undefined
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(measure)
      observer.observe(document.body)
    }
    window.addEventListener('resize', measure, { passive: true })
    measure()

    return () => {
      stop()
      observer?.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  return <div ref={ref} className="page-progress" aria-hidden="true" />
}
