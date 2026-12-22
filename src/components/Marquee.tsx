import { marqueeItems } from '../data/portfolio'

/** Kinetic strip between the hero and the three focus lanes. */
export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((group) => (
          <div className="marquee__group" key={group}>
            {marqueeItems.map((item, index) => (
              <span className={`marquee__item ${index % 2 === 1 ? 'marquee__item--serif' : ''}`} key={`${group}-${item}`}>
                {item}
                <span className="marquee__star">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
