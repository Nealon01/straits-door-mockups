import { Link } from 'react-router-dom'
import { brands, company } from '../../../data.js'

export default function Commercial() {
  return (
    <>
      <section className="ind-section-tight">
        <Link to="/industrial" style={{ color: 'var(--ink-3)', textDecoration: 'none', fontSize: 12, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>← Back home</Link>
        <div className="ind-stamp" style={{ marginTop: 16, marginBottom: 24 }}>
          <span className="dot"></span>
          <span>Category 04 · Commercial</span>
        </div>
        <h1 className="display">Job-site work.</h1>
        <p style={{ marginTop: 24, fontSize: 19, color: 'var(--ink-2)', lineHeight: 1.55, maxWidth: 720 }}>
          Schools. Restaurants. Offices. Retail. Multi-family. We spec the openings, deliver to the site, and answer the phone when something needs to change.
        </p>
      </section>

      <section className="ind-section-tight" style={{ paddingTop: 0 }}>
        <div className="ind-grid-4">
          {[
            { n: '01', t: 'Hollow Metal', d: 'Standard and custom sizes. Fire-rated through 3-hour.' },
            { n: '02', t: 'Steel Frames', d: 'Knock-down and welded. ADA-compliant options.' },
            { n: '03', t: 'Fire Doors', d: 'Wood and metal. Labeled, inspected, documented.' },
            { n: '04', t: 'Commercial HW', d: 'PDQ, Tell, Reese. Graded for the traffic.' },
          ].map((c) => (
            <div key={c.n} className="ind-block">
              <span className="num">{c.n}</span>
              <h3>{c.t}</h3>
              <p style={{ color: 'var(--ink-2)', fontSize: 14, lineHeight: 1.55 }}>{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ind-section">
        <div className="ind-stamp" style={{ marginBottom: 24 }}>
          <span className="dot"></span>
          <span>Project workflow</span>
        </div>
        <h2 className="display" style={{ marginBottom: 48 }}>How we<br/>work with you.</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {[
            ['01', 'Send us plans', 'Drawings, schedules, or a sketch. All workable. We respond same business day.'],
            ['02', 'We spec the package', 'Doors, frames, hardware sets. Lead times. Pricing. One document.'],
            ['03', 'Approve and order', 'You sign. We order. We track every line back to your project number.'],
            ['04', 'Delivered to site', 'Coordinated with your super. Labeled by opening. Off-loaded where you want.'],
            ['05', 'Field support', 'Adjustments, replacements, missing pieces. One phone call.'],
          ].map(([n, t, d]) => (
            <div key={n} style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 32, padding: '32px 0', borderTop: '1px solid var(--line)' }}>
              <span className="display" style={{ fontSize: 56, color: 'var(--yellow)' }}>{n}</span>
              <div>
                <h3 style={{ fontSize: 24 }}>{t}</h3>
                <p style={{ marginTop: 8, color: 'var(--ink-2)', fontSize: 16, lineHeight: 1.55, maxWidth: 700 }}>{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="ind-shout">
        <h2 className="display" style={{ maxWidth: 1100 }}>One PO. One delivery.<br/>One phone number to call.</h2>
      </section>

      <section className="ind-section">
        <div className="ind-stamp brass" style={{ marginBottom: 24 }}>
          <span>Commercial brands</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {brands.commercial.map((b) => (
            <span key={b} className="ind-stamp" style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: 13, padding: '10px 18px', letterSpacing: '0.05em' }}>{b}</span>
          ))}
        </div>
      </section>

      <section className="ind-section" style={{ background: 'var(--bg-2)', margin: '0 calc(-1 * clamp(20px, 4vw, 40px))', padding: '64px clamp(20px, 4vw, 40px)' }}>
        <h2 className="display">Got plans to spec?</h2>
        <p style={{ marginTop: 16, fontSize: 17, color: 'var(--ink-2)', maxWidth: 600 }}>
          Send them over. We’ll be back to you the same day.
        </p>
        <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
          <a href={company.phoneHref} className="ind-cta lg">📞 {company.phone}</a>
          <Link to="/industrial/contact" className="ind-cta lg outline">Email plans →</Link>
        </div>
      </section>
    </>
  )
}
