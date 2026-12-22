import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Reveal } from './Reveal'
import { SplitLines } from './SplitLines'

interface SectionIntroProps {
  num: string
  kicker: string
  title?: ReactNode
  lines?: ReactNode[]
  description?: ReactNode
  align?: 'left' | 'center'
  titleId?: string
}

export function SectionIntro({ num, kicker, title, lines, description, align = 'left', titleId }: SectionIntroProps) {
  const reduce = useReducedMotion()

  return (
    <header className={`section-head section-head--${align}`}>
      <Reveal>
        <div className="section-head__meta">
          <span className="section-head__num">{num}</span>
          <motion.span
            className="section-head__rule"
            aria-hidden="true"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          />
          <span className="section-head__kicker">{kicker}</span>
        </div>
      </Reveal>
      <div className="section-head__row">
        <h2 className="section-head__title" id={titleId}>
          {lines ? <SplitLines lines={lines} delay={0.05} /> : <Reveal delay={0.05}>{title}</Reveal>}
        </h2>
        {description ? (
          <Reveal delay={0.14} className="section-head__desc-wrap">
            <p className="section-head__desc">{description}</p>
          </Reveal>
        ) : null}
      </div>
    </header>
  )
}
