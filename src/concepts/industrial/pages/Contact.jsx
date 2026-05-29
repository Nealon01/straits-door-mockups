import { useState } from 'react'
import { Link } from 'react-router-dom'
import { company } from '../../../data.js'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', project: 'residential', message: '' })

  function submit(e) {
    e.preventDefault()
    setSent(true)
  }

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  return (
    <>
      <section className="ind-section-tight">
        <Link to="/industrial" style={{ color: 'var(--ink-3)', textDecoration: 'none', fontSize: 12, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>← Back home</Link>
        <div className="ind-stamp" style={{ marginTop: 16, marginBottom: 24 }}>
          <span className="dot"></span>
          <span>Get in touch</span>
        </div>
        <h1 className="display">Call us.<br/>Or write.<br/>Or come in.</h1>
      </section>

      <section className="ind-section-tight" style={{ paddingTop: 0 }}>
        <div className="ind-grid-2" style={{ gap: 32, alignItems: 'flex-start' }}>
          <div className="ind-block accent" style={{ padding: 40 }}>
            <span className="mono" style={{ color: 'rgba(0,0,0,0.6)' }}>Pick one</span>
            <h2 className="display" style={{ fontSize: 40 }}>Easiest way:<br/>the phone.</h2>
            <a href={company.phoneHref} className="display" style={{ fontSize: 'clamp(40px, 6vw, 72px)', color: 'var(--bg)', textDecoration: 'none', marginTop: 8 }}>
              {company.phone}
            </a>
            <p style={{ color: 'rgba(0,0,0,0.7)', marginTop: 8, fontSize: 14 }}>
              We answer it. Has been the same number since 1958.
            </p>

            <hr style={{ border: 0, borderTop: '1px solid rgba(0,0,0,0.2)', margin: '24px 0' }} />

            <h3 style={{ fontSize: 18, color: 'var(--bg)' }}>Address</h3>
            <p style={{ fontSize: 16, marginTop: 8, color: 'var(--bg)' }}>{company.address.street}</p>
            <p style={{ color: 'rgba(0,0,0,0.7)' }}>{company.address.city}, {company.address.state} {company.address.zip}</p>

            <hr style={{ border: 0, borderTop: '1px solid rgba(0,0,0,0.2)', margin: '24px 0' }} />

            <h3 style={{ fontSize: 18, color: 'var(--bg)' }}>Hours</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: '8px 0 0', fontSize: 14.5, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {company.hours.map((h) => (
                <li key={h.day} style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--bg)' }}>
                  <span style={{ fontWeight: 600 }}>{h.day}</span>
                  <span className="mono">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            {sent ? (
              <div className="ind-block" style={{ padding: 40, textAlign: 'center', alignItems: 'center' }}>
                <span className="ind-stamp yellow">Sent</span>
                <h2 className="display" style={{ marginTop: 16, fontSize: 40 }}>Talk soon.</h2>
                <p style={{ marginTop: 12, color: 'var(--ink-2)' }}>We’ll get back within the day.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="ind-block" style={{ padding: 40, gap: 16 }}>
                <h3 className="display" style={{ fontSize: 28, marginBottom: 8 }}>Or send a message.</h3>
                <input className="ind-input" type="text" required placeholder="YOUR NAME" value={form.name} onChange={update('name')} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <input className="ind-input" type="email" required placeholder="EMAIL" value={form.email} onChange={update('email')} />
                  <input className="ind-input" type="tel" placeholder="PHONE" value={form.phone} onChange={update('phone')} />
                </div>
                <select className="ind-input" value={form.project} onChange={update('project')}>
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="hardware">Hardware only</option>
                  <option value="custom">Custom work</option>
                  <option value="other">Other</option>
                </select>
                <textarea className="ind-input" style={{ minHeight: 140, resize: 'vertical' }} placeholder="WHAT'S THE PROJECT?" value={form.message} onChange={update('message')} />
                <button type="submit" className="ind-cta lg" style={{ justifyContent: 'center', marginTop: 8 }}>Send →</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
