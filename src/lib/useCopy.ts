import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Copy text to the clipboard with a graceful fallback for non-secure contexts.
 * `copied` flips back to false after `resetAfter` ms so buttons can show feedback.
 */
export function useCopy(text: string, resetAfter = 2000) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  const copy = useCallback(async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
      } else {
        const area = document.createElement('textarea')
        area.value = text
        area.setAttribute('readonly', '')
        area.style.position = 'fixed'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.select()
        document.execCommand('copy')
        area.remove()
      }
      setCopied(true)
      if (timer.current) window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), resetAfter)
    } catch {
      setCopied(false)
    }
  }, [text, resetAfter])

  return { copied, copy }
}

export const dm = { discord: 'gtsw1' } as const

export const formatNumber = (value: number) => Math.round(value).toLocaleString('en-US')
