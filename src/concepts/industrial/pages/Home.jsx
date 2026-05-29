import { Link } from 'react-router-dom'
import { company, brands } from '../../../data.js'

export default function Home() {
  return (
    <>
      <section className="ind-hero">
        <div className="ind-hero-headline">
          <div className="ind-stamp" style={{ marginBottom: 24 }}>
            <span className="dot"></span>
            <span>Lawrenceville · Pittsburgh · Est. 1958</span>
          </div>
          <h1 className="display">
            We sell<br/>
            <span style={{ color: 'var(--yellow)' }}>doors.</span><br/>
            We hang<br/>
            <span style={{ color: 'var(--brass-2)' }}>doors.</span><br/>
            We answer<br/>
            the phone.
          </h1>
        </div>

        <div className="ind-hero-meta">
          <div className="ind-hero-meta-item">
            <span className="label">Founded</span>
            <span className="value">1958</span>
          </div>
          <div className="ind-hero-meta-item">
            <span className="label">Years in business</span>
            <span className="value">65+</span>
          </div>
          <div className="ind-hero-meta-item">
            <span className="label">Generation</span>
            <span className="value">Third</span>
          </div>
          <div className="ind-hero-meta-item">
            <span className="label">Phone</span>
            <a href={company.phoneHref} className="value" style={{ color: 'var(--yellow)', textDecoration: 'none' }}>{company.phone}</a>
          </div>
          <div className="ind-hero-meta-item">
            <span className="label">Open today</span>
            <span className="value">7:30 — 4:30</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8 }}>
          <a href={company.phoneHref} className="ind-cta lg">📞 Call us now</a>
          <Link to="/industrial/contact" className="ind-cta lg outline">Send a message →</Link>
        </div>
      </section>

      <section className="ind-section">
        <div className="ind-stamp" style={{ marginBottom: 24 }}>
          <span className="dot"></span>
          <span>What we do</span>
        </div>
        <h2 className="display" style={{ marginBottom: 48 }}>
          Doors, hardware,<br/>and the people who hang ’em.
        </h2>
        <div className="ind-grid-4">
          <Link to="/industrial/interior" className="ind-block" style={{ textDecoration: 'none' }}>
            <span className="num">01</span>
            <h3>Interior</h3>
            <p style={{ color: 'var(--ink-2)', fontSize: 14, lineHeight: 1.55 }}>Panel, glass, bi-fold, louver, molded, custom wood.</p>
            <span style={{ color: 'var(--yellow)', fontFamily: 'Archivo Black, sans-serif', fontSize: 12, textTransform: 'uppercase', marginTop: 'auto' }}>See styles →</span>
          </Link>
          <Link to="/industrial/exterior" className="ind-block" style={{ textDecoration: 'none' }}>
            <span className="num">02</span>
            <h3>Exterior</h3>
            <p style={{ color: 'var(--ink-2)', fontSize: 14, lineHeight: 1.55 }}>Steel, fiberglass, hand-carved wood. Built for winters here.</p>
            <span style={{ color: 'var(--yellow)', fontFamily: 'Archivo Black, sans-serif', fontSize: 12, textTransform: 'uppercase', marginTop: 'auto' }}>See materials →</span>
          </Link>
          <Link to="/industrial/hardware" className="ind-block" style={{ textDecoration: 'none' }}>
            <span className="num">03</span>
            <h3>Hardware</h3>
            <p style={{ color: 'var(--ink-2)', fontSize: 14, lineHeight: 1.55 }}>Schlage. Emtek. 180+ items on the wall. Pick yours.</p>
            <span style={{ color: 'var(--yellow)', fontFamily: 'Archivo Black, sans-serif', fontSize: 12, textTransform: 'uppercase', marginTop: 'auto' }}>See lineup →</span>
          </Link>
          <Link to="/industrial/commercial" className="ind-block accent" style={{ textDecoration: 'none' }}>
            <span className="num">04</span>
            <h3>Commercial</h3>
            <p style={{ fontSize: 14, lineHeight: 1.55 }}>Fire-rated, hollow metal, frames. We do the math, deliver labeled.</p>
            <span style={{ color: 'var(--bg)', fontFamily: 'Archivo Black, sans-serif', fontSize: 12, textTransform: 'uppercase', marginTop: 'auto' }}>See specs →</span>
          </Link>
        </div>
      </section>

      <section className="ind-shout">
        <div style={{ maxWidth: 1100 }}>
          <span className="mono" style={{ color: 'rgba(0,0,0,0.6)' }}>Customer · Karen M., Squirrel Hill</span>
          <p className="display" style={{ fontSize: 'clamp(28px, 4vw, 56px)', lineHeight: 1.05, marginTop: 12 }}>
            “Third generation in this house. Third generation buying doors from Straits.”
          </p>
        </div>
      </section>

      <section className="ind-section">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }} className="ind-grid-2">
          <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=80&auto=format&fit=crop"
            alt="Brick storefront facade"
            style={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover', filter: 'grayscale(40%) contrast(1.1)' }} />
          <div>
            <span className="ind-stamp" style={{ marginBottom: 24 }}>
              <span className="dot"></span>
              <span>The shop</span>
            </span>
            <h2 className="display">5,000 sq ft.<br/>Of doors.<br/>In Lawrenceville.</h2>
            <p style={{ marginTop: 24, fontSize: 17, lineHeight: 1.6, color: 'var(--ink-2)', maxWidth: 480 }}>
              Come stand in front of one. Knock it. Swing it. Pick it up. Photos can only tell you so much. Our showroom on Harrison Street has every style hung floor-to-ceiling.
            </p>
            <table className="ind-spec" style={{ marginTop: 32 }}>
              <tbody>
                <tr><td>Address</td><td>{company.address.street}</td></tr>
                <tr><td>City</td><td>{company.address.city}, {company.address.state} {company.address.zip}</td></tr>
                <tr><td>Neighborhood</td><td>{company.address.neighborhood}</td></tr>
                <tr><td>Mon–Fri</td><td>7:30 AM – 4:30 PM</td></tr>
                <tr><td>Saturday</td><td>8:00 AM – 12:00 PM</td></tr>
                <tr><td>Phone</td><td><a href={company.phoneHref} style={{ color: 'var(--yellow)', textDecoration: 'none', fontWeight: 600 }}>{company.phone}</a></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="ind-section">
        <div className="ind-stamp" style={{ marginBottom: 24 }}>
          <span className="dot"></span>
          <span>Brands we carry</span>
        </div>
        <h2 className="display" style={{ marginBottom: 32 }}>The names<br/>on the boxes.</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {[...brands.interior, ...brands.exterior, ...brands.hardware, ...brands.commercial]
            .filter((v, i, a) => a.indexOf(v) === i)
            .map((b) => (
              <span key={b} className="ind-stamp brass" style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: 13, padding: '10px 18px', letterSpacing: '0.05em' }}>{b}</span>
            ))}
        </div>
      </section>

      <section className="ind-section" style={{ background: 'var(--bg-2)', margin: '0 calc(-1 * clamp(20px, 4vw, 40px))', padding: '80px clamp(20px, 4vw, 40px)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div style={{ maxWidth: 900 }}>
          <h2 className="display">Got a door problem?</h2>
          <p style={{ marginTop: 16, fontSize: 18, color: 'var(--ink-2)', maxWidth: 640, lineHeight: 1.55 }}>
            New construction. Replacement. Custom commission. Commercial spec. A weird old door you can’t find a match for. We’ve seen it. Call us first.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 32 }}>
            <a href={company.phoneHref} className="ind-cta lg">📞 {company.phone}</a>
            <Link to="/industrial/contact" className="ind-cta lg outline">Email us →</Link>
          </div>
        </div>
      </section>
    </>
  )
}
