import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Download, FileText, Info, Send } from 'lucide-react'
import { latestRelease, telegram } from '../data/portfolio'
import { useLiteMode } from '../hooks/useMediaQuery'
import { Reveal } from './ui/Reveal'
import { SectionIntro } from './ui/SectionIntro'
import { Magnetic } from './ui/Magnetic'

const EASE = [0.16, 1, 0.3, 1] as const

export function Modules() {
  const reduce = useReducedMotion()
  const lite = useLiteMode()
  const feedRef = useRef<HTMLDivElement>(null)
  const inView = useInView(feedRef, { amount: 0.3 })
  const [activePost, setActivePost] = useState(0)
  const [paused, setPaused] = useState(false)

  // The feed slowly walks through its posts, like a channel you are scrolling. Pauses on hover.
  // Phones and touch devices keep the first post highlighted without an idle timer.
  useEffect(() => {
    if (reduce || lite || paused || !inView) return
    const timer = window.setInterval(() => setActivePost((value) => (value + 1) % telegram.posts.length), 3200)
    return () => window.clearInterval(timer)
  }, [reduce, lite, paused, inView])

  const onCardMove = (event: PointerEvent<HTMLElement>) => {
    if (reduce || lite || event.pointerType !== 'mouse') return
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
    <section id="modules" className="section modules" aria-labelledby="modules-title">
      <div className="container">
        <SectionIntro
          num="02"
          kicker="Community"
          titleId="modules-title"
          lines={[
            'Where I post',
            <em key="line-2">work in progress.</em>,
          ]}
          description="My Telegram channel for work in progress: test APKs and first looks, posted before they reach GitHub."
        />

        <Reveal y={38}>
          <div className="tg glass-card" onPointerMove={onCardMove} onPointerLeave={onCardLeave}>
            <div className="tg__glow" aria-hidden="true" />
            <div className="tg__spot" aria-hidden="true" />

            <div className="tg__copy">
              <div className="tg__identity">
                <span className="tg__avatar-wrap">
                  <img
                    className="tg__avatar"
                    src={telegram.avatar}
                    alt="Colored Modules Telegram channel avatar"
                    width={84}
                    height={84}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="tg__badge" aria-hidden="true">
                    <Send size={14} fill="currentColor" />
                  </span>
                </span>
                <div>
                  <span className="mini-kicker">Telegram channel</span>
                  <h3>{telegram.name}</h3>
                  <a className="tg__handle" href={telegram.url} target="_blank" rel="noopener noreferrer">
                    {telegram.handle}
                    <ArrowUpRight size={13} strokeWidth={2.2} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <dl className="tg__stats">
                {telegram.stats.map((stat) => (
                  <div key={stat.label}>
                    <dd>{stat.value}</dd>
                    <dt>{stat.label}</dt>
                  </div>
                ))}
              </dl>

              <div className="tg__actions">
                <Magnetic>
                  <a className="btn tg__join" href={telegram.url} target="_blank" rel="noopener noreferrer">
                    <Send size={17} strokeWidth={2.1} />
                    Join {telegram.handle}
                    <ArrowUpRight size={17} strokeWidth={2.2} />
                  </a>
                </Magnetic>
                <a className="btn btn--glass" href={telegram.previewUrl} target="_blank" rel="noopener noreferrer">
                  Preview without Telegram
                  <ArrowUpRight size={16} strokeWidth={2.1} />
                </a>
              </div>

              <p className="tg__scope">
                <Info size={16} strokeWidth={2.1} aria-hidden="true" />
                <span>
                  <strong>Scope:</strong> {telegram.scopeNote}
                </span>
              </p>
            </div>

            <div className="tg__feed-wrap">
              <div
                className="tg-feed"
                ref={feedRef}
                role="group"
                aria-label="Illustrative preview of the kind of posts shared in Colored Modules"
              >
                <div className="tg-feed__head">
                  <span className="tg-feed__url">t.me/coloredmodules</span>
                  <span className="tg-feed__channel">
                    <span className="tg-feed__channel-dot" aria-hidden="true" />
                    Channel
                  </span>
                </div>

                <div className="tg-feed__posts">
                  {telegram.posts.map((post, index) => (
                    <motion.article
                      className={`tg-post ${index === activePost ? 'is-current' : ''}`}
                      data-tone={post.tone}
                      key={post.tag}
                      initial={reduce ? false : { opacity: 0, y: 22 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.65, delay: 0.12 + index * 0.1, ease: EASE }}
                      onPointerEnter={(event) => {
                        if (event.pointerType !== 'mouse') return
                        setPaused(true)
                        setActivePost(index)
                      }}
                      onPointerLeave={() => setPaused(false)}
                    >
                      <div className="tg-post__meta">
                        <span className="tg-post__tag">{post.tag}</span>
                      </div>
                      <p>{post.text}</p>
                      {post.attachment ? (
                        <a
                          className="tg-file"
                          href={latestRelease.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Download ColorCC ${latestRelease.version} APK from GitHub (opens in a new tab)`}
                        >
                          <span className="tg-file__icon" aria-hidden="true">
                            <FileText size={19} strokeWidth={2} />
                          </span>
                          <span className="tg-file__text">
                            <strong>{post.attachment.title}</strong>
                            <small>{post.attachment.meta}</small>
                          </span>
                          <span className="tg-file__dl" aria-hidden="true">
                            <Download size={17} strokeWidth={2.2} />
                          </span>
                        </a>
                      ) : null}
                    </motion.article>
                  ))}
                </div>

                <div className="tg-feed__foot">
                  <span>Illustrative preview of channel topics</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
