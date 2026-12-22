import { type ReactNode } from 'react'
import { motion, useReducedMotion, type Variants } from 'motion/react'

interface SplitLinesProps {
  lines: ReactNode[]
  className?: string
  delay?: number
  stagger?: number
}

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * Masked line-by-line headline reveal. Each line slides up from behind its own
 * overflow clip as it scrolls into view; holds still for reduced motion.
 *
 * The in-view observer sits on the outer (unclipped) wrapper — the moving
 * inner spans are clipped by their line masks, so observing them directly
 * would always report zero intersection.
 */
export function SplitLines({ lines, className, delay = 0, stagger = 0.085 }: SplitLinesProps) {
  const reduce = useReducedMotion()

  const container: Variants = {
    hidden: {},
    show: {
      transition: { delayChildren: delay, staggerChildren: stagger },
    },
  }
  const line: Variants = {
    hidden: { y: '114%' },
    show: {
      y: '0%',
      transition: { duration: 0.95, ease: EASE },
    },
  }

  return (
    <motion.span
      className={className}
      style={{ display: 'block' }}
      variants={container}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
    >
      {lines.map((content, index) => (
        <span className="title-line" key={index}>
          <motion.span className="title-line__inner" variants={line}>
            {content}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}
