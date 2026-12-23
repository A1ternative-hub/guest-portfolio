import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import { ArrowUpRight, LockKeyhole } from 'lucide-react'
import { luau, profile } from '../data/portfolio'
import { useLiteMode } from '../hooks/useMediaQuery'
import { Reveal } from './ui/Reveal'
import { SectionIntro } from './ui/SectionIntro'
import { Magnetic } from './ui/Magnetic'

/** Lines that the editor walks through while it is on screen. */
const BEATS = [9, 10, 11, 12]

const codeLines: { content: ReactNode }[] = [
  { content: <span className="tok-comment">-- private/luau · illustrative snippet, not a real script</span> },
  { content: <>&nbsp;</> },
  { content: (<><span className="tok-keyword">local</span> Guest = {'{'}</>) },
  { content: (<>{'  '}craft <span className="tok-punct">=</span> <span className="tok-string">"Luau"</span>,</>) },
  { content: (<>{'  '}since <span className="tok-punct">=</span> <span className="tok-num">{luau.since}</span>,</>) },
  { content: (<>{'  '}public <span className="tok-punct">=</span> <span className="tok-keyword">false</span>,</>) },
  { content: (<> {'}'}</>) },
  { content: <>&nbsp;</> },
  { content: (<><span className="tok-keyword">local</span> <span className="tok-keyword">function</span> <span className="tok-fn">prototype</span>(idea)</>) },
  { content: (<>{'  '}<span className="tok-keyword">local</span> draft <span className="tok-punct">=</span> idea<span className="tok-punct">:</span><span className="tok-fn">sketch</span>()      <span className="tok-comment">-- rough edges first</span></>) },
  { content: (<>{'  '}draft<span className="tok-punct">:</span><span className="tok-fn">tighten</span>(<span className="tok-string">"feel"</span>)            <span className="tok-comment">-- then the 16 ms details</span></>) },
  { content: (<>{'  '}draft<span className="tok-punct">:</span><span className="tok-fn">tighten</span>(<span className="tok-string">"timing"</span>)</>) },
  { content: (<>{'  '}<span className="tok-keyword">return</span> draft</>) },
  { content: (<><span className="tok-keyword">end</span></>) },
  { content: <>&nbsp;</> },
  { content: (<><span className="tok-keyword">return</span> <span className="tok-fn">prototype</span></>) },
]

export function Luau() {
  const reduce = useReducedMotion()
  const lite = useLiteMode()
  const editorRef = useRef<HTMLDivElement>(null)
  const inView = useInView(editorRef, { amount: 0.35 })
  const [beat, setBeat] = useState(10)
  const [hovering, setHovering] = useState(false)

  // The highlight walks down the function like a reader following the code.
  // It pauses while the pointer is inside the editor, so hovering takes over.
  // Touch devices keep the first highlighted line still.
  useEffect(() => {
    if (reduce || lite || hovering || !inView) return
    const timer = window.setInterval(() => {
      setBeat((current) => {
        const position = BEATS.indexOf(current)
        return BEATS[(position + 1) % BEATS.length]
      })
    }, 1700)
    return () => window.clearInterval(timer)
  }, [reduce, lite, hovering, inView])

  const onEditorMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce || lite || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <section id="luau" className="section luau" aria-labelledby="luau-title">
      <div className="container">
        <SectionIntro
          num="03"
          kicker="Luau / Roblox"
          titleId="luau-title"
          lines={[
            'Off the clock,',
            <em key="line-2">I write Luau.</em>,
          ]}
          description="I’ve been writing Luau exploit scripts since 2024. It runs on a different runtime and brings different problems, but I still care about tools that respond instantly."
        />

        <div className="luau__layout">
          <Reveal className="luau__copy" y={32}>
            <span className="luau__status">
              <LockKeyhole size={14} strokeWidth={2.2} aria-hidden="true" />
              {luau.status}
            </span>

            <p className="luau__intro">{luau.intro}</p>

            <div className="luau__actions">
              <Magnetic>
                <a className="btn btn--primary" href={profile.github.url} target="_blank" rel="noopener noreferrer">
                  Find me on GitHub
                  <ArrowUpRight size={17} strokeWidth={2.2} />
                </a>
              </Magnetic>
              <a className="btn btn--glass" href="#contact">
                Ask me about Luau
              </a>
            </div>
          </Reveal>

          <Reveal className="luau__editor-wrap" delay={0.1} y={36}>
            <div
              ref={editorRef}
              className="luau__editor glass-card"
              aria-label="Illustrative Luau code snippet"
              onPointerMove={onEditorMove}
            >
              <div className="luau__bar">
                <div className="luau__dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="luau__file">
                  <span className="luau__file-path">guest / luau / </span>private-preview.luau
                </span>
                <span className="luau__chip">Illustrative</span>
              </div>

              <div
                className="luau__code"
                role="img"
                aria-label="Illustrative pseudo-code showing Guest's Luau craft, since 2024, with no public projects yet."
              >
                <ol onPointerLeave={() => setHovering(false)}>
                  {codeLines.map((line, index) => (
                    <li
                      key={index}
                      className={index === beat ? 'is-active' : undefined}
                      onPointerEnter={() => {
                        setHovering(true)
                        setBeat(index)
                      }}
                    >
                      <span className="luau__ln" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <code>{line.content}</code>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="luau__terminal" aria-hidden="true">
                <span className="luau__prompt">guest@luau</span>
                <span className="luau__terminal-sep">:</span>
                <span className="luau__terminal-path">~/private</span>
                <span className="luau__terminal-cmd">$</span>
                <span className="luau__terminal-status">status --public</span>
                <span className="luau__caret" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
