import type { CSSProperties, PointerEvent } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Code2, Gauge, Layers, type LucideIcon } from 'lucide-react'
import { focusAreas } from '../data/portfolio'
import { useLiteMode } from '../hooks/useMediaQuery'
import { Reveal } from './ui/Reveal'
import { SplitLines } from './ui/SplitLines'

const icons: Record<(typeof focusAreas)[number]['id'], LucideIcon> = {
  android: Layers,
  luau: Code2,
  motion: Gauge,
}

/**
 * A short signpost between the hero and the chapters. Every card is a link to
 * the section that covers the lane in depth, with its own hover character.
 */
export function Focus() {
  const reduce = useReducedMotion()
  const lite = useLiteMode()

  const onMove = (event: PointerEvent<HTMLElement>) => {
    if (reduce || lite || event.pointerType !== 'mouse') return
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <section className="focus" aria-labelledby="focus-title">
      <div className="container">
        <div className="focus__head">
          <Reveal>
            <p className="mini-kicker">
              <span className="focus__line" aria-hidden="true" />
              What I do
            </p>
          </Reveal>
          <h2 id="focus-title" className="focus__title">
            <SplitLines
              lines={[
                'Three areas',
                <em key="line-2">of work.</em>,
              ]}
            />
          </h2>
          <Reveal delay={0.12} className="focus__desc-wrap">
            <p className="focus__desc">
              The short version. Each area has its own section further down, so jump to whichever one you care about.
            </p>
          </Reveal>
        </div>

        <div className="focus__grid">
          {focusAreas.map((area, index) => {
            const Icon = icons[area.id]
            return (
              <Reveal key={area.id} delay={0.06 + index * 0.08} y={30}>
                <motion.article
                  className={`focus-card glass-card focus-card--${area.id}`}
                  onPointerMove={onMove}
                  whileHover={reduce || lite ? undefined : { y: -8, rotate: area.tilt }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  style={{ '--card-index': index } as CSSProperties}
                >
                  <a className="focus-card__link" href={area.href}>
                    <span className="focus-card__ring" aria-hidden="true" />
                    <span className="focus-card__top">
                      <span className="focus-card__num">{area.num}</span>
                      <span className="focus-card__icon" aria-hidden="true">
                        <Icon size={20} strokeWidth={1.9} />
                      </span>
                    </span>
                    <span className="mini-kicker focus-card__kicker">{area.kicker}</span>
                    <h3>{area.title}</h3>
                    <p>{area.body}</p>
                    <ul className="focus-card__tags" aria-label={`${area.kicker} tags`}>
                      {area.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    <span className="focus-card__cta">
                      {area.cta}
                      <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <span className="focus-card__glow" aria-hidden="true" />
                  </a>
                </motion.article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
