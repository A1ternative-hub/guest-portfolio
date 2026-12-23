import { useEffect, useState, useSyncExternalStore } from 'react'

/**
 * Phones and touch-first devices. These get the lighter visual effects:
 * a static backdrop, no backdrop-filter blur and no painted text shimmer.
 * Foreground motion still runs. The width caps matter: a desktop browser on
 * a touchscreen or with a faked pointer profile must not drop into the phone
 * layout. Keep this string in sync with the media queries at the bottom of
 * styles/responsive.css.
 */
export const LITE_MEDIA_QUERY =
  '(max-width: 760px), (hover: none) and (pointer: coarse) and (max-width: 960px)'

const PERF_STORAGE_KEY = 'guest-perf-lite'

type NavigatorWithConnection = Navigator & {
  connection?: { saveData?: boolean }
}

let forcedPerf = false
let cachedPerf: boolean | null = null
let cachedLite: boolean | null = null
let mqlBound = false
const perfListeners = new Set<() => void>()
const liteListeners = new Set<() => void>()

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

/**
 * Low-power desktop mode is either measured or an explicit choice. Core count
 * and memory size are not used as guesses: plenty of four-thread or 4 GB
 * machines run the full motion fine, and switching them to a static page made
 * the whole site feel dead. Data Saver is an explicit request for less.
 */
function computePerf() {
  if (!isBrowser()) return false
  if (forcedPerf || readStoredPerf()) return true
  return Boolean((navigator as NavigatorWithConnection).connection?.saveData)
}

function computeLite() {
  if (!isBrowser()) return false
  return typeof window.matchMedia === 'function' && window.matchMedia(LITE_MEDIA_QUERY).matches
}

function syncRootClass(perf: boolean) {
  if (!isBrowser()) return
  document.documentElement.classList.toggle('perf-lite', perf)
}

function emitPerf() {
  cachedPerf = computePerf()
  syncRootClass(cachedPerf)
  for (const listener of perfListeners) listener()
}

function emitLite() {
  cachedLite = computeLite()
  for (const listener of liteListeners) listener()
}

function ensureMediaListener() {
  if (mqlBound || !isBrowser() || typeof window.matchMedia !== 'function') return
  mqlBound = true
  const mql = window.matchMedia(LITE_MEDIA_QUERY)
  const onChange = () => emitLite()
  if (typeof mql.addEventListener === 'function') mql.addEventListener('change', onChange)
  else if (typeof mql.addListener === 'function') mql.addListener(onChange)
}

export function isLiteMode() {
  if (cachedLite === null) cachedLite = computeLite()
  return cachedLite
}

export function isPerformanceMode() {
  if (cachedPerf === null) cachedPerf = computePerf()
  return cachedPerf
}

/** Call once before the first render so low-power machines never paint the heavy layers. */
export function initPerformanceMode() {
  cachedPerf = computePerf()
  cachedLite = computeLite()
  syncRootClass(cachedPerf)
  ensureMediaListener()
}

/** Switch this tab to the lighter atmosphere once and remember it for the session. */
export function enablePerformanceMode() {
  if (forcedPerf) return
  forcedPerf = true
  try {
    window.sessionStorage.setItem(PERF_STORAGE_KEY, '1')
  } catch {
    /* private mode: the switch still lasts for this page view */
  }
  emitPerf()
}

function subscribeLite(listener: () => void) {
  ensureMediaListener()
  liteListeners.add(listener)
  return () => {
    liteListeners.delete(listener)
  }
}

function subscribePerf(listener: () => void) {
  perfListeners.add(listener)
  return () => {
    perfListeners.delete(listener)
  }
}

export function useLiteMode() {
  return useSyncExternalStore(subscribeLite, isLiteMode, () => false)
}

export function usePerformanceMode() {
  return useSyncExternalStore(subscribePerf, isPerformanceMode, () => false)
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
 * Frame-pacing check for desktops that still crawl under the full atmosphere.
 * It waits for the page to settle after load, then watches a few 1.2 second
 * windows (once at rest, once more after the first scroll). Two low windows in
 * a row, each under 24 fps, freeze the background animation for the session.
 * The threshold is deliberately low: a brief hitch, a slow scroll reveal or a
 * browser that reports a coarse pointer should never trigger it. Foreground
 * motion (reveals, phone hover, gallery, shimmer) keeps running either way.
 */
export function watchFrameHealth() {
  if (!isBrowser() || isPerformanceMode() || isLiteMode() || typeof window.requestAnimationFrame !== 'function') {
    return () => {}
  }
  const reduceMql =
    typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null
  if (reduceMql?.matches) return () => {}

  const WINDOW_MS = 1200
  const MIN_FPS = 24
  const SLOW_WINDOWS_TO_SWITCH = 2
  const WINDOWS_PER_BATCH = 4
  const MAX_BATCHES = 2
  const SETTLE_MS = 1800
  const SCROLL_DELAY_MS = 600
  const RECHECK_GAP_MS = 25000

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
