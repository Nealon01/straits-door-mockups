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
      <section className="heritage-section" style={{ paddingBottom: 40 }}>
        <Link to="/heritage" className="heritage-back">← Back home</Link>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 800 }}>
          <span className="kicker">Collection · Interior</span>
          <hr className="heritage-rule-brass" />
          <h1 className="serif">Interior doors,<br/>for every room.</h1>
          <p style={{ fontSize: 19, lineHeight: 1.65, color: 'var(--ink-2)' }}>
            Panel, glass, bi-fold, louver, molded, and fully custom. We stock the everyday workhorses and source the one-off statement pieces. If we don’t have what you need on the floor, we know who makes it.
          </p>
        </div>
      </section>

      <section className="heritage-section" style={{ paddingTop: 0 }}>
        <div className="heritage-grid-3">
          {interiorStyles.map((s, i) => (
            <article key={s.name} className="heritage-card" style={{ animationDelay: `${i * 60}ms` }}>
              <img className="heritage-card-img" src={stylePhotos[s.name]} alt={s.name} />
              <span className="kicker">Style {String(i + 1).padStart(2, '0')}</span>
              <h3 className="serif">{s.name}</h3>
              <p style={{ color: 'var(--ink-2)', fontSize: 15, lineHeight: 1.6 }}>{s.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="heritage-section" style={{ background: 'var(--paper)', margin: '0 calc(-1 * clamp(20px, 4vw, 56px))', padding: '100px clamp(20px, 4vw, 56px)' }}>
        <div className="heritage-grid-2" style={{ gap: 64, alignItems: 'center' }}>
          <div>
            <span className="kicker">Custom Work</span>
            <hr className="heritage-rule-brass" />
            <h2 className="serif">When the door has to be one of one.</h2>
            <p style={{ marginTop: 16, fontSize: 17, lineHeight: 1.7, color: 'var(--ink-2)' }}>
              Reclaimed barn wood. Hand-carved panels. A reproduction of the door your grandparents had in their Polish Hill rowhouse. We’ve done it. Bring a photo or a memory, and we’ll figure it out.
            </p>
            <p style={{ marginTop: 16, fontSize: 17, lineHeight: 1.7, color: 'var(--ink-2)' }}>
              Most custom work takes 4–8 weeks. We’ll give you a real timeline before you commit.
            </p>
            <Link to="/heritage/contact" className="heritage-btn" style={{ marginTop: 24 }}>Start a custom project</Link>
          </div>
          <img
            src="https://images.unsplash.com/photo-1567016526105-22da7c13161a?w=800&q=80&auto=format&fit=crop"
            alt="Custom carved door"
            style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover' }}
          />
        </div>
      </section>

      <section className="heritage-section">
        <span className="kicker">Our suppliers</span>
        <hr className="heritage-rule-brass" />
        <h2 className="serif" style={{ marginBottom: 32 }}>Interior partners.</h2>
        <div className="heritage-brand-strip">
          {brands.interior.map((b) => <span key={b}>{b}</span>)}
        </div>
      </section>
    </>
  )
}
