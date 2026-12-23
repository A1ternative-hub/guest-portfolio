import { useEffect, useState, useSyncExternalStore } from 'react'

/**
 * Phones and touch-first devices. These get the lighter visual effects:
 * a static backdrop, no backdrop-filter blur, no GPU filter layers and no
 * idle decorative loops. Keep this string in sync with the media queries
 * at the bottom of styles/responsive.css.
 */
export const LITE_MEDIA_QUERY = '(max-width: 760px), (pointer: coarse)'

const PERF_STORAGE_KEY = 'guest-perf-lite'

type NavigatorWithHints = Navigator & {
  deviceMemory?: number
  connection?: { saveData?: boolean }
}

let forcedPerf = false
let cachedLite: boolean | null = null
let mqlBound = false
const listeners = new Set<() => void>()

function isBrowser() {
  return typeof window !== 'undefined' && typeof document !== 'undefined'
}

function readStoredPerf() {
  if (!isBrowser()) return false
  try {
    return window.sessionStorage.getItem(PERF_STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

/** Hardware hints that older or budget machines report. */
function hardwareLooksWeak() {
  if (!isBrowser()) return false
  const nav = navigator as NavigatorWithHints
  if (nav.connection?.saveData) return true
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory > 0 && nav.deviceMemory <= 4) return true
  if (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency > 0 && nav.hardwareConcurrency <= 4) {
    return true
  }
  return false
}

function computeLite() {
  if (!isBrowser()) return false
  if (forcedPerf || readStoredPerf() || hardwareLooksWeak()) return true
  return typeof window.matchMedia === 'function' && window.matchMedia(LITE_MEDIA_QUERY).matches
}

function syncRootClass(lite: boolean) {
  if (!isBrowser()) return
  document.documentElement.classList.toggle('perf-lite', lite)
}

function emit() {
  cachedLite = computeLite()
  syncRootClass(cachedLite)
  for (const listener of listeners) listener()
}

function ensureMediaListener() {
  if (mqlBound || !isBrowser() || typeof window.matchMedia !== 'function') return
  mqlBound = true
  const mql = window.matchMedia(LITE_MEDIA_QUERY)
  const onChange = () => emit()
  if (typeof mql.addEventListener === 'function') mql.addEventListener('change', onChange)
  else if (typeof mql.addListener === 'function') mql.addListener(onChange)
}

export function isLiteMode() {
  if (cachedLite === null) cachedLite = computeLite()
  return cachedLite
}

/** Call once before the first render so weak machines never paint the heavy layers. */
export function initLiteMode() {
  cachedLite = computeLite()
  syncRootClass(cachedLite)
  ensureMediaListener()
}

/** Switch this tab to the calm, static rendering once and remember it for the session. */
export function enablePerformanceMode() {
  if (forcedPerf) return
  forcedPerf = true
  try {
    window.sessionStorage.setItem(PERF_STORAGE_KEY, '1')
  } catch {
    /* private mode: the switch still lasts for this page view */
  }
  emit()
}

function subscribe(listener: () => void) {
  ensureMediaListener()
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useLiteMode() {
  return useSyncExternalStore(subscribe, isLiteMode, () => false)
}

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return
    const mql = window.matchMedia(query)
    const update = () => setMatches(mql.matches)
    update()
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', update)
      return () => mql.removeEventListener('change', update)
    }
    mql.addListener(update)
    return () => mql.removeListener(update)
  }, [query])

  return matches
}

/**
 * Frame-pacing check for desktops that report decent hardware but still crawl
 * under the ambient scene or a weak GPU. It waits for the page to settle after
 * load, then watches a few 1.5 second windows (once at rest and again while
 * scrolling). Two low windows in a row, under 30 fps each, flip the page to
 * performance mode for the session. A single load hitch is never enough, and
 * the sampler removes its own listeners as soon as it has its answer.
 */
