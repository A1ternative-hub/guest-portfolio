import { useEffect, useState } from 'react'

/**
 * Typewriter line, the little guns.lol-style flourish.
 * Holds the first phrase still when motion is reduced.
 */
export function useTypewriter(phrases: readonly string[], enabled: boolean) {
  const [text, setText] = useState(enabled ? '' : phrases[0])

  useEffect(() => {
    if (!enabled) {
      setText(phrases[0])
      return
    }

    let phraseIndex = 0
    let charIndex = 0
    let deleting = false
    let timer = 0

    const tick = () => {
      const current = phrases[phraseIndex]
      if (!deleting) {
        charIndex += 1
        setText(current.slice(0, charIndex))
        if (charIndex >= current.length) {
          deleting = true
          timer = window.setTimeout(tick, 2200)
          return
        }
        timer = window.setTimeout(tick, 44 + Math.random() * 40)
      } else {
        charIndex -= 1
        setText(current.slice(0, Math.max(0, charIndex)))
        if (charIndex <= 0) {
          deleting = false
          phraseIndex = (phraseIndex + 1) % phrases.length
          timer = window.setTimeout(tick, 340)
          return
        }
        timer = window.setTimeout(tick, 22)
      }
    }

    timer = window.setTimeout(tick, 650)
    return () => window.clearTimeout(timer)
  }, [enabled, phrases])

  return text
}
