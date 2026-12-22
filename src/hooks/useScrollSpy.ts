import { useEffect, useState } from 'react'

/**
 * Lightweight scroll-spy driven by one rAF-throttled scroll listener.
 * Returns '' until the first section approaches the viewport's upper third.
 */
export function useScrollSpy(ids: readonly string[]) {
  const [active, setActive] = useState('')

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const vh = window.innerHeight
      const doc = document.documentElement
      const first = document.getElementById(ids[0])
      if (!first) return

      // Before the first chapter: nothing is active.
      if (window.scrollY + vh * 0.38 < first.offsetTop) {
        setActive('')
        return
      }

      // At the very bottom: always highlight the final chapter.
      if (window.scrollY + vh >= doc.scrollHeight - 4) {
        setActive(ids[ids.length - 1])
        return
      }

      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= vh * 0.42) current = id
      }
      setActive(current)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids])

  return active
}
