import { Link } from 'react-router-dom'
import { founders, leadership, milestones } from '../../../data.js'

export default function About() {
  return (
    <>
      <section className="heritage-section" style={{ paddingBottom: 40 }}>
        <Link to="/heritage" className="heritage-back">← Back home</Link>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 880 }}>
          <span className="kicker">Our Story</span>
          <hr className="heritage-rule-brass" />
          <h1 className="serif">A small storefront,<br/>a big fire, and 65 years.</h1>
          <p style={{ fontSize: 19, lineHeight: 1.65, color: 'var(--ink-2)' }}>
            In 1958, Ray Bauer Sr. and Don Lascher opened a door store on Brookline Boulevard. They knew the doors. They knew the carpenters. They figured the rest out as they went. Sixty-five years later, their sons still answer the same phone number.
          </p>
        </div>
      </section>

      <section className="heritage-section" style={{ paddingTop: 0 }}>
        <img
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1400&q=80&auto=format&fit=crop"
          alt="Brick storefront facade"
          style={{ width: '100%', aspectRatio: '21/9', objectFit: 'cover' }}
        />
      </section>

      <section className="heritage-section">
        <div className="heritage-grid-2" style={{ gap: 64 }}>
          <div>
            <span className="kicker">Founders</span>
            <hr className="heritage-rule-brass" />
            <h2 className="serif">The two who started it.</h2>
            <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 24 }}>
              {founders.map((f) => (
                <div key={f.name} style={{ borderLeft: '2px solid var(--brass)', paddingLeft: 20 }}>
                  <h3 className="serif" style={{ fontSize: 28 }}>{f.name}</h3>
                  <p style={{ marginTop: 4, color: 'var(--ink-2)' }}>{f.role}</p>
                  <p style={{ fontSize: 13, color: 'var(--brass-dark)', letterSpacing: '0.1em', marginTop: 4 }}>{f.years}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <span className="kicker">Today</span>
            <hr className="heritage-rule-brass" />
            <h2 className="serif">The three who carry it.</h2>
            <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 24 }}>
              {leadership.map((p) => (
                <div key={p.name} style={{ borderLeft: '2px solid var(--ink)', paddingLeft: 20 }}>
                  <h3 className="serif" style={{ fontSize: 28 }}>{p.name}</h3>
                  <p style={{ marginTop: 4, color: 'var(--ink-2)' }}>{p.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="heritage-section" style={{ background: 'var(--paper)', margin: '0 calc(-1 * clamp(20px, 4vw, 56px))', padding: '100px clamp(20px, 4vw, 56px)' }}>
        <span className="kicker">Timeline</span>
        <hr className="heritage-rule-brass" />
        <h2 className="serif" style={{ marginBottom: 48 }}>Sixty-five years, in eight moments.</h2>
        <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 0 }}>
          {milestones.map((m) => (
            <li key={m.year} style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: 32, padding: '24px 0', borderTop: '1px solid var(--rule)' }}>
              <span className="serif" style={{ fontSize: 36, color: 'var(--brass-dark)' }}>{m.year}</span>
              <p style={{ fontSize: 18, lineHeight: 1.6, color: 'var(--ink-2)', alignSelf: 'center' }}>{m.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="heritage-section">
        <div className="heritage-narrow" style={{ margin: '0 auto', textAlign: 'center' }}>
          <p className="heritage-pull" style={{ borderLeft: 'none', padding: 0 }}>
            “The fire was the worst day. Walking back into a new building eight months later was the best.”
          </p>
          <p className="kicker" style={{ marginTop: 24 }}>— Ray Bauer Jr.</p>
        </div>
      </section>
    </>
  )
}
