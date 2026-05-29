import { Link } from 'react-router-dom'
import { brands, hardwareCategories } from '../../../data.js'

export default function Hardware() {
  return (
    <>
      <section className="heritage-section" style={{ paddingBottom: 40 }}>
        <Link to="/heritage" className="heritage-back">← Back home</Link>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 800 }}>
          <span className="kicker">Collection · Hardware</span>
          <hr className="heritage-rule-brass" />
          <h1 className="serif">The first thing you touch.</h1>
          <p style={{ fontSize: 19, lineHeight: 1.65, color: 'var(--ink-2)' }}>
            We’ve been selling Schlage since the year we opened. Emtek joined the lineup later, when we wanted finer finishes and more architectural options. Both are stocked in our showroom. Both will be on your door for the next 30 years.
          </p>
        </div>
      </section>

      <section className="heritage-section" style={{ paddingTop: 0 }}>
        <div className="heritage-grid-2" style={{ alignItems: 'stretch', gap: 48 }}>
          <div style={{ background: 'var(--paper)', padding: 'clamp(32px, 5vw, 64px)', border: '1px solid var(--rule)' }}>
            <span className="kicker">Schlage</span>
            <hr className="heritage-rule-brass" />
            <h2 className="serif" style={{ fontSize: 56, marginTop: 8 }}>The standard.</h2>
            <p style={{ marginTop: 16, fontSize: 16, lineHeight: 1.7, color: 'var(--ink-2)' }}>
              Built in the US since 1920. Their B60 deadbolt is on more Pittsburgh front doors than any other lock we sell. Now with smart options — Encode and Sense — for keyless entry without giving up the hardware quality.
            </p>
            <p style={{ marginTop: 16, color: 'var(--ink-2)' }}>
              Handle sets, knobs, deadbolts, smart locks, hinges, trim.
            </p>
          </div>
          <div style={{ background: 'var(--ink)', color: 'var(--cream)', padding: 'clamp(32px, 5vw, 64px)' }}>
            <span className="kicker" style={{ color: 'var(--brass)' }}>Emtek</span>
            <hr className="heritage-rule-brass" />
            <h2 className="serif" style={{ fontSize: 56, marginTop: 8, color: 'var(--cream)' }}>The detail piece.</h2>
            <p style={{ marginTop: 16, fontSize: 16, lineHeight: 1.7, opacity: 0.85 }}>
              Architectural hardware made in California. Solid brass forgings, finer finishes, more styles per category. When the architect specs something, it’s usually Emtek.
            </p>
            <p style={{ marginTop: 16, opacity: 0.7 }}>
              Modern, traditional, transitional. Bronze, nickel, brass, black, chrome.
            </p>
          </div>
        </div>
      </section>

      <section className="heritage-section">
        <div className="heritage-grid-2" style={{ alignItems: 'center', gap: 48 }}>
          <div>
            <span className="kicker">Categories</span>
            <hr className="heritage-rule-brass" />
            <h2 className="serif">Everything that turns,<br/>locks, and hinges.</h2>
          </div>
          <ul className="heritage-styled-list">
            {hardwareCategories.map((c) => (
              <li key={c.name}>
                <span className="serif">{c.name}</span>
                <span>{c.count} options in stock</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="heritage-section" style={{ background: 'var(--paper)', margin: '0 calc(-1 * clamp(20px, 4vw, 56px))', padding: '80px clamp(20px, 4vw, 56px)' }}>
        <div className="heritage-narrow">
          <span className="kicker">A note on finishes</span>
          <hr className="heritage-rule-brass" />
          <h2 className="serif">Yes, you can mix them.</h2>
          <p style={{ marginTop: 16, fontSize: 17, lineHeight: 1.75, color: 'var(--ink-2)' }}>
            Aged bronze hinges with a satin nickel knob is not a mistake — it’s a choice. We’ll help you pick a combination that ties together with the rest of your room or storefront. There are no rules anymore, but there are still pairings that look better than others.
          </p>
        </div>
      </section>

      <section className="heritage-section">
        <span className="kicker">Hardware partners</span>
        <hr className="heritage-rule-brass" />
        <div className="heritage-brand-strip" style={{ justifyContent: 'flex-start' }}>
          {[...brands.hardware, ...brands.commercial].map((b) => <span key={b}>{b}</span>)}
        </div>
      </section>
    </>
  )
}
