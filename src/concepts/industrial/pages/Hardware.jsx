import { Link } from 'react-router-dom'
import { hardwareCategories, brands, company } from '../../../data.js'

export default function Hardware() {
  return (
    <>
      <section className="ind-section-tight">
        <Link to="/industrial" style={{ color: 'var(--ink-3)', textDecoration: 'none', fontSize: 12, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>← Back home</Link>
        <div className="ind-stamp" style={{ marginTop: 16, marginBottom: 24 }}>
          <span className="dot"></span>
          <span>Category 03 · Hardware</span>
        </div>
        <h1 className="display">Knobs, locks,<br/>and the rest.</h1>
        <p style={{ marginTop: 24, fontSize: 19, color: 'var(--ink-2)', lineHeight: 1.55, maxWidth: 720 }}>
          180+ pieces hung on the wall. Schlage and Emtek. Two brands we’ve trusted long enough that one of them showed up before we did.
        </p>
      </section>

      <section className="ind-section-tight" style={{ paddingTop: 0 }}>
        <div className="ind-grid-3">
          {hardwareCategories.map((c, i) => (
            <div key={c.name} className="ind-block">
              <span className="num">0{i + 1}</span>
              <h3>{c.name}</h3>
              <p style={{ color: 'var(--ink-2)', fontSize: 14 }}>{c.count} in stock</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ind-section">
        <div className="ind-grid-2">
          <div className="ind-block" style={{ padding: 40, gap: 20 }}>
            <span className="ind-stamp yellow">Schlage</span>
            <h3 className="display" style={{ fontSize: 48 }}>The standard.</h3>
            <p style={{ color: 'var(--ink-2)', fontSize: 16, lineHeight: 1.6 }}>
              US-made since 1920. We started carrying their B60 deadbolt in 1958. We still do. New: their smart locks — Encode and Sense — fit any door without tearing it apart.
            </p>
            <table className="ind-spec" style={{ marginTop: 8 }}>
              <tbody>
                <tr><td>Made in</td><td>USA</td></tr>
                <tr><td>We’ve carried it since</td><td>1958</td></tr>
                <tr><td>Categories</td><td>Locksets, deadbolts, smart locks, trim</td></tr>
                <tr><td>Best seller</td><td>B60N deadbolt</td></tr>
              </tbody>
            </table>
          </div>

          <div className="ind-block" style={{ padding: 40, gap: 20 }}>
            <span className="ind-stamp brass">Emtek</span>
            <h3 className="display" style={{ fontSize: 48, color: 'var(--brass-2)' }}>The detail piece.</h3>
            <p style={{ color: 'var(--ink-2)', fontSize: 16, lineHeight: 1.6 }}>
              Architectural hardware from California. Solid brass. Finer finishes. The hardware your architect specs when the door is part of the design.
            </p>
            <table className="ind-spec" style={{ marginTop: 8 }}>
              <tbody>
                <tr><td>Made in</td><td>City of Industry, CA</td></tr>
                <tr><td>We’ve carried it since</td><td>1992</td></tr>
                <tr><td>Categories</td><td>Knobs, handle sets, pulls, hinges</td></tr>
                <tr><td>Best seller</td><td>Tuscany handle set</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="ind-shout">
        <span className="mono" style={{ color: 'rgba(0,0,0,0.6)' }}>FYI</span>
        <p className="display" style={{ fontSize: 'clamp(28px, 4vw, 56px)', lineHeight: 1.05, marginTop: 12, maxWidth: 1000 }}>
          Mixing finishes is fine. Bronze hinges with a nickel knob? That’s a look, not a mistake.
        </p>
      </section>

      <section className="ind-section">
        <h2 className="display" style={{ marginBottom: 32 }}>Commercial-grade<br/>partners.</h2>
        <p style={{ color: 'var(--ink-2)', fontSize: 16, maxWidth: 600, marginBottom: 24 }}>
          For fire-rated and high-traffic installs, we go grade-1.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {brands.commercial.map((b) => (
            <span key={b} className="ind-stamp" style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: 13, padding: '10px 18px', letterSpacing: '0.05em' }}>{b}</span>
          ))}
        </div>
      </section>

      <section className="ind-section" style={{ background: 'var(--bg-2)', margin: '0 calc(-1 * clamp(20px, 4vw, 40px))', padding: '64px clamp(20px, 4vw, 40px)' }}>
        <h2 className="display">Come pick it up.</h2>
        <p style={{ marginTop: 16, fontSize: 17, color: 'var(--ink-2)', maxWidth: 600 }}>
          The hardware wall lives in our showroom. Tell us what you’re hanging, we’ll point you at the right thing.
        </p>
        <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
          <a href={company.phoneHref} className="ind-cta lg">📞 {company.phone}</a>
          <Link to="/industrial/contact" className="ind-cta lg outline">Get directions →</Link>
        </div>
      </section>
    </>
  )
}
