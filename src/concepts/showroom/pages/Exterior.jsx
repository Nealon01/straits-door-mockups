import { Link } from 'react-router-dom'
import { exteriorMaterials, brands } from '../../../data.js'

const photos = {
  Steel: 'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=900&q=80&auto=format&fit=crop',
  Fiberglass: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=900&q=80&auto=format&fit=crop',
  Wood: 'https://images.unsplash.com/photo-1542621334-a254cf47733d?w=900&q=80&auto=format&fit=crop',
}

const priceFromMap = { Steel: 'from $480', Fiberglass: 'from $720', Wood: 'from $1,200' }

export default function Exterior() {
  return (
    <>
      <section className="sr-section-tight">
        <Link to="/showroom" style={{ fontSize: 13, color: 'var(--ink-3)', textDecoration: 'none', display: 'inline-block', marginBottom: 16 }}>
          ← Back home
        </Link>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ maxWidth: 720 }}>
            <span className="sr-pill"><span className="dot"></span>Built for Pittsburgh winters</span>
            <h1 style={{ marginTop: 12, fontSize: 'clamp(32px, 4vw, 48px)' }}>Exterior doors.</h1>
            <p style={{ marginTop: 8, color: 'var(--ink-2)' }}>
              Three materials. Endless configurations. All with Schlage or Emtek hardware, weatherstripping, and pre-hung options.
            </p>
          </div>
          <Link to="/showroom/configurator" className="sr-btn accent">Build your front door →</Link>
        </div>
      </section>

      <section className="sr-section-tight" style={{ paddingTop: 0 }}>
        <div className="sr-grid-3">
          {exteriorMaterials.map((m, i) => (
            <article key={m.name} className="sr-card" style={{ display: 'flex', flexDirection: 'column' }}>
              <img src={photos[m.name]} alt={m.name} />
              <div className="sr-card-body" style={{ gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="mono" style={{ color: 'var(--ink-3)' }}>0{i + 1} · {m.name}</span>
                  <span className="sr-pill" style={{ fontSize: 11, padding: '4px 10px' }}>{priceFromMap[m.name]}</span>
                </div>
                <h3>{m.headline}</h3>
                <p style={{ color: 'var(--ink-2)', fontSize: 14, lineHeight: 1.55 }}>{m.desc}</p>
                <Link to="/showroom/configurator" className="sr-btn outline" style={{ marginTop: 8, justifyContent: 'center' }}>
                  Configure in {m.name} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sr-section">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }} className="sr-grid-4">
          {[
            { t: 'Sidelights', d: 'Glass panels that flank the door. Custom-sized.' },
            { t: 'Transoms', d: 'Glass above the door, fixed or operable.' },
            { t: 'Security glass', d: 'Tempered, laminated, impact-rated.' },
            { t: 'Storm doors', d: 'Add a second layer for energy and protection.' },
          ].map((item) => (
            <div key={item.t} className="sr-feature">
              <h3>{item.t}</h3>
              <p style={{ color: 'var(--ink-2)', fontSize: 13.5, lineHeight: 1.55 }}>{item.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sr-section" style={{ background: 'var(--ink)', color: 'white', margin: '0 calc(-1 * clamp(20px, 3vw, 32px))', padding: '64px clamp(20px, 3vw, 32px)', borderRadius: 24 }}>
        <h2 style={{ color: 'white', maxWidth: 720 }}>Not sure what your house wants? We measure free.</h2>
        <p style={{ marginTop: 16, color: 'rgba(255,255,255,0.7)', fontSize: 17, lineHeight: 1.6, maxWidth: 600 }}>
          We’ll come to your home, measure the opening, photograph the existing trim, and walk you through three options that fit. No commitment.
        </p>
        <Link to="/showroom/contact" className="sr-btn accent" style={{ marginTop: 24 }}>Book a free measure →</Link>
      </section>

      <section className="sr-section">
        <h2 style={{ marginBottom: 24 }}>Exterior partners.</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {brands.exterior.map((b) => (
            <span key={b} className="sr-pill" style={{ padding: '10px 18px', fontSize: 14 }}>{b}</span>
          ))}
        </div>
      </section>
    </>
  )
}
