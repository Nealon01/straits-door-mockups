import { Link } from 'react-router-dom'
import { brands } from '../../../data.js'

export default function Commercial() {
  return (
    <>
      <section className="heritage-section" style={{ paddingBottom: 40 }}>
        <Link to="/heritage" className="heritage-back">← Back home</Link>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 800 }}>
          <span className="kicker">For Contractors & Developers</span>
          <hr className="heritage-rule-brass" />
          <h1 className="serif">Commercial work,<br/>since {1958}.</h1>
          <p style={{ fontSize: 19, lineHeight: 1.65, color: 'var(--ink-2)' }}>
            Two-thirds of what we ship goes to job sites — offices, schools, restaurants, retail, multi-family. We spec doors, frames, and hardware to your drawings, and we pick up the phone when something needs to change.
          </p>
        </div>
      </section>

      <section className="heritage-section" style={{ paddingTop: 0 }}>
        <div className="heritage-grid-4">
          {[
            { n: '01', title: 'Hollow metal doors', desc: 'Standard and custom sizes, fire-rated through 3-hour.' },
            { n: '02', title: 'Steel frames', desc: 'Knock-down and welded. ADA-compliant configurations.' },
            { n: '03', title: 'Fire doors', desc: 'Wood and metal, labeled and inspected. Full documentation.' },
            { n: '04', title: 'Commercial hardware', desc: 'PDQ, Tell, Reese — graded for the traffic you expect.' },
          ].map((item) => (
            <div key={item.n} style={{ borderTop: '1px solid var(--ink)', paddingTop: 20 }}>
              <span className="kicker" style={{ color: 'var(--brass)' }}>{item.n}</span>
              <h3 className="serif" style={{ marginTop: 8 }}>{item.title}</h3>
              <p style={{ marginTop: 8, fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.6 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="heritage-section" style={{ background: 'var(--ink)', color: 'var(--cream)', margin: '0 calc(-1 * clamp(20px, 4vw, 56px))', padding: '100px clamp(20px, 4vw, 56px)' }}>
        <div className="heritage-grid-2" style={{ gap: 64, alignItems: 'center' }}>
          <div>
            <span className="kicker" style={{ color: 'var(--brass)' }}>Project workflow</span>
            <hr className="heritage-rule-brass" style={{ background: 'var(--brass)' }} />
            <h2 className="serif" style={{ color: 'var(--cream)' }}>How we work with your team.</h2>
          </div>
          <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 24 }}>
            {[
              ['01', 'Send us your plans', 'Architectural drawings, door schedules, or a sketch on a napkin. All workable.'],
              ['02', 'We spec the package', 'Doors, frames, hardware sets. Lead times. Pricing. In one document.'],
              ['03', 'Confirm and order', 'You approve. We order. We track every line back to your project.'],
              ['04', 'Delivered to site', 'Coordinated with your superintendent. Labeled by opening.'],
              ['05', 'Field support', 'Adjustments, replacements, missing pieces. One phone call.'],
            ].map(([n, title, desc]) => (
              <li key={n} style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
                <span className="serif" style={{ fontSize: 36, color: 'var(--brass)', minWidth: 60 }}>{n}</span>
                <div>
                  <h3 className="serif" style={{ color: 'var(--cream)', fontSize: 24 }}>{title}</h3>
                  <p style={{ marginTop: 4, opacity: 0.7, fontSize: 15, lineHeight: 1.6 }}>{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="heritage-section">
        <span className="kicker">Commercial partners</span>
        <hr className="heritage-rule-brass" />
        <div className="heritage-brand-strip" style={{ justifyContent: 'flex-start' }}>
          {brands.commercial.map((b) => <span key={b}>{b}</span>)}
        </div>
      </section>

      <section className="heritage-section" style={{ paddingTop: 0 }}>
        <div className="heritage-medium" style={{ margin: '0 auto', textAlign: 'center' }}>
          <h2 className="serif">Got a project to spec?</h2>
          <p style={{ marginTop: 16, fontSize: 17, color: 'var(--ink-2)', maxWidth: 600, margin: '16px auto 32px' }}>
            Send us the drawings or call us with the address. We’ll be back to you the same day.
          </p>
          <Link to="/heritage/contact" className="heritage-btn">Start a project →</Link>
        </div>
      </section>
    </>
  )
}
