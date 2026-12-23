import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { useLiteMode, usePerformanceMode } from '../hooks/useMediaQuery'
import { onScrollFrame } from '../lib/scrollFrame'

export type Scene = 'hero' | 'focus' | 'work' | 'modules' | 'luau' | 'about' | 'contact'

const SCENE_TARGETS: [Scene, string][] = [
  ['focus', '.focus'],
  ['work', '#work'],
  ['modules', '#modules'],
  ['luau', '#luau'],
  ['about', '#about'],
  ['contact', '#contact'],
]

/** Hand-placed constellation dots (percent coordinates) for the hero + contact scenes. */
const STARS = [
  { x: 6, y: 18, s: 2, d: -1.2 },
  { x: 14, y: 64, s: 1.5, d: -3.4 },
  { x: 22, y: 30, s: 2.5, d: -5.1 },
  { x: 31, y: 13, s: 1.5, d: -0.4 },
  { x: 38, y: 76, s: 2, d: -2.3 },
  { x: 47, y: 21, s: 1.5, d: -4.6 },
  { x: 55, y: 58, s: 2.5, d: -1.8 },
  { x: 63, y: 84, s: 1.5, d: -5.8 },
  { x: 70, y: 28, s: 2, d: -0.9 },
  { x: 77, y: 66, s: 1.5, d: -3.9 },
  { x: 84, y: 17, s: 2.5, d: -2.7 },
  { x: 91, y: 48, s: 2, d: -4.2 },
  { x: 11, y: 86, s: 1.5, d: -6.3 },
  { x: 42, y: 46, s: 1.2, d: -1.5 },
  { x: 67, y: 9, s: 1.5, d: -0.2 },
  { x: 95, y: 76, s: 1.5, d: -3.1 },
  { x: 27, y: 54, s: 1.2, d: -2 },
  { x: 59, y: 38, s: 1.2, d: -5.4 },
] as const

/**
 * Living atmosphere. Two inputs drive it:
 *  - which chapter of the page you are in (`data-scene`) swaps orb positions and motifs;
 *  - where the pointer is (`--mx/--my/--gx/--gy`) adds parallax, a cursor spotlight and a
 *    flashlight grid, eased with a frame-rate independent lerp.
 * Everything is fixed behind the content, pointer-events: none, and falls still under
 * prefers-reduced-motion or on touch-only devices.
 */
export function Ambient() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const lite = useLiteMode()
  const perf = usePerformanceMode()
  const still = lite || perf
  const [scene, setScene] = useState<Scene>('hero')

  // Which part of the page is on screen? Phones and low-power machines keep
  // the static hero atmosphere, so there is no scroll work to do there.
  // Section positions are cached on layout changes; each scroll frame only
  // compares numbers, so switching chapters adds almost nothing to the frame.
  useEffect(() => {
    if (still) return
    let targets: { id: Scene; top: number }[] = []
    let viewport = window.innerHeight
    let currentScene: Scene = 'hero'

    const update = () => {
      const line = window.scrollY + viewport * 0.46
      let next: Scene = 'hero'
      for (const target of targets) {
        if (target.top <= line) next = target.id
      }
      if (next !== currentScene) {
        currentScene = next
        setScene(next)
      }
    }

    const measure = () => {
      const y = window.scrollY
      viewport = window.innerHeight
      targets = []
      for (const [id, selector] of SCENE_TARGETS) {
        const el = document.querySelector(selector)
        if (el) targets.push({ id, top: el.getBoundingClientRect().top + y })
      }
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
  }, [still])

  // Where is the pointer? Smoothly chase it and publish CSS custom properties.
  useEffect(() => {
    const el = ref.current
    if (!el || reduce || still) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    let raf = 0
    let last = 0
    let tx = 0
    let ty = 0
    let cx = 0
    let cy = 0

    const apply = () => {
      el.style.setProperty('--mx', cx.toFixed(4))
      el.style.setProperty('--my', cy.toFixed(4))
      el.style.setProperty('--gx', `${((cx + 1) * 0.5 * window.innerWidth).toFixed(1)}px`)
      el.style.setProperty('--gy', `${((cy + 1) * 0.5 * window.innerHeight).toFixed(1)}px`)
    }

    const tick = (now: number) => {
      const dt = Math.min(50, now - last)
      last = now
      // Frame-rate independent easing: ~12% of the remaining distance per 60 Hz frame.
      const k = 1 - Math.pow(0.0006, dt / 1000)
      cx += (tx - cx) * k
      cy += (ty - cy) * k
      apply()
      if (Math.abs(tx - cx) > 0.0005 || Math.abs(ty - cy) > 0.0005) {
        raf = requestAnimationFrame(tick)
      } else {
        raf = 0
      }
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      tx = Math.max(-1, Math.min(1, (event.clientX / window.innerWidth) * 2 - 1))
      ty = Math.max(-1, Math.min(1, (event.clientY / window.innerHeight) * 2 - 1))
      if (!raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    }

    apply()
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [reduce, still])

  // The low-power desktop view keeps the full markup and only freezes the
  // ambient layers in CSS, so it never drops down to the phone backdrop.
  if (lite) {
    return (
      <div className="ambient ambient--lite" aria-hidden="true">
        <div className="ambient__base" />
        <div className="ambient__vignette" />
      </div>
    )
  }

  return (
    <>
      <div ref={ref} className="ambient" data-scene={scene} aria-hidden="true">
        <div className="ambient__base" />

        <div className="ambient__parallax">
          <span className="ambient__orb ambient__orb--a" />
          <span className="ambient__orb ambient__orb--b" />
          <span className="ambient__orb ambient__orb--c" />
          <span className="ambient__orb ambient__orb--d" />
        </div>

        {/* Shared layers */}
        <div className="ambient__motif ambient__motif--grid" />
        <div className="ambient__motif ambient__motif--grid-cursor" />

        {/* hero + contact: constellation */}
        <div className="ambient__motif ambient__motif--stars">
          {STARS.map((star, index) => (
            <span
              key={index}
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.s}px`,
                height: `${star.s}px`,
                animationDelay: `${star.d}s`,
              }}
            />
          ))}
        </div>

        {/* focus: three light lanes */}
        <div className="ambient__motif ambient__motif--beams">
          <span />
          <span />
          <span />
        </div>

        {/* work: floating glass panes */}
        <div className="ambient__motif ambient__motif--panes">
          <span />
          <span />
          <span />
        </div>

        {/* modules: broadcast ripples */}
        <div className="ambient__motif ambient__motif--rings">
          <span />
          <span />
          <span />
          <span />
          <i />
        </div>

        {/* luau: scanning lines */}
        <div className="ambient__motif ambient__motif--scan">
          <span />
        </div>

        {/* about: orbit */}
        <div className="ambient__motif ambient__motif--orbit">
          <span className="ambient__orbit-ring" />
          <span className="ambient__orbit-dot" />
        </div>

        {/* contact: slow rays */}
        <div className="ambient__motif ambient__motif--rays" />

        <div className="ambient__spot" />
        <div className="ambient__loom" />
        <div className="ambient__vignette" />
      </div>
      <div className="grain" aria-hidden="true" />
    </>
  )
}
