import { Link } from 'react-router-dom'
import { hardwareCategories, brands } from '../../../data.js'

export default function Hardware() {
  return (
    <>
      <section className="sr-section-tight">
        <Link to="/showroom" style={{ fontSize: 13, color: 'var(--ink-3)', textDecoration: 'none', display: 'inline-block', marginBottom: 16 }}>
          ← Back home
        </Link>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ maxWidth: 720 }}>
            <span className="sr-pill"><span className="dot"></span>Schlage · Emtek · Ships next-day</span>
            <h1 style={{ marginTop: 12, fontSize: 'clamp(32px, 4vw, 48px)' }}>Hardware.</h1>
            <p style={{ marginTop: 8, color: 'var(--ink-2)' }}>
              The full Schlage and Emtek catalog, available in our showroom and online. Browse by category, brand, or finish.
            </p>
          </div>
          <Link to="/showroom/shop" className="sr-btn accent">Shop the catalog →</Link>
        </div>
      </section>

      <section className="sr-section-tight" style={{ paddingTop: 0 }}>
        <div className="sr-grid-3">
          {hardwareCategories.map((c, i) => (
            <Link key={c.name} to="/showroom/shop" className="sr-feature" style={{ textDecoration: 'none' }}>
              <div className="icon">0{i + 1}</div>
              <h3>{c.name}</h3>
              <p style={{ color: 'var(--ink-2)', fontSize: 13.5 }}>{c.count} options across both brands</p>
              <span style={{ marginTop: 'auto', fontSize: 13, color: 'var(--accent)', fontWeight: 500 }}>Browse →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="sr-section">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }} className="sr-grid-2-toggle">
          <div className="sr-feature" style={{ padding: 32 }}>
            <span className="sr-pill"><span className="dot"></span>Schlage</span>
            <h3 style={{ fontSize: 28, marginTop: 8 }}>The standard.</h3>
            <p style={{ color: 'var(--ink-2)', marginTop: 12 }}>
              US-built since 1920. Their B60 deadbolt is on more Pittsburgh front doors than any other lock. Smart options — Encode, Sense — fit any door without rewiring.
            </p>
            <Link to="/showroom/shop" className="sr-btn outline" style={{ marginTop: 16 }}>Browse Schlage →</Link>
          </div>
          <div className="sr-feature" style={{ padding: 32, background: 'var(--ink)', color: 'white' }}>
            <span className="sr-pill" style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }}>Emtek</span>
            <h3 style={{ fontSize: 28, marginTop: 8, color: 'white' }}>The architectural choice.</h3>
            <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: 12 }}>
              Solid brass forgings. Finer finishes. More design variety. The hardware architects spec when the door is part of the design conversation.
            </p>
            <Link to="/showroom/shop" className="sr-btn" style={{ marginTop: 16, background: 'white', color: 'var(--ink)' }}>Browse Emtek →</Link>
          </div>
        </div>
      </section>

      <section className="sr-section">
        <h2 style={{ marginBottom: 24 }}>Commercial-grade partners.</h2>
        <p style={{ color: 'var(--ink-2)', marginBottom: 24, maxWidth: 600 }}>For commercial fire-rated and high-traffic installations, we work with grade-1 manufacturers.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {brands.commercial.map((b) => (
            <span key={b} className="sr-pill" style={{ padding: '10px 18px', fontSize: 14 }}>{b}</span>
          ))}
        </div>
      </section>
    </>
  )
}
