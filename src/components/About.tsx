import { profile } from '../data/portfolio'
import { DiscordCard } from './DiscordCard'
import { Reveal } from './ui/Reveal'
import { SectionIntro } from './ui/SectionIntro'

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <SectionIntro
          num="04"
          kicker="About"
          titleId="about-title"
          lines={[
            'The person',
            <em key="line-2">behind the work.</em>,
          ]}
          description="One person, end to end — design, code, release notes and the odd 2 a.m. bug hunt."
        />

        <div className="about__grid">
          <Reveal className="about__card-wrap" y={36}>
            <DiscordCard />
            <p className="about__card-hint">Pulled live from Discord. Find me as gtsw1 almost anywhere.</p>
          </Reveal>

          <div className="about__content">
            <Reveal>
              <p className="about__lede">
                I’m <strong>Guest</strong> — I make software that answers the instant you touch it. Most days that
                means rebuilding a piece of Android until it moves right; some days it means writing <em>Luau</em> or
                tuning the same spring for the hundredth time. I like the point where an interface stops feeling like
                software.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <blockquote className="about__quote">
                Make it feel alive, then make it feel instant.
                <cite>— the rule I keep breaking and fixing</cite>
              </blockquote>
            </Reveal>

            <Reveal delay={0.12}>
              <dl className="about__facts">
                <div>
                  <dt>2024</dt>
                  <dd>
                    <strong>Started writing Luau</strong>
                    <span>Exploit scripting, still a private craft</span>
                  </dd>
                </div>
                <div>
                  <dt>2026</dt>
                  <dd>
                    <strong>ColorCC goes public</strong>
                    <span>First release 14 Nov · v1.4 with One UI 9.5 by 4 Dec</span>
                  </dd>
                </div>
                <div>
                  <dt>Now</dt>
                  <dd>
                    <strong>Next module: in progress</strong>
                    <span>ColorCC keeps shipping in parallel</span>
                  </dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="about__sign">
                <span className="about__sign-dot" aria-hidden="true" />
                {profile.name} · {profile.role}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
