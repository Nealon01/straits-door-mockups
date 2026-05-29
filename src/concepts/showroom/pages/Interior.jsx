import { Link } from 'react-router-dom'
import { interiorStyles, brands } from '../../../data.js'

const stylePhotos = {
  'Panel': 'https://images.unsplash.com/photo-1600573472556-e636c2acda88?w=700&q=80&auto=format&fit=crop',
  'Glass Panel': 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=700&q=80&auto=format&fit=crop',
  'Bi-Fold': 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=700&q=80&auto=format&fit=crop',
  'Louver': 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=700&q=80&auto=format&fit=crop',
  'Molded & Flush': 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=700&q=80&auto=format&fit=crop',
  'Custom Wood': 'https://images.unsplash.com/photo-1581094488379-6c4d24c39e36?w=700&q=80&auto=format&fit=crop',
}

export default function Interior() {
  return (
    <>
      <section className="sr-section-tight">
        <Link to="/showroom" style={{ fontSize: 13, color: 'var(--ink-3)', textDecoration: 'none', display: 'inline-block', marginBottom: 16 }}>
          ← Back home
        </Link>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ maxWidth: 720 }}>
            <span className="sr-pill"><span className="dot"></span>{interiorStyles.length} styles in stock</span>
            <h1 style={{ marginTop: 12, fontSize: 'clamp(32px, 4vw, 48px)' }}>Interior doors.</h1>
            <p style={{ marginTop: 8, color: 'var(--ink-2)' }}>
              The everyday workhorses and the one-of-ones. Browse the catalog, or skip ahead and build yours.
            </p>
          </div>
          <Link to="/showroom/configurator" className="sr-btn">Build your own →</Link>
        </div>
      </section>

      <section className="sr-section-tight" style={{ paddingTop: 0 }}>
        <div className="sr-grid-3">
          {interiorStyles.map((s, i) => (
            <Link key={s.name} to="/showroom/configurator" className="sr-card">
              <img src={stylePhotos[s.name]} alt={s.name} />
              <div className="sr-card-body">
                <span className="mono" style={{ color: 'var(--ink-3)' }}>{String(i + 1).padStart(2, '0')} · {s.name === 'Custom Wood' ? 'Made to order' : 'In stock'}</span>
                <h3>{s.name}</h3>
                <p style={{ color: 'var(--ink-2)', fontSize: 14, lineHeight: 1.55 }}>{s.desc}</p>
                <span style={{ marginTop: 8, fontSize: 13, color: 'var(--accent)', fontWeight: 500 }}>Configure →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="sr-section" style={{ background: 'var(--bg-2)', margin: '0 calc(-1 * clamp(20px, 3vw, 32px))', padding: '64px clamp(20px, 3vw, 32px)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }} className="sr-grid-2-toggle">
          <div>
            <span className="sr-pill"><span className="dot"></span>Custom work</span>
            <h2 style={{ marginTop: 12 }}>One door, made just for you.</h2>
            <p style={{ marginTop: 16, color: 'var(--ink-2)', fontSize: 16, lineHeight: 1.6 }}>
              Pocket doors, double-wide entries, salvaged-wood reproductions, oversized commercial slabs. If a door exists, we can probably build it. Lead time is usually 4–8 weeks.
            </p>
            <Link to="/showroom/contact" className="sr-btn" style={{ marginTop: 24 }}>Start a custom request →</Link>
          </div>
          <img src="https://images.unsplash.com/photo-1567016526105-22da7c13161a?w=900&q=80&auto=format&fit=crop"
            alt="Custom carved door"
            style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', borderRadius: 16 }} />
        </div>
      </section>

      <section className="sr-section">
        <h2 style={{ marginBottom: 24 }}>Our interior partners.</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {brands.interior.map((b) => (
            <span key={b} className="sr-pill" style={{ padding: '10px 18px', fontSize: 14 }}>{b}</span>
          ))}
        </div>
      </section>
    </>
  )
}
