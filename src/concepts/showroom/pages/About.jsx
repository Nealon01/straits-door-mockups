import { Link } from 'react-router-dom'
import { founders, leadership, milestones } from '../../../data.js'

export default function About() {
  return (
    <>
      <section className="sr-section-tight">
        <Link to="/showroom" style={{ fontSize: 13, color: 'var(--ink-3)', textDecoration: 'none', display: 'inline-block', marginBottom: 16 }}>
          ← Back home
        </Link>
        <span className="sr-pill"><span className="dot"></span>Est. 1958</span>
        <h1 style={{ marginTop: 12 }}>Three generations.<br/>One phone number.</h1>
        <p style={{ marginTop: 16, fontSize: 18, color: 'var(--ink-2)', maxWidth: 680, lineHeight: 1.55 }}>
          Ray Bauer Sr. and Don Lascher opened a door store on Brookline Boulevard in 1958. Their sons run it now from Lawrenceville. We’ve modernized everything except what doesn’t need modernizing.
        </p>
      </section>

      <section className="sr-section-tight">
        <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=80&auto=format&fit=crop"
          alt="Brick storefront facade" style={{ width: '100%', borderRadius: 20, aspectRatio: '21/9', objectFit: 'cover' }} />
      </section>

      <section className="sr-section-tight">
        <div className="sr-grid-2">
          <div className="sr-feature" style={{ padding: 28 }}>
            <h3 style={{ fontSize: 14, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Founders</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 12 }}>
              {founders.map((f) => (
                <div key={f.name}>
                  <div style={{ fontSize: 18, fontWeight: 600 }}>{f.name}</div>
                  <div style={{ fontSize: 13.5, color: 'var(--ink-3)' }}>{f.role} · <span className="mono">{f.years}</span></div>
                </div>
              ))}
            </div>
          </div>
          <div className="sr-feature" style={{ padding: 28 }}>
            <h3 style={{ fontSize: 14, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Today</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 12 }}>
              {leadership.map((p) => (
                <div key={p.name}>
                  <div style={{ fontSize: 18, fontWeight: 600 }}>{p.name}</div>
                  <div style={{ fontSize: 13.5, color: 'var(--ink-3)' }}>{p.role}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sr-section">
        <h2 style={{ marginBottom: 24 }}>The timeline.</h2>
        <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 0 }}>
          {milestones.map((m) => (
            <li key={m.year} style={{ display: 'grid', gridTemplateColumns: '90px 1fr', gap: 24, padding: '20px 0', borderTop: '1px solid var(--line)', alignItems: 'flex-start' }}>
              <span className="mono" style={{ fontSize: 14, color: 'var(--accent)', fontWeight: 600, paddingTop: 2 }}>{m.year}</span>
              <p style={{ color: 'var(--ink-2)', fontSize: 15.5, lineHeight: 1.55 }}>{m.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
