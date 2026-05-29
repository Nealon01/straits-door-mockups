import { Link } from 'react-router-dom'
import { exteriorMaterials, brands, company } from '../../../data.js'

const photos = {
  Steel: 'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=900&q=80&auto=format&fit=crop',
  Fiberglass: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=900&q=80&auto=format&fit=crop',
  Wood: 'https://images.unsplash.com/photo-1542621334-a254cf47733d?w=900&q=80&auto=format&fit=crop',
}

const specs = {
  Steel: [
    ['R-value', 'Up to R-7'],
    ['Maintenance', 'Repaint every 8–12 years'],
    ['Security rating', 'High — solid core'],
    ['Best for', 'Garages, side entries, rentals'],
    ['Lifespan', '30+ years'],
  ],
  Fiberglass: [
    ['R-value', 'Up to R-6'],
    ['Maintenance', 'Re-stain every 10–15 years'],
    ['Security rating', 'High — composite skin'],
    ['Best for', 'Primary entries, climate variation'],
    ['Lifespan', '40+ years'],
  ],
  Wood: [
    ['R-value', 'Up to R-3.5'],
    ['Maintenance', 'Re-stain every 3–5 years'],
    ['Security rating', 'High — solid hardwood'],
    ['Best for', 'Statement entries, historic homes'],
    ['Lifespan', '50+ years with care'],
  ],
}

export default function Exterior() {
  return (
    <>
      <section className="ind-section-tight">
        <Link to="/industrial" style={{ color: 'var(--ink-3)', textDecoration: 'none', fontSize: 12, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>← Back home</Link>
        <div className="ind-stamp" style={{ marginTop: 16, marginBottom: 24 }}>
          <span className="dot"></span>
          <span>Category 02 · Exterior</span>
        </div>
        <h1 className="display">Front doors.</h1>
        <p style={{ marginTop: 24, fontSize: 19, color: 'var(--ink-2)', lineHeight: 1.55, maxWidth: 720 }}>
          The door that says hello to your delivery driver, your in-laws, and your future buyer. Three materials. Pittsburgh-tested. Built to outlast the mortgage.
        </p>
      </section>

      {exteriorMaterials.map((m, i) => (
        <section key={m.name} className="ind-section">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'flex-start' }} className="ind-grid-2">
            <img src={photos[m.name]} alt={m.name} style={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover', filter: 'grayscale(20%) contrast(1.1)', order: i % 2 ? 2 : 1 }} />
            <div style={{ order: i % 2 ? 1 : 2 }}>
              <span className="mono" style={{ color: 'var(--ink-3)' }}>Material 0{i + 1}</span>
              <h2 className="display" style={{ marginTop: 8, color: 'var(--yellow)' }}>{m.name}</h2>
              <h3 style={{ marginTop: 16, fontFamily: 'Space Grotesk, sans-serif', fontWeight: 500, fontSize: 22, color: 'var(--ink)', textTransform: 'none', letterSpacing: 0 }}>{m.headline}</h3>
              <p style={{ marginTop: 16, color: 'var(--ink-2)', fontSize: 16, lineHeight: 1.6 }}>{m.desc}</p>
              <table className="ind-spec" style={{ marginTop: 24 }}>
                <tbody>
                  {specs[m.name].map(([k, v]) => (
                    <tr key={k}><td>{k}</td><td>{v}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ))}

      <section className="ind-shout">
        <h2 className="display" style={{ maxWidth: 1000 }}>Free measure.<br/>No commitment.</h2>
        <p style={{ marginTop: 16, fontSize: 18, color: 'rgba(0,0,0,0.7)', maxWidth: 600 }}>
          We come to your house. Measure the opening. Photograph the trim. Show you three doors that fit. Then we leave.
        </p>
        <Link to="/industrial/contact" className="ind-cta lg outline" style={{ marginTop: 24, color: 'var(--bg)', borderColor: 'var(--bg)' }}>Book a measure →</Link>
      </section>

      <section className="ind-section">
        <div className="ind-stamp brass" style={{ marginBottom: 24 }}>
          <span>Exterior brands</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {brands.exterior.map((b) => (
            <span key={b} className="ind-stamp" style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: 13, padding: '10px 18px', letterSpacing: '0.05em' }}>{b}</span>
          ))}
        </div>
      </section>
    </>
  )
}
