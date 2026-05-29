import { Link } from 'react-router-dom'
import { interiorStyles, brands, company } from '../../../data.js'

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
      <section className="ind-section-tight">
        <Link to="/industrial" style={{ color: 'var(--ink-3)', textDecoration: 'none', fontSize: 12, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>← Back home</Link>
        <div className="ind-stamp" style={{ marginTop: 16, marginBottom: 24 }}>
          <span className="dot"></span>
          <span>Category 01 · Interior</span>
        </div>
        <h1 className="display">Inside doors.</h1>
        <p style={{ marginTop: 24, fontSize: 19, color: 'var(--ink-2)', lineHeight: 1.55, maxWidth: 720 }}>
          Six styles in stock. Custom on order. We’ve been selling some of these — like the 6-panel — since the day we opened. Others — like louver bi-folds — came later when laundry rooms needed venting.
        </p>
      </section>

      <section className="ind-section-tight" style={{ paddingTop: 0 }}>
        <div className="ind-grid-3">
          {interiorStyles.map((s, i) => (
            <article key={s.name} className="ind-card">
              <img src={stylePhotos[s.name]} alt={s.name} />
              <div className="ind-card-body">
                <span className="mono" style={{ color: 'var(--ink-3)' }}>Style 0{i + 1}</span>
                <h3>{s.name}</h3>
                <p style={{ color: 'var(--ink-2)', fontSize: 14, lineHeight: 1.55 }}>{s.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="ind-shout">
        <div style={{ maxWidth: 1100 }}>
          <span className="mono" style={{ color: 'rgba(0,0,0,0.6)' }}>Custom commissions</span>
          <p className="display" style={{ fontSize: 'clamp(28px, 4vw, 56px)', lineHeight: 1.05, marginTop: 12 }}>
            Bring us a sketch. Bring us a photo. Bring us a memory of a door from your grandmother’s house. We’ll build it.
          </p>
          <Link to="/industrial/contact" className="ind-cta lg outline" style={{ marginTop: 32, color: 'var(--bg)', borderColor: 'var(--bg)' }}>
            Start a custom project →
          </Link>
        </div>
      </section>

      <section className="ind-section">
        <div className="ind-stamp brass" style={{ marginBottom: 24 }}>
          <span>Interior brands</span>
        </div>
        <h2 className="display" style={{ marginBottom: 32 }}>Who we<br/>buy from.</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {brands.interior.map((b) => (
            <span key={b} className="ind-stamp" style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: 13, padding: '10px 18px', letterSpacing: '0.05em' }}>{b}</span>
          ))}
        </div>
      </section>

      <section className="ind-section" style={{ background: 'var(--bg-2)', margin: '0 calc(-1 * clamp(20px, 4vw, 40px))', padding: '64px clamp(20px, 4vw, 40px)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <h2 className="display">Ready to pick one?</h2>
        <p style={{ marginTop: 16, fontSize: 17, color: 'var(--ink-2)' }}>Easiest way: come stand in front of a few.</p>
        <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
          <a href={company.phoneHref} className="ind-cta lg">📞 {company.phone}</a>
          <Link to="/industrial/contact" className="ind-cta lg outline">Plan a visit →</Link>
        </div>
      </section>
    </>
  )
}
