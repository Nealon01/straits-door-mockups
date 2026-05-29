import { Link } from 'react-router-dom'
import { founders, leadership, milestones, company } from '../../../data.js'

export default function About() {
  return (
    <>
      <section className="ind-section-tight">
        <Link to="/industrial" style={{ color: 'var(--ink-3)', textDecoration: 'none', fontSize: 12, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>← Back home</Link>
        <div className="ind-stamp" style={{ marginTop: 16, marginBottom: 24 }}>
          <span className="dot"></span>
          <span>About</span>
        </div>
        <h1 className="display">A storefront,<br/>a fire,<br/>and 65 years.</h1>
        <p style={{ marginTop: 32, fontSize: 19, color: 'var(--ink-2)', lineHeight: 1.55, maxWidth: 720 }}>
          Two guys opened a door store in 1958. One burned down. They rebuilt it. Their sons run it now. That’s most of what you need to know.
        </p>
      </section>

      <section className="ind-section-tight">
        <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=80&auto=format&fit=crop"
          alt="Brick storefront facade"
          style={{ width: '100%', aspectRatio: '21/9', objectFit: 'cover', filter: 'grayscale(40%) contrast(1.1)' }} />
      </section>

      <section className="ind-section">
        <div className="ind-grid-2">
          <div className="ind-block" style={{ padding: 32 }}>
            <span className="ind-stamp brass" style={{ marginBottom: 12 }}>Founders</span>
            {founders.map((f) => (
              <div key={f.name} style={{ paddingTop: 16, borderTop: '1px solid var(--line)', marginTop: 16 }}>
                <h3 style={{ fontSize: 22 }}>{f.name}</h3>
                <p style={{ color: 'var(--ink-2)', marginTop: 4 }}>{f.role}</p>
                <span className="mono" style={{ color: 'var(--brass-2)' }}>{f.years}</span>
              </div>
            ))}
          </div>
          <div className="ind-block" style={{ padding: 32 }}>
            <span className="ind-stamp yellow" style={{ marginBottom: 12 }}>Today</span>
            {leadership.map((p) => (
              <div key={p.name} style={{ paddingTop: 16, borderTop: '1px solid var(--line)', marginTop: 16 }}>
                <h3 style={{ fontSize: 22 }}>{p.name}</h3>
                <p style={{ color: 'var(--ink-2)', marginTop: 4 }}>{p.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ind-section">
        <div className="ind-stamp" style={{ marginBottom: 24 }}>
          <span className="dot"></span>
          <span>Timeline</span>
        </div>
        <h2 className="display" style={{ marginBottom: 48 }}>65 years.<br/>Eight moments.</h2>
        <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {milestones.map((m) => (
            <li key={m.year} style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: 32, padding: '32px 0', borderTop: '1px solid var(--line)' }}>
              <span className="display" style={{ fontSize: 48, color: 'var(--yellow)', lineHeight: 1 }}>{m.year}</span>
              <p style={{ color: 'var(--ink-2)', fontSize: 18, lineHeight: 1.6, alignSelf: 'center' }}>{m.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="ind-shout">
        <span className="mono" style={{ color: 'rgba(0,0,0,0.6)' }}>Ray Bauer Jr.</span>
        <p className="display" style={{ fontSize: 'clamp(28px, 4vw, 56px)', lineHeight: 1.05, marginTop: 12, maxWidth: 1100 }}>
          “The fire was the worst day. Walking back into a new building eight months later was the best.”
        </p>
      </section>

      <section className="ind-section">
        <h2 className="display">Come say hi.</h2>
        <p style={{ marginTop: 16, fontSize: 17, color: 'var(--ink-2)', maxWidth: 600 }}>
          We’ve been at the Harrison Street address since 1985.
        </p>
        <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
          <a href={company.phoneHref} className="ind-cta lg">📞 {company.phone}</a>
          <Link to="/industrial/contact" className="ind-cta lg outline">Get directions →</Link>
        </div>
      </section>
    </>
  )
}
