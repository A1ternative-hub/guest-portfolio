import { type PointerEvent } from 'react'
import { useReducedMotion } from 'motion/react'
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react'
import { GithubIcon as Github } from './ui/GithubIcon'
import { profile, telegram } from '../data/portfolio'
import { useCopy } from '../lib/useCopy'
import { useLiteMode } from '../hooks/useMediaQuery'
import { Reveal } from './ui/Reveal'
import { Magnetic } from './ui/Magnetic'
import { SplitLines } from './ui/SplitLines'

export function Contact() {
  const reduce = useReducedMotion()
  const lite = useLiteMode()
  const { copied, copy } = useCopy(profile.discord, 2200)
  const calm = Boolean(reduce) || lite

  const onPanelMove = (event: PointerEvent<HTMLElement>) => {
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

  const onPanelLeave = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--nx', '0')
    event.currentTarget.style.setProperty('--ny', '0')
  }

  const onMarkMove = (event: PointerEvent<HTMLDivElement>) => {
    if (calm || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--fmx', ((event.clientX - rect.left) / rect.width).toFixed(3))
  }

  const resetMark = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty('--fmx', '0.5')
  }

  return (
    <>
      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div className="container">
          <Reveal y={36}>
            <div
              className="contact__panel glass-card"
              onPointerMove={calm ? undefined : onPanelMove}
              onPointerLeave={calm ? undefined : onPanelLeave}
            >
              <div className="contact__glow" aria-hidden="true" />
              <div className="contact__spot" aria-hidden="true" />
              <div className="contact__tiles" aria-hidden="true">
                <span className="contact-tile contact-tile--a" />
                <span className="contact-tile contact-tile--b" />
                <span className="contact-tile contact-tile--c" />
              </div>

              <p className="contact__kicker">
                <span className="pulse-dot" aria-hidden="true" />
                <span>Pick whichever channel suits you.</span>
              </p>
              <h2 id="contact-title">
                <SplitLines
                  className="contact__title"
                  delay={0.1}
                  lines={[
                    'Let’s build',
                    <>
                      the next <em>thing.</em>
                    </>,
                  ]}
                />
              </h2>
              <p className="contact__desc">
                Bug reports, module ideas, Luau questions or just a hello. Any channel below reaches me directly.
              </p>

              <div className="contact__actions">
                <Magnetic>
                  <a
                    className="btn btn--primary btn--lg"
                    href={profile.telegramPersonal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Send size={18} strokeWidth={2.2} />
                    DM {profile.telegramPersonal.label}
                    <ArrowUpRight size={18} strokeWidth={2.3} />
                  </a>
                </Magnetic>
                <Magnetic>
                  <a className="btn btn--glass btn--lg" href={telegram.url} target="_blank" rel="noopener noreferrer">
                    Join Colored Modules
                  </a>
                </Magnetic>
              </div>

              <div className="contact__channels">
                <a
                  className="contact-channel"
                  href={profile.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub: addictedcaf (opens in a new tab)"
                >
                  <span className="contact-channel__icon" aria-hidden="true">
                    <Github size={16} />
                  </span>
                  <span className="contact-channel__text">
                    <small>GitHub</small>
                    <strong>{profile.github.label}</strong>
                  </span>
                  <ArrowUpRight size={15} strokeWidth={2.1} className="contact-channel__arrow" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  className={`contact-channel ${copied ? 'is-copied' : ''}`}
                  onClick={copy}
                  aria-label={copied ? 'Discord username copied' : `Copy Discord username ${profile.discord}`}
                >
                  <span className="contact-channel__icon" aria-hidden="true">
                    {copied ? <Check size={16} strokeWidth={2.5} /> : <Copy size={15} strokeWidth={2.1} />}
                  </span>
                  <span className="contact-channel__text">
                    <small>Discord · click to copy</small>
                    <strong>{copied ? 'Copied gtsw1!' : profile.discord}</strong>
                  </span>
                  <span className="contact-channel__tag" aria-hidden="true">
                    {copied ? 'Done' : 'Copy'}
                  </span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer__row">
            <span>{profile.copyright}</span>
            <span className="footer__mid">Built by Guest with React and Motion. Way too much time went into the easing.</span>
            <a className="footer__top" href="#top">
              Back to top <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
        <div
          className="footer__mark"
          aria-hidden="true"
          onPointerMove={calm ? undefined : onMarkMove}
          onPointerLeave={calm ? undefined : resetMark}
        >
          <span>GUEST</span>
        </div>
        <div className="container">
          <p className="footer__legal">
            ColorCC is an independent project, not affiliated with or endorsed by Samsung Electronics or OPPO. Samsung,
            Galaxy and One UI are trademarks of Samsung Electronics; ColorOS is a trademark of OPPO. Release data comes
            from the ColorCC GitHub repository and Releases API.
          </p>
        </div>
      </footer>
    </>
  )
}
