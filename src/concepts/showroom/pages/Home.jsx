import { Link } from 'react-router-dom'
import { useState } from 'react'
import DoorPreview from '../components/DoorPreview.jsx'
import { company } from '../../../data.js'

export default function Home() {
  const [demoFinish] = useState('#A88863')
  const [demoMaterial] = useState('#8B6843')

  return (
    <>
      <section className="sr-hero">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <span className="sr-pill"><span className="dot"></span>New: build your door online</span>
          <h1>
            The door<br/>store, online.
          </h1>
          <p style={{ fontSize: 19, color: 'var(--ink-2)', lineHeight: 1.55, maxWidth: 480 }}>
            Browse the full catalog. Configure your door before you order. Shop our hardware. Or just call us — we’ve been Pittsburgh’s door company for 65 years.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8 }}>
            <Link to="/showroom/configurator" className="sr-btn lg">Build a door →</Link>
            <Link to="/showroom/shop" className="sr-btn outline lg">Shop hardware</Link>
          </div>
          <div style={{ display: 'flex', gap: 32, marginTop: 24, paddingTop: 24, borderTop: '1px solid var(--line)', fontSize: 13, color: 'var(--ink-3)' }}>
            <div>
              <div style={{ fontSize: 22, fontWeight: 600, color: 'var(--ink)' }}>65+</div>
              <div>Years in business</div>
            </div>
            <div>
              <div style={{ fontSize: 22, fontWeight: 600, color: 'var(--ink)' }}>4.9★</div>
              <div>Google rating</div>
            </div>
            <div>
              <div style={{ fontSize: 22, fontWeight: 600, color: 'var(--ink)' }}>3rd</div>
              <div>Generation owned</div>
            </div>
          </div>
        </div>

        <div className="sr-hero-visual">
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40 }}>
            <DoorPreview style="panel-6" materialColor={demoMaterial} hardwareFinish={demoFinish} />
          </div>
          <div style={{ position: 'absolute', top: 20, left: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span className="sr-pill accent"><span className="dot"></span>Live Preview</span>
          </div>
          <div style={{ position: 'absolute', bottom: 20, right: 20, background: 'white', borderRadius: 12, padding: 12, fontSize: 12, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <div style={{ color: 'var(--ink-3)', marginBottom: 2 }}>Configured</div>
            <div style={{ fontWeight: 600 }}>6-panel · Walnut stain</div>
            <div style={{ color: 'var(--ink-3)', marginTop: 2 }}>Aged Bronze hardware</div>
          </div>
        </div>
      </section>

      <section className="sr-section">
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 32, gap: 24, flexWrap: 'wrap' }}>
          <div>
            <span className="sr-pill" style={{ marginBottom: 8 }}>How it works</span>
            <h2>Three ways to shop.</h2>
          </div>
          <Link to="/showroom/about" className="sr-btn outline">Why us →</Link>
        </div>
        <div className="sr-grid-3">
          {[
            { n: '01', t: 'Build it', d: 'Pick a style, material, finish, and hardware. Live preview, instant quote.', cta: 'Configurator', href: '/showroom/configurator' },
            { n: '02', t: 'Browse it', d: 'Interior, exterior, commercial — every door we carry, with photos.', cta: 'Interior doors', href: '/showroom/interior' },
            { n: '03', t: 'Buy it', d: 'Hardware ships next-day. Doors install in 2–3 weeks. Or pick up at our shop.', cta: 'Shop hardware', href: '/showroom/shop' },
          ].map((s) => (
            <Link key={s.n} to={s.href} className="sr-feature" style={{ textDecoration: 'none' }}>
              <div className="icon">{s.n}</div>
              <h3>{s.t}</h3>
              <p style={{ color: 'var(--ink-2)', fontSize: 14.5, lineHeight: 1.55 }}>{s.d}</p>
              <span style={{ marginTop: 'auto', fontSize: 13, color: 'var(--accent)', fontWeight: 500 }}>{s.cta} →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="sr-section" style={{ background: 'var(--bg-2)', margin: '0 calc(-1 * clamp(20px, 3vw, 32px))', padding: '80px clamp(20px, 3vw, 32px)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }} className="sr-grid-2-toggle">
          <div>
            <span className="sr-pill accent"><span className="dot"></span>New tool</span>
            <h2 style={{ marginTop: 12 }}>Build it. See it. Quote it.</h2>
            <p style={{ marginTop: 16, fontSize: 17, lineHeight: 1.6, color: 'var(--ink-2)', maxWidth: 480 }}>
              Our door configurator lets you pick the style, material, stain, and hardware finish — and see the result update as you go. When you’re happy, request a quote and we’ll be back to you within the business day.
            </p>
            <Link to="/showroom/configurator" className="sr-btn lg accent" style={{ marginTop: 24 }}>Open configurator →</Link>
          </div>
          <div className="sr-grid-2" style={{ gap: 12 }}>
            {[
              { color: '#D4B98C', label: 'White Oak' },
              { color: '#8B6843', label: 'Walnut' },
              { color: '#3A2418', label: 'Espresso' },
              { color: '#A05A3F', label: 'Mahogany' },
            ].map((m) => (
              <div key={m.label} style={{ background: 'white', border: '1px solid var(--line)', borderRadius: 12, padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ width: '100%', aspectRatio: '4/5', background: m.color, borderRadius: 8 }}></div>
                <div style={{ fontSize: 13.5, fontWeight: 500 }}>{m.label}</div>
                <div className="mono" style={{ color: 'var(--ink-3)' }}>{m.color}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sr-section">
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 32, gap: 24, flexWrap: 'wrap' }}>
          <div>
            <span className="sr-pill" style={{ marginBottom: 8 }}>Categories</span>
            <h2>Shop by category.</h2>
          </div>
        </div>
        <div className="sr-grid-4">
          {[
            { t: 'Interior', d: '6 styles', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80&auto=format&fit=crop', href: '/showroom/interior' },
            { t: 'Exterior', d: '3 materials', img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80&auto=format&fit=crop', href: '/showroom/exterior' },
            { t: 'Hardware', d: '180+ items', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80&auto=format&fit=crop', href: '/showroom/shop' },
            { t: 'Smart Locks', d: 'Schlage Encode', img: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=600&q=80&auto=format&fit=crop', href: '/showroom/shop' },
          ].map((c) => (
            <Link key={c.t} to={c.href} className="sr-card">
              <img src={c.img} alt={c.t} />
              <div className="sr-card-body">
                <h3 style={{ fontSize: 17 }}>{c.t}</h3>
                <p style={{ fontSize: 13.5, color: 'var(--ink-3)' }}>{c.d}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="sr-section" style={{ background: 'var(--ink)', color: 'white', margin: '0 calc(-1 * clamp(20px, 3vw, 32px))', padding: '80px clamp(20px, 3vw, 32px)', borderRadius: 24 }}>
        <div style={{ maxWidth: 720 }}>
          <span className="sr-pill" style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }}>Visit us</span>
          <h2 style={{ color: 'white', marginTop: 12 }}>5,000 sq ft. of doors and hardware in Lawrenceville.</h2>
          <p style={{ marginTop: 16, fontSize: 17, color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>
            Most decisions are easier with a door in your hands. Stop by the showroom — every style and finish we sell is hung on the wall or in the racks. Free parking out back.
          </p>
          <div style={{ marginTop: 32, display: 'flex', gap: 32, flexWrap: 'wrap', alignItems: 'center' }}>
            <div>
              <div className="mono" style={{ color: 'rgba(255,255,255,0.5)' }}>Address</div>
              <div style={{ marginTop: 4, fontWeight: 500 }}>{company.address.street}</div>
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>{company.address.city}, {company.address.state} {company.address.zip}</div>
            </div>
            <div>
              <div className="mono" style={{ color: 'rgba(255,255,255,0.5)' }}>Phone</div>
              <a href={company.phoneHref} style={{ color: 'white', textDecoration: 'none', fontSize: 18, fontWeight: 500 }}>{company.phone}</a>
            </div>
            <Link to="/showroom/contact" className="sr-btn accent" style={{ marginLeft: 'auto' }}>Get directions →</Link>
          </div>
        </div>
      </section>
    </>
  )
}
