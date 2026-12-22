import { sections } from '../data/portfolio'

interface SectionRailProps {
  active: string
}

/** Desktop-only chapter rail, echoing editorial portfolio sites. */
export function SectionRail({ active }: SectionRailProps) {
  return (
    <nav className="rail" aria-label="Chapters">
      <span className="rail__line" aria-hidden="true" />
      {sections.map((section) => {
        const isActive = active === section.id
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={`rail__item ${isActive ? 'is-active' : ''}`}
            aria-current={isActive ? 'location' : undefined}
          >
            <span className="rail__label">{section.label}</span>
            <span className="rail__num">{section.num}</span>
            <span className="rail__tick" aria-hidden="true" />
          </a>
        )
      })}
    </nav>
  )
}
