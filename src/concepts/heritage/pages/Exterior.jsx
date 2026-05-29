import { Link } from 'react-router-dom'
import { exteriorMaterials, brands } from '../../../data.js'

const materialPhotos = {
  Steel: 'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=900&q=80&auto=format&fit=crop',
  Fiberglass: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=900&q=80&auto=format&fit=crop',
  Wood: 'https://images.unsplash.com/photo-1542621334-a254cf47733d?w=900&q=80&auto=format&fit=crop',
}

export default function Exterior() {
  return (
    <>
      <section className="heritage-section" style={{ paddingBottom: 40 }}>
        <Link to="/heritage" className="heritage-back">← Back home</Link>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 800 }}>
          <span className="kicker">Collection · Exterior</span>
          <hr className="heritage-rule-brass" />
          <h1 className="serif">A door says hello<br/>before you do.</h1>
          <p style={{ fontSize: 19, lineHeight: 1.65, color: 'var(--ink-2)' }}>
            Your front door is the most photographed feature of your house. We help you choose a material, a finish, and a hardware combination that looks right on your block and stands up to 65 Pittsburgh winters.
          </p>
        </div>
      </section>

      {exteriorMaterials.map((m, i) => (
        <section key={m.name} className="heritage-section" style={{ paddingTop: 40, paddingBottom: 40 }}>
          <div className="heritage-grid-2" style={{ gap: 64, alignItems: 'center', direction: i % 2 ? 'rtl' : 'ltr' }}>
            <img src={materialPhotos[m.name]} alt={m.name} style={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover', direction: 'ltr' }} />
            <div style={{ direction: 'ltr' }}>
              <span className="kicker">Material · {String(i + 1).padStart(2, '0')}</span>
              <hr className="heritage-rule-brass" />
              <h2 className="serif" style={{ fontSize: 'clamp(36px, 5vw, 64px)' }}>{m.name}</h2>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: 22, color: 'var(--brass-dark)', marginTop: 8 }}>{m.headline}</p>
              <p style={{ marginTop: 16, fontSize: 17, lineHeight: 1.7, color: 'var(--ink-2)' }}>{m.desc}</p>
            </div>
          </div>
        </section>
      ))}

      <section className="heritage-section" style={{ background: 'var(--paper)', margin: '0 calc(-1 * clamp(20px, 4vw, 56px))', padding: '80px clamp(20px, 4vw, 56px)' }}>
        <div className="heritage-grid-2" style={{ gap: 48, alignItems: 'flex-start' }}>
          <div>
            <span className="kicker">What’s included</span>
            <hr className="heritage-rule-brass" />
            <h2 className="serif">Beyond the slab.</h2>
          </div>
          <ul className="heritage-styled-list">
            <li><span className="serif">Precise measuring</span><span>We measure twice. You sign the order once.</span></li>
            <li><span className="serif">Hardware fitting</span><span>Schlage and Emtek pre-installed if you’d like.</span></li>
            <li><span className="serif">Security glass</span><span>Tempered, laminated, and impact-rated options.</span></li>
            <li><span className="serif">Sidelights & transoms</span><span>Custom-sized to your opening.</span></li>
            <li><span className="serif">Weatherstripping</span><span>The detail that makes the bill smaller in February.</span></li>
          </ul>
        </div>
      </section>

      <section className="heritage-section">
        <span className="kicker">Exterior partners</span>
        <hr className="heritage-rule-brass" />
        <div className="heritage-brand-strip" style={{ justifyContent: 'flex-start' }}>
          {brands.exterior.map((b) => <span key={b}>{b}</span>)}
        </div>
      </section>
    </>
  )
}
