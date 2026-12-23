import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react'
import {
  gallery,
  github,
  latestRelease,
  SNAPSHOT_DATE,
  telegram,
  totalDownloads,
  type GalleryId,
} from '../data/portfolio'
import { useLiteMode } from '../hooks/useMediaQuery'
import { onScrollFrame } from '../lib/scrollFrame'
import { CountUp } from './ui/CountUp'
import { Magnetic } from './ui/Magnetic'

const EASE = [0.16, 1, 0.3, 1] as const

interface HeroProps {
  onOpenCase: (shot?: GalleryId) => void
}

export function Hero({ onOpenCase }: HeroProps) {
  const reduce = useReducedMotion()
  const lite = useLiteMode()
  const parallax = !reduce && !lite
  const heroRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const nowRef = useRef<HTMLElement>(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const heroInView = useInView(heroRef, { amount: 0.05 })

  // Scroll-linked drift is desktop/mouse only. Phones skip the listener
  // entirely, and the hero box is measured on layout changes so each scroll
  // frame only does the progress arithmetic.
  const progress = useMotionValue(0)
  useEffect(() => {
    if (!parallax) {
      progress.set(0)
      return
    }
    let top = 0
    let height = 1

    const update = () => {
      const y = top - window.scrollY
      progress.set(Math.min(1, Math.max(0, -y / height)))
    }

    const measure = () => {
      const el = heroRef.current
      if (!el) return
      top = el.getBoundingClientRect().top + window.scrollY
      height = Math.max(1, el.offsetHeight)
      update()
    }

    const stop = onScrollFrame(update)
    let observer: ResizeObserver | undefined
    if (typeof ResizeObserver !== 'undefined' && heroRef.current) {
      observer = new ResizeObserver(measure)
      observer.observe(heroRef.current)
    }
    window.addEventListener('resize', measure, { passive: true })
    measure()

    return () => {
      stop()
      observer?.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [parallax, progress])
  const copyY = useTransform(progress, [0, 1], [0, 56])
  const stageY = useTransform(progress, [0, 1], [0, 84])
  const watermarkY = useTransform(progress, [0, 1], [0, -120])

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateY = useSpring(useTransform(mx, [-1, 1], [-7, 7]), { stiffness: 130, damping: 22, mass: 0.6 })
  const rotateX = useSpring(useTransform(my, [-1, 1], [6, -6]), { stiffness: 130, damping: 22, mass: 0.6 })

  const active = gallery[index]

  const nextScreen = useCallback(() => setIndex((value) => (value + 1) % gallery.length), [])

  // Gentle auto-cycle so the mini phone shows all three screens. Pauses on hover/focus
  // and whenever the hero has scrolled out of view.
  useEffect(() => {
    if (reduce || paused || !heroInView) return
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % gallery.length), 4800)
    return () => window.clearInterval(timer)
  }, [reduce, paused, heroInView])

  const onStageMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!parallax || event.pointerType !== 'mouse' || !stageRef.current) return
    const rect = stageRef.current.getBoundingClientRect()
    const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2))
    const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2))
    mx.set(nx)
    my.set(ny)
    stageRef.current.style.setProperty('--nx', nx.toFixed(3))
    stageRef.current.style.setProperty('--ny', ny.toFixed(3))
    stageRef.current.style.setProperty('--lx', `${event.clientX - rect.left}px`)
    stageRef.current.style.setProperty('--ly', `${event.clientY - rect.top}px`)
    // Spotlight coordinates local to the Now card (it sits inside the tilted stage).
    const card = nowRef.current
    if (card) {
      const cardRect = card.getBoundingClientRect()
      card.style.setProperty('--lx', `${(event.clientX - cardRect.left).toFixed(1)}px`)
      card.style.setProperty('--ly', `${(event.clientY - cardRect.top).toFixed(1)}px`)
    }
  }

  const onStageLeave = () => {
    setPaused(false)
    mx.set(0)
    my.set(0)
    stageRef.current?.style.setProperty('--nx', '0')
    stageRef.current?.style.setProperty('--ny', '0')
    nowRef.current?.style.setProperty('--lx', '72%')
    nowRef.current?.style.setProperty('--ly', '30%')
  }

  const onPhoneMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (!parallax || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const el = event.currentTarget
    el.style.setProperty('--tx', `${(((event.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`)
    el.style.setProperty('--ty', `${(((event.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`)
  }

  return (
    <section ref={heroRef} className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <motion.div className="hero__copy" style={parallax ? { y: copyY } : undefined}>
          <motion.p
            className="hero__eyebrow"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.08 }}
          >
            <span className="pulse-dot" aria-hidden="true" />
            Independent developer
            <span className="hero__eyebrow-sep" aria-hidden="true">·</span>
            <span className="hero__eyebrow-handle">gtsw1</span>
          </motion.p>

          <h1 id="hero-title" className="hero__title" aria-label="Guest. I build interfaces that feel alive.">
            <span className="hero__line hero__line--name">
              <motion.span
                className="hero__line-inner"
                initial={reduce ? false : { y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.05, ease: EASE, delay: 0.16 }}
                aria-hidden="true"
              >
                Guest<span className="hero__dot">.</span>
              </motion.span>
            </span>
            <span className="hero__line hero__line--sub">
              <motion.span
                className="hero__line-inner"
                initial={reduce ? false : { y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, ease: EASE, delay: 0.27 }}
                aria-hidden="true"
              >
                I build interfaces
              </motion.span>
            </span>
            <span className="hero__line hero__line--sub">
              <motion.span
                className="hero__line-inner"
                initial={reduce ? false : { y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, ease: EASE, delay: 0.35 }}
                aria-hidden="true"
              >
                that <em className="hero__serif">feel alive.</em>
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero__lede"
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
          >
            I build LSPosed modules for Samsung phones and write Luau in private. I also spend way too long on how every
            tap and frame feels.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.6 }}
          >
            <Magnetic>
              <a className="btn btn--primary" href="#work">
                Explore my work
                <ArrowDownRight size={18} strokeWidth={2.3} />
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn--glass" href="#about">
                More about me
              </a>
            </Magnetic>
          </motion.div>

          <motion.dl
            className="hero__stats"
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.72 }}
          >
            <div className="hero-stat">
              <dt>Module downloads</dt>
              <dd>
                <CountUp value={totalDownloads} />
              </dd>
            </div>
            <div className="hero-stat">
              <dt>GitHub stars</dt>
              <dd>
                <CountUp value={github.stars} />
              </dd>
            </div>
            <div className="hero-stat">
              <dt>Telegram community</dt>
              <dd>{telegram.subscribers}</dd>
            </div>
          </motion.dl>
          <motion.p
            className="hero__snapshot"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            GitHub + Telegram snapshot · {SNAPSHOT_DATE}
          </motion.p>
        </motion.div>

        <motion.div
          ref={stageRef}
          className="hero-stage"
          style={parallax ? { y: stageY } : undefined}
          onPointerMove={onStageMove}
          onPointerEnter={(event) => {
            if (event.pointerType === 'mouse') setPaused(true)
          }}
          onPointerLeave={onStageLeave}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.22 }}
        >
          <div className="hero-stage__aura" aria-hidden="true" />
          <div className="hero-stage__ring hero-stage__ring--a" aria-hidden="true" />
          <div className="hero-stage__ring hero-stage__ring--b" aria-hidden="true" />
          <motion.span
            className="hero-stage__watermark"
            style={parallax ? { y: watermarkY } : undefined}
            aria-hidden="true"
          >
            GUEST
          </motion.span>

          <motion.div
            className="hero-stage__tilt"
            style={parallax ? { rotateX, rotateY, transformPerspective: 1200 } : undefined}
          >
            <motion.article
              ref={nowRef}
              className="hero-now glass-card"
              initial={reduce ? false : { opacity: 0, y: 40, rotate: lite ? 0 : -3 }}
              animate={{ opacity: 1, y: 0, rotate: lite ? 0 : -1.6 }}
              whileHover={parallax ? { y: -6, rotate: -0.6 } : undefined}
              transition={{ duration: 1.05, ease: EASE, delay: 0.28 }}
            >
              <div className="hero-now__top">
                <span className="mini-kicker">Now</span>
                <span className="hero-now__status">
                  <span className="pulse-dot" aria-hidden="true" />
                  Released
                </span>
              </div>

              <div className="hero-now__app">
                <span className="hero-now__icon-wrap">
                  <img
                    src="./assets/colorcc/logo.webp"
                    alt=""
                    width={54}
                    height={54}
                    draggable={false}
                    decoding="async"
                    aria-hidden="true"
                  />
                </span>
                <div className="hero-now__app-text">
                  <h2 className="hero-now__name">
                    ColorCC <span>{latestRelease.version}</span>
                  </h2>
                  <p className="hero-now__sub">LSPosed module · One UI 8 to 9.5</p>
                </div>
              </div>

              <p className="hero-now__line">{latestRelease.headline}.</p>

              <dl className="hero-now__facts">
                <div>
                  <dt>Released</dt>
                  <dd>{latestRelease.dateLabel}</dd>
                </div>
                <div>
                  <dt>APK size</dt>
                  <dd>{latestRelease.sizeLabel}</dd>
                </div>
                <div>
                  <dt>{latestRelease.version} downloads</dt>
                  <dd>{latestRelease.downloads.toLocaleString('en-US')}</dd>
                </div>
              </dl>

              <div className="hero-now__actions">
                <Magnetic strength={0.14}>
                  <button type="button" className="btn btn--primary btn--sm" onClick={() => onOpenCase('panel')}>
                    Read case study
                    <ArrowUpRight size={16} strokeWidth={2.3} />
                  </button>
                </Magnetic>
                <Magnetic strength={0.14}>
                  <a
                    className="btn btn--glass btn--sm"
                    href={latestRelease.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Download ColorCC ${latestRelease.version} APK (${latestRelease.sizeLabel}) from GitHub (opens in a new tab)`}
                  >
                    <Download size={15} strokeWidth={2.2} />
                    Get {latestRelease.version}
                  </a>
                </Magnetic>
              </div>

              <span className="hero-now__spot" aria-hidden="true" />
              <span className="hero-now__sheen" aria-hidden="true" />
            </motion.article>

            <motion.div
              className="hero-mini"
              initial={reduce ? false : { opacity: 0, y: 44, rotate: lite ? 5 : 8 }}
              animate={{ opacity: 1, y: 0, rotate: lite ? 0 : 4 }}
              transition={{ duration: 1.05, ease: EASE, delay: 0.44 }}
            >
              <button
                type="button"
                className="hero-mini__phone"
                onClick={nextScreen}
                onPointerMove={onPhoneMove}
                aria-label={`ColorCC preview showing ${active.label}. Activate to show the next screen.`}
              >
                <span className="hero-mini__screen">
                  <AnimatePresence initial={false}>
                    <motion.img
                      key={active.id}
                      src={active.src}
                      alt={active.alt}
                      width={738}
                      height={1600}
                      draggable={false}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.55, ease: 'easeOut' }}
                    />
                  </AnimatePresence>
                  <span className="hero-mini__glare" aria-hidden="true" />
                </span>
                <span className="hero-mini__island" aria-hidden="true" />
              </button>
              <div className="hero-mini__meta">
                <strong>ColorCC</strong>
                <span>
                  {active.label} · {latestRelease.version}
                </span>
              </div>
            </motion.div>
          </motion.div>

          <div className="hero-controls">
            <div className="hero-screens" role="group" aria-label="ColorCC preview screens">
              {gallery.map((item, itemIndex) => (
                <button
                  key={item.id}
                  type="button"
                  className={itemIndex === index ? 'is-active' : ''}
                  aria-pressed={itemIndex === index}
                  onClick={() => setIndex(itemIndex)}
                >
                  {itemIndex === index ? (
                    <motion.span
                      layoutId="hero-screen-pill"
                      className="hero-screens__pill"
                      transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 480, damping: 38 }}
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="hero-screens__dot" aria-hidden="true" />
                  <span className="hero-screens__label">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <a className="hero__scroll" href="#work" aria-label="Scroll to selected work">
        <span className="hero__scroll-line" aria-hidden="true" />
        <span>Scroll to explore</span>
      </a>
    </section>
  )
}