export function watchFrameHealth() {
  if (!isBrowser() || isLiteMode() || typeof window.requestAnimationFrame !== 'function') {
    return () => {}
  }
  const reduceMql =
    typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null
  if (reduceMql?.matches) return () => {}

  const WINDOW_MS = 1500
  const MIN_FPS = 30
  const SLOW_WINDOWS_TO_SWITCH = 2
  const WINDOWS_PER_BATCH = 5
  const MAX_BATCHES = 3
  const SETTLE_MS = 1800
  const SCROLL_DELAY_MS = 500
  const RECHECK_GAP_MS = 20000

  let stopped = false
  let sampling = false
  let loadSeen = document.readyState === 'complete'
  let raf = 0
  let kickTimer = 0
  let windowStart = 0
  let last = 0
  let frames = 0
  let windowsInBatch = 0
  let slowStreak = 0
  let batches = 0
  let lastBatchEnd = 0

  const onScroll = () => {
    if (stopped || sampling || kickTimer || !loadSeen || batches >= MAX_BATCHES) return
    const now = performance.now()
    if (lastBatchEnd && now - lastBatchEnd < RECHECK_GAP_MS) return
    kickTimer = window.setTimeout(startBatch, SCROLL_DELAY_MS)
  }

  const onReduceChange = (event: MediaQueryListEvent) => {
    if (event.matches) stop()
  }

  function stop() {
    if (stopped) return
    stopped = true
    sampling = false
    cancelAnimationFrame(raf)
    window.clearTimeout(kickTimer)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('load', onLoad)
    if (reduceMql) {
      if (typeof reduceMql.removeEventListener === 'function') reduceMql.removeEventListener('change', onReduceChange)
      else if (typeof reduceMql.removeListener === 'function') reduceMql.removeListener(onReduceChange)
    }
  }

  function onLoad() {
    loadSeen = true
    window.removeEventListener('load', onLoad)
    if (stopped || sampling || batches > 0) return
    kickTimer = window.setTimeout(startBatch, SETTLE_MS)
  }

  function scheduleInitialCheck() {
    if (loadSeen) kickTimer = window.setTimeout(startBatch, SETTLE_MS)
    else window.addEventListener('load', onLoad, { once: true })
  }

  function loop(now: number) {
    raf = 0
    if (stopped) return
    if (document.visibilityState !== 'visible') {
      windowStart = 0
      frames = 0
      slowStreak = 0
      raf = requestAnimationFrame(loop)
      return
    }
    if (!windowStart) {
      windowStart = now
      last = now
      frames = 0
    } else {
      const dt = now - last
      last = now
      if (dt >= 0 && dt < 250) frames += 1
      const elapsed = now - windowStart
      if (elapsed >= WINDOW_MS) {
        const fps = (frames * 1000) / elapsed
        windowsInBatch += 1
        windowStart = 0
        if (frames >= 6 && fps < MIN_FPS) slowStreak += 1
        else slowStreak = 0
        if (slowStreak >= SLOW_WINDOWS_TO_SWITCH) {
          enablePerformanceMode()
          stop()
          return
        }
        if (windowsInBatch >= WINDOWS_PER_BATCH) {
          sampling = false
          slowStreak = 0
          lastBatchEnd = now
          if (batches >= MAX_BATCHES) {
            stop()
            return
          }
        }
      }
    }
    raf = requestAnimationFrame(loop)
  }

  function startBatch() {
    kickTimer = 0
    if (stopped || sampling || batches >= MAX_BATCHES || document.visibilityState !== 'visible') return
    sampling = true
    batches += 1
    windowsInBatch = 0
    slowStreak = 0
    windowStart = 0
    frames = 0
    raf = requestAnimationFrame(loop)
  }

  if (reduceMql) {
    if (typeof reduceMql.addEventListener === 'function') reduceMql.addEventListener('change', onReduceChange)
    else if (typeof reduceMql.addListener === 'function') reduceMql.addListener(onReduceChange)
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  scheduleInitialCheck()
  return stop
}
