import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Check, Download, ShieldAlert, X } from 'lucide-react'
import { GithubIcon as Github } from './ui/GithubIcon'
import {
  gallery,
  github,
  glassFeatures,
  goodToKnow,
  installSteps,
  latestRelease,
  profile,
  releases,
  requirements,
  totalDownloads,
  type GalleryId,
} from '../data/portfolio'

interface CaseStudyModalProps {
  open: boolean
  initialShot: GalleryId
  onClose: () => void
}

const EASE = [0.16, 1, 0.3, 1] as const

export function CaseStudyModal({ open, initialShot, onClose }: CaseStudyModalProps) {
  const reduce = useReducedMotion()
  const modalRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const [active, setActive] = useState<GalleryId>(initialShot)

  useEffect(() => {
    if (open) setActive(initialShot)
  }, [open, initialShot])

  // Lock the page, trap focus, close on Escape and restore focus afterwards.
  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    const bodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 30)

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab' || !modalRef.current) return
      const nodes = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((node) => node.offsetParent !== null)
      if (nodes.length === 0) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = bodyOverflow
      document.removeEventListener('keydown', onKeyDown)
      previous?.focus?.({ preventScroll: true })
    }
  }, [open, onClose])

  const onBackdrop = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onClose()
  }

  const activeIndex = gallery.findIndex((item) => item.id === active)
  const activeItem = gallery[activeIndex] ?? gallery[0]

  const onTabKey = useCallback((event: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const current = gallery.findIndex((item) => item.id === active)
    let next = current
    if (event.key === 'ArrowRight') next = (current + 1) % gallery.length
    if (event.key === 'ArrowLeft') next = (current - 1 + gallery.length) % gallery.length
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = gallery.length - 1
    const nextItem = gallery[next]
    setActive(nextItem.id)
    tabRefs.current[nextItem.id]?.focus()
  }, [active])

  const onGalleryMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-title"
          ref={modalRef}
          onMouseDown={onBackdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.div
            className="modal__panel"
            initial={reduce ? false : { opacity: 0, y: 42, scale: 0.975 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 26, scale: 0.985 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div className="modal__bar">
              <span className="modal__bar-label">
                <span className="modal__bar-dot" aria-hidden="true" />
                Case study · ColorCC
              </span>
              <button
                type="button"
                className="modal__close"
                onClick={onClose}
                ref={closeRef}
                aria-label="Close case study"
              >
                <X size={19} strokeWidth={2.2} />
                <span>Close</span>
                <kbd>Esc</kbd>
              </button>
            </div>

            <div className="modal__hero">
              <img
                src="./assets/colorcc/banner.webp"
                alt="ColorCC banner: the liquid-glass control centre, full media player and layout editor on three phones."
                width={1920}
                height={1080}
                draggable={false}
              />
              <div className="modal__hero-shade" aria-hidden="true" />
            </div>

            <div className="modal__body">
              <section className="modal__intro">
                <div>
                  <span className="mini-kicker">LSPosed module · Released Nov 2026</span>
                  <h2 id="case-title">
                    Samsung’s quick panel, <em>rebuilt in glass.</em>
                  </h2>
                </div>
                <div className="modal__intro-copy">
                  <p>
                    ColorCC replaces One UI’s quick panel with a ColorOS 16-style control centre built on glass, live
                    blur and spring motion. It runs inside System UI as an LSPosed module and changes nothing on disk:
                    turn it off and the stock panel is back.
                  </p>
                  <p>
                    I started it because I loved the ColorOS control centre and missed it every time I picked up a
                    Samsung phone. In twenty days it went from v1.0.0 to v1.4, adding One UI 8 support, four glass
                    finishes, full layout editing and One UI 9.5.
                  </p>
                </div>
              </section>

              <dl className="modal__meta">
                <div>
                  <dt>Latest version</dt>
                  <dd>
                    v1.4 <span>· 4 Dec 2026</span>
                  </dd>
                </div>
                <div>
                  <dt>First release</dt>
                  <dd>
                    v1.0.0 <span>· 14 Nov 2026</span>
                  </dd>
                </div>
                <div>
                  <dt>APK downloads</dt>
                  <dd>{totalDownloads.toLocaleString('en-US')}</dd>
                </div>
                <div>
                  <dt>GitHub</dt>
                  <dd>
                    {github.stars} stars <span>· {github.forks} forks</span>
                  </dd>
                </div>
              </dl>

              <section className="modal__section" aria-labelledby="modal-gallery-title">
                <div className="modal__section-head">
                  <span className="mini-kicker">A closer look</span>
                  <h3 id="modal-gallery-title">Three screens, one glass engine.</h3>
                </div>

                <div className="modal__gallery">
                  <div className="modal__gallery-tabs" role="tablist" aria-label="ColorCC screenshots" onKeyDown={onTabKey}>
                    {gallery.map((item, index) => (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        id={`tab-${item.id}`}
                        aria-selected={active === item.id}
                        aria-controls="case-gallery-panel"
                        tabIndex={active === item.id ? 0 : -1}
                        className={active === item.id ? 'is-active' : ''}
                        ref={(node) => {
                          tabRefs.current[item.id] = node
                        }}
                        onClick={() => setActive(item.id)}
                      >
                        <span className="modal__tab-index">0{index + 1}</span>
                        {item.label}
                      </button>
                    ))}
                  </div>

                  <div
                    className="modal__gallery-body"
                    role="tabpanel"
                    id="case-gallery-panel"
                    aria-labelledby={`tab-${activeItem.id}`}
                    onPointerMove={onGalleryMove}
                  >
                    <div className="modal__phone-wrap">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={activeItem.id}
                          className="modal__phone"
                          initial={reduce ? false : { opacity: 0, y: 18, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
                          transition={{ duration: 0.34, ease: EASE }}
                        >
                          <img
                            src={activeItem.src}
                            alt={activeItem.alt}
                            width={738}
                            height={1600}
                            loading="lazy"
                            draggable={false}
                          />
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={activeItem.id}
                        className="modal__gallery-copy"
                        initial={reduce ? false : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                        transition={{ duration: 0.3, ease: EASE }}
                      >
                        <span className="modal__gallery-kicker">{activeItem.kicker}</span>
                        <h4>{activeItem.title}</h4>
                        <p>{activeItem.description}</p>
                        <ul>
                          {activeItem.details.map((detail) => (
                            <li key={detail}>
                              <span className="modal__check" aria-hidden="true">
                                <Check size={12} strokeWidth={3} />
                              </span>
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </section>

              <section className="modal__section" aria-labelledby="modal-features-title">
                <div className="modal__section-head">
                  <span className="mini-kicker">What’s inside</span>
                  <h3 id="modal-features-title">What ColorCC changes in System UI.</h3>
                </div>
                <div className="modal__features">
                  {glassFeatures.map((feature) => (
                    <article className="modal-feature" key={feature.id}>
                      <span className="modal__check" aria-hidden="true">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <div>
                        <h4>{feature.kicker}</h4>
                        <p>{feature.body}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="modal__section" aria-labelledby="modal-setup-title">
                <div className="modal__section-head">
                  <span className="mini-kicker">Before you install</span>
                  <h3 id="modal-setup-title">What you need before installing.</h3>
                </div>

                <div className="modal__setup">
                  <ol className="modal__steps">
                    {installSteps.map((step, index) => (
                      <li key={step.title}>
                        <span className="modal__step-num">0{index + 1}</span>
                        <div>
                          <h4>{step.title}</h4>
                          <p>{step.body}</p>
                          {step.code ? <code>{step.code}</code> : null}
                        </div>
                      </li>
                    ))}
                  </ol>

                  <aside className="modal__req">
                    <h4>Requirements</h4>
                    <dl>
                      {requirements.map((item) => (
                        <div key={item.label}>
                          <dt>{item.label}</dt>
                          <dd>{item.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="modal__warn">
                      <ShieldAlert size={18} strokeWidth={2.1} aria-hidden="true" />
                      <p>
                        <strong>Root required.</strong> ColorCC modifies System UI. Keep a way back, such as your root
                        manager’s safe mode, before installing any System UI module.
                      </p>
                    </div>
                    <div className="modal__fineprint">
                      <p>{goodToKnow.fallback}</p>
                      <p>{goodToKnow.uninstall}</p>
                    </div>
                  </aside>
                </div>
              </section>

              <section className="modal__section" aria-labelledby="modal-releases-title">
                <div className="modal__section-head modal__section-head--row">
                  <div>
                    <span className="mini-kicker">Release history</span>
                    <h3 id="modal-releases-title">Every public build.</h3>
                  </div>
                  <span className="modal__section-note">
                    {totalDownloads.toLocaleString('en-US')} downloads across {releases.length} releases
                  </span>
                </div>

                <ul className="modal__releases">
                  {releases.map((release) => (
                    <li key={release.tag} className={release.latest ? 'is-latest' : ''}>
                      <div className="modal__release-version">
                        <span className="modal__release-dot" aria-hidden="true" />
                        <strong>{release.version}</strong>
                        {release.latest ? <span className="status-pill status-pill--latest">Latest</span> : null}
                      </div>
                      <div className="modal__release-body">
                        <h4>{release.headline}</h4>
                        <p>{release.summary}</p>
                        <span className="modal__release-meta">
                          {release.dateLabel} · {release.sizeLabel} · {release.downloads.toLocaleString('en-US')} downloads
                        </span>
                      </div>
                      <a
                        className={`btn btn--sm ${release.latest ? 'btn--primary' : 'btn--glass'}`}
                        href={release.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Download ColorCC ${release.version} APK (${release.sizeLabel}) from GitHub (opens in a new tab)`}
                      >
                        <Download size={15} strokeWidth={2.2} />
                        Download
                      </a>
                    </li>
                  ))}
                </ul>
              </section>

              <div className="modal__fineprint modal__fineprint--wide">
                <p>
                  <strong>Source & sharing.</strong> {goodToKnow.source}
                </p>
                <p>
                  <strong>Disclaimer.</strong> {goodToKnow.disclaimer}
                </p>
              </div>

              <div className="modal__cta">
                <div>
                  <span className="mini-kicker">Try it on your Galaxy</span>
                  <h3>
                    ColorCC {latestRelease.version} is <em>free to download.</em>
                  </h3>
                </div>
                <div className="modal__cta-actions">
                  <a
                    className="btn btn--primary btn--lg"
                    href={latestRelease.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Download size={18} strokeWidth={2.3} />
                    Download APK
                    <span className="btn__meta">{latestRelease.sizeLabel}</span>
                  </a>
                  <a
                    className="btn btn--glass btn--lg"
                    href={profile.repos.colorcc}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={18} />
                    View on GitHub
                    <ArrowUpRight size={17} strokeWidth={2.2} />
                  </a>
                </div>
              </div>

              <p className="modal__copyright">{profile.copyright} · ColorCC is free to download and use.</p>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
