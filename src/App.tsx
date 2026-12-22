import { useCallback, useState } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { Ambient } from './components/Ambient'
import { Nav } from './components/Nav'
import { SectionRail } from './components/SectionRail'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Focus } from './components/Focus'
import { Work } from './components/Work'
import { Modules } from './components/Modules'
import { Luau } from './components/Luau'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { CaseStudyModal } from './components/CaseStudyModal'
import { sectionIds, type GalleryId } from './data/portfolio'
import { useScrollSpy } from './hooks/useScrollSpy'

export default function App() {
  const [caseOpen, setCaseOpen] = useState(false)
  const [caseShot, setCaseShot] = useState<GalleryId>('panel')
  const active = useScrollSpy(sectionIds)

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 190, damping: 34, restDelta: 0.001 })

  const openCase = useCallback((shot: GalleryId = 'panel') => {
    setCaseShot(shot)
    setCaseOpen(true)
  }, [])

  const closeCase = useCallback(() => setCaseOpen(false), [])

  return (
    <>
      <a className="skip-link" href="#work">
        Skip to content
      </a>
      <Ambient />
      <motion.div className="page-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <Nav active={active} />
      <SectionRail active={active} />

      <main id="top">
        <Hero onOpenCase={openCase} />
        <Marquee />
        <Focus />
        <Work onOpenCase={openCase} />
        <Modules />
        <Luau />
        <About />
        <Contact />
      </main>

      <CaseStudyModal open={caseOpen} initialShot={caseShot} onClose={closeCase} />
    </>
  )
}
