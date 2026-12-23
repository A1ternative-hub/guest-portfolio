import { useCallback, useEffect, useState } from 'react'
import { Ambient } from './components/Ambient'
import { ScrollProgress } from './components/ScrollProgress'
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

  const openCase = useCallback((shot: GalleryId = 'panel') => {
    setCaseShot(shot)
    setCaseOpen(true)
  }, [])

  const closeCase = useCallback(() => setCaseOpen(false), [])

  // Sections far outside the viewport pause their CSS loops. This keeps the
  // idle GPU cost tied to what is actually on screen instead of the whole page.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const targets = document.querySelectorAll('main > section, main > .marquee')
    if (!targets.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle('is-offscreen', !entry.isIntersecting)
        }
      },
      { rootMargin: '180px 0px' },
    )
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#work">
        Skip to content
      </a>
      <Ambient />
      <ScrollProgress />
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
