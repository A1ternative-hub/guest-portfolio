import { useEffect, useState } from 'react'
import { onScrollFrame } from '../lib/scrollFrame'

/**
 * Lightweight scroll-spy driven by the shared scroll frame.
 * Section positions are measured when the document layout changes, so
 * scrolling only compares cached numbers instead of re-reading every section.
 * Returns '' until the first section approaches the viewport's upper third.
 */
export function useScrollSpy(ids: readonly string[]) {
  const [active, setActive] = useState('')

  useEffect(() => {
    let tops: { id: string; top: number }[] = []
    let docHeight = 0
    let last = ''

    const update = () => {
      if (!tops.length) return
      const vh = window.innerHeight
      const y = window.scrollY
      let current: string

      // Before the first chapter: nothing is active.
      if (y + vh * 0.38 < tops[0].top) {
        current = ''
      } else if (y + vh >= docHeight - 4) {
        // At the very bottom: always highlight the final chapter.
        current = ids[ids.length - 1]
      } else {
        current = tops[0].id
        for (const entry of tops) {
          if (entry.top - y <= vh * 0.42) current = entry.id
        }
      }

      if (current !== last) {
        last = current
        setActive(current)
      }
    }

    const measure = () => {
      const y = window.scrollY
      tops = []
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el) tops.push({ id, top: el.getBoundingClientRect().top + y })
      }
      docHeight = document.documentElement.scrollHeight
      update()
    }

    const stop = onScrollFrame(update)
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
  }, [ids])

  return active
}
