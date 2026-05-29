import { Link } from 'react-router-dom'
import { company, brands, testimonials } from '../../../data.js'

export default function Home() {
  return (
    <>
      <section className="heritage-hero heritage-fade-in">
        <div className="heritage-hero-content">
          <span className="kicker">Since {company.founded}</span>
          <h1 className="serif">
            The doors that<br/>welcome you home.
          </h1>
          <p style={{ fontSize: 19, lineHeight: 1.6, color: 'var(--ink-2)', maxWidth: 480 }}>
            For three generations, the Bauer and Lascher families have helped Pittsburgh choose the right door — one home, one storefront, one custom commission at a time.
          </p>
          <div style={{ display: 'flex', gap: 16, marginTop: 12, flexWrap: 'wrap' }}>
            <Link to="/heritage/interior" className="heritage-btn">Browse Doors</Link>
            <Link to="/heritage/about" className="heritage-btn outline">Our Story</Link>
          </div>
        </div>
        <img
          className="heritage-hero-img"
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80&auto=format&fit=crop"
          alt="A brass doorknob on a paneled wooden door"
        />
      </section>

      <section className="heritage-section">
        <div className="heritage-grid-2" style={{ alignItems: 'center' }}>
          <div>
            <span className="kicker">What we do</span>
            <hr className="heritage-rule-brass" />
            <h2 className="serif">A door is the first thing you touch in a building. We take that seriously.</h2>
          </div>
          <div>
            <p style={{ fontSize: 17, lineHeight: 1.75, color: 'var(--ink-2)' }}>
              We carry interior and exterior doors, residential and commercial hardware, custom woodwork, and the trim that finishes it all off. Every order is measured by a person, not a form. Every install is checked twice.
            </p>
            <p style={{ marginTop: 16 }}>
              <Link to="/heritage/about" className="heritage-back">Read our story →</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="heritage-section" style={{ paddingTop: 0 }}>
        <div className="heritage-grid-3">
          {[
            { tag: 'Interior', title: 'Doors for every room', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&q=80&auto=format&fit=crop', href: '/heritage/interior', desc: 'Panel, glass, bi-fold, louver, and custom wood. Every style we’ve carried for 65 years.' },
            { tag: 'Exterior', title: 'Make an entrance', img: 'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=700&q=80&auto=format&fit=crop', href: '/heritage/exterior', desc: 'Steel, fiberglass, hand-carved wood. Built to last Pittsburgh winters.' },
            { tag: 'Hardware', title: 'The details matter', img: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=700&q=80&auto=format&fit=crop', href: '/heritage/hardware', desc: 'Schlage and Emtek handle sets, locks, and trim. Brass, bronze, nickel, satin.' },
          ].map((c) => (
            <Link key={c.tag} to={c.href} className="heritage-card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <img className="heritage-card-img" src={c.img} alt={c.title} />
              <span className="kicker">{c.tag}</span>
              <h3 className="serif">{c.title}</h3>
              <p style={{ color: 'var(--ink-2)', fontSize: 15 }}>{c.desc}</p>
              <span style={{ color: 'var(--brass-dark)', fontSize: 13, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Explore →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="heritage-section" style={{ background: 'var(--paper)', margin: '0 calc(-1 * clamp(20px, 4vw, 56px))', padding: '100px clamp(20px, 4vw, 56px)' }}>
        <div className="heritage-narrow" style={{ margin: '0 auto', textAlign: 'center' }}>
          <span className="kicker">Three generations</span>
          <hr className="heritage-rule-brass" style={{ display: 'inline-block' }} />
          <p className="heritage-pull" style={{ borderLeft: 'none', padding: 0, marginTop: 24 }}>
            “Third generation in this house, third generation buying doors from Straits. They’ve never not had what we needed.”
          </p>
          <p className="kicker" style={{ marginTop: 24 }}>— Karen M., Squirrel Hill</p>
        </div>
      </section>

      <section className="heritage-section">
        <span className="kicker">Partners</span>
        <hr className="heritage-rule-brass" />
        <h2 className="serif" style={{ marginBottom: 32 }}>The brands we’ve trusted for decades.</h2>
        <div className="heritage-brand-strip" style={{ borderTop: 'none', borderBottom: 'none', paddingTop: 0, justifyContent: 'flex-start' }}>
          {[...brands.interior, ...brands.exterior, ...brands.hardware, ...brands.commercial]
            .filter((v, i, a) => a.indexOf(v) === i)
            .map((b) => (<span key={b}>{b}</span>))}
        </div>
      </section>

      <section className="heritage-section">
        <div className="heritage-grid-2" style={{ alignItems: 'center', gap: 64 }}>
          <img
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=80&auto=format&fit=crop"
            alt="Brick storefront in Lawrenceville, Pittsburgh"
            style={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover' }}
          />
          <div>
            <span className="kicker">Visit us</span>
            <hr className="heritage-rule-brass" />
            <h2 className="serif">Come stand in front of a real door.</h2>
            <p style={{ fontSize: 17, lineHeight: 1.75, color: 'var(--ink-2)', marginTop: 16 }}>
              Photos can only tell you so much. Our showroom in Lawrenceville has doors hung floor-to-ceiling — you can swing them, knock them, run your hand across the grain.
            </p>
            <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22 }}>{company.address.street}</p>
              <p>{company.address.city}, {company.address.state} {company.address.zip}</p>
              <p><a href={company.phoneHref} style={{ color: 'var(--brass-dark)', textDecoration: 'none' }}>{company.phone}</a></p>
            </div>
            <Link to="/heritage/contact" className="heritage-btn" style={{ marginTop: 32 }}>Plan a visit</Link>
          </div>
        </div>
      </section>
    </>
  )
}
