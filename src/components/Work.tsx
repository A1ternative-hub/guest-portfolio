import type { PointerEvent } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Download } from 'lucide-react'
import { GithubIcon as Github } from './ui/GithubIcon'
import { gallery, latestRelease, profile, releases, type GalleryId } from '../data/portfolio'
import { useLiteMode } from '../hooks/useMediaQuery'
import { Reveal } from './ui/Reveal'
import { SectionIntro } from './ui/SectionIntro'
import { Magnetic } from './ui/Magnetic'

interface WorkProps {
  onOpenCase: (shot?: GalleryId) => void
}

const EASE = [0.16, 1, 0.3, 1] as const
const rotations = [-6, 0, 6]

export function Work({ onOpenCase }: WorkProps) {
  const reduce = useReducedMotion()
  const lite = useLiteMode()
  const calm = reduce || lite

  const onCardMove = (event: PointerEvent<HTMLElement>) => {
    if (calm || event.pointerType !== 'mouse') return
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2))
    const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2))
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
    el.style.setProperty('--nx', nx.toFixed(3))
    el.style.setProperty('--ny', ny.toFixed(3))
  }

  const onCardLeave = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--nx', '0')
    event.currentTarget.style.setProperty('--ny', '0')
  }

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="container">
        <SectionIntro
          num="01"
          kicker="Selected work"
          titleId="work-title"
          lines={[
            'Selected work.',
            <em key="line-2">One public project so far.</em>,
          ]}
          description="One public project so far. Open the case study for the build story, the screens, setup notes and every APK since day one."
        />

        <Reveal y={40}>
          <article className="case-card glass-card" onPointerMove={onCardMove} onPointerLeave={onCardLeave}>
            <div className="case-card__aurora" aria-hidden="true" />
            <div className="case-card__spot" aria-hidden="true" />

            <div className="case-card__copy">
              <div className="case-card__top">
                <div className="case-card__app">
                  <img src="./assets/colorcc/logo.webp" alt="ColorCC app icon" width={56} height={56} loading="lazy" decoding="async" />
                  <div>
                    <span className="case-card__app-name">LSPosed module by Guest</span>
                    <span className="status-pill">
                      <span className="status-pill__dot" aria-hidden="true" />
                      Released
                    </span>
                  </div>
                </div>
                <span className="case-card__index">CASE / 001</span>
              </div>

              <h3 className="case-card__title">
                ColorCC
                <span>Control centre</span>
              </h3>

              <p className="case-card__lede">
                Samsung’s quick panel, rebuilt around the glass look of ColorOS 16, with live blur, real spring motion
                and a layout you arrange tile by tile.
              </p>

              <ul className="case-card__points">
                <li>
                  <span className="point-dot" aria-hidden="true" />
                  <p>
                    <strong>Glass that changes with the screen.</strong> Four finishes and live blur behind the shade.
                  </p>
                </li>
                <li>
                  <span className="point-dot point-dot--soft" aria-hidden="true" />
                  <p>
                    <strong>Arrange the panel your way.</strong> Drag, resize, hide and recolor anything.
                  </p>
                </li>
                <li>
                  <span className="point-dot point-dot--bright" aria-hidden="true" />
                  <p>
                    <strong>Springs on every item.</strong> Weighted motion and a liquid page swipe.
                  </p>
                </li>
              </ul>

              <div className="case-card__actions">
                <Magnetic>
                  <button type="button" className="btn btn--primary" onClick={() => onOpenCase('panel')}>
                    Read the case study
                    <ArrowUpRight size={18} strokeWidth={2.3} />
                  </button>
                </Magnetic>
                <Magnetic>
                  <a
                    className="btn btn--glass"
                    href={latestRelease.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Download ColorCC ${latestRelease.version} APK (${latestRelease.sizeLabel}) from GitHub (opens in a new tab)`}
                  >
                    <Download size={17} strokeWidth={2.2} />
                    Get {latestRelease.version}
                  </a>
                </Magnetic>
                <a
                  className="icon-btn"
                  href={profile.repos.colorcc}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ColorCC on GitHub (opens in a new tab)"
                >
                  <Github size={19} />
                </a>
              </div>

              <dl className="case-card__metrics">
                <div>
                  <dd>{latestRelease.version}</dd>
                  <dt>Latest release</dt>
                </div>
                <div>
                  <dd>{releases.length}</dd>
                  <dt>Public releases</dt>
                </div>
                <div>
                  <dd>{latestRelease.sizeLabel}</dd>
                  <dt>Latest APK</dt>
                </div>
                <div>
                  <dd>5</dd>
                  <dt>Languages</dt>
                </div>
              </dl>
            </div>

            <div className="case-card__stage">
              <div className="case-screens">
                {gallery.map((item, itemIndex) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    className={`case-phone case-phone--${itemIndex}`}
                    onClick={() => onOpenCase(item.id)}
                    aria-label={`Open the ColorCC case study at ${item.label}`}
                    initial={reduce ? false : { opacity: 0, y: 56, rotate: lite ? 0 : rotations[itemIndex] }}
                    whileInView={{ opacity: 1, y: 0, rotate: lite ? 0 : rotations[itemIndex] }}
                    viewport={{ once: true, amount: 0.25 }}
                    whileHover={
                      reduce
                        ? undefined
                        : {
                            y: -14,
                            rotate: 0,
                            scale: 1.025,
                            transition: { type: 'spring', stiffness: 220, damping: 20 },
                          }
                    }
                    transition={{ duration: 0.9, ease: EASE, delay: 0.12 + itemIndex * 0.12 }}
                  >
                    <span className="case-phone__frame">
                      <img src={item.src} alt={item.alt} width={738} height={1600} draggable={false} loading="lazy" decoding="async" />
                      <span className="case-phone__glare" aria-hidden="true" />
                    </span>
                    <span className="case-phone__caption">
                      <b>{item.label}</b>
                      <span>{item.kicker}</span>
                    </span>
                  </motion.button>
                ))}
              </div>
              <p className="case-card__hint">
                <span className="case-card__hint-dot" aria-hidden="true" />
                Tap any screen to open its story
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
