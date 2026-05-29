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
  const inputStyle = {
    width: '100%',
    padding: '12px 14px',
    background: 'white',
    border: '1px solid var(--line)',
    borderRadius: 10,
    fontSize: 14.5,
    fontFamily: 'inherit',
    color: 'var(--ink)',
    outline: 'none',
  }

  return (
    <>
      <section className="sr-section-tight">
        <Link to="/showroom" style={{ fontSize: 13, color: 'var(--ink-3)', textDecoration: 'none', display: 'inline-block', marginBottom: 16 }}>
          ← Back home
        </Link>
        <h1>Get in touch.</h1>
        <p style={{ marginTop: 16, fontSize: 18, color: 'var(--ink-2)', maxWidth: 600 }}>
          Call us, message us, or come in. We answer the phone — that hasn’t changed since 1958.
        </p>
      </section>

      <section className="sr-section-tight" style={{ paddingTop: 0 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 32 }} className="sr-grid-2-toggle">
          <div className="sr-feature" style={{ padding: 28 }}>
            <h3 style={{ fontSize: 13, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Phone</h3>
            <a href={company.phoneHref} style={{ fontSize: 36, fontWeight: 600, color: 'var(--ink)', textDecoration: 'none', marginTop: 8, display: 'block' }}>{company.phone}</a>

            <h3 style={{ fontSize: 13, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: 32 }}>Address</h3>
            <p style={{ fontSize: 16, marginTop: 8 }}>{company.address.street}</p>
            <p style={{ color: 'var(--ink-2)' }}>{company.address.city}, {company.address.state} {company.address.zip}</p>
            <p style={{ color: 'var(--ink-3)', marginTop: 4, fontSize: 13.5 }}>{company.address.neighborhood} neighborhood</p>

            <h3 style={{ fontSize: 13, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: 32 }}>Hours</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: '8px 0 0', fontSize: 14.5, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {company.hours.map((h) => (
                <li key={h.day} style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>{h.day}</span>
                  <span className="mono" style={{ color: 'var(--ink-3)' }}>{h.time}</span>
                </li>
              ))}
            </ul>

            <h3 style={{ fontSize: 13, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: 32 }}>Email</h3>
            <p style={{ marginTop: 8 }}><a href={`mailto:${company.email}`} style={{ color: 'var(--accent)' }}>{company.email}</a></p>
          </div>

          <div>
            {sent ? (
              <div className="sr-feature" style={{ padding: 40, textAlign: 'center', alignItems: 'center' }}>
                <span className="sr-pill accent" style={{ margin: '0 auto' }}><span className="dot"></span>Sent</span>
                <h2 style={{ marginTop: 16 }}>Talk soon.</h2>
                <p style={{ marginTop: 12, color: 'var(--ink-2)' }}>We’ll be in touch within the business day.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="sr-feature" style={{ padding: 28, gap: 14 }}>
                <h3 style={{ fontSize: 22, marginBottom: 4 }}>Send us a note.</h3>
                <input style={inputStyle} type="text" required placeholder="Your name" value={form.name} onChange={update('name')} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <input style={inputStyle} type="email" required placeholder="Email" value={form.email} onChange={update('email')} />
                  <input style={inputStyle} type="tel" placeholder="Phone (optional)" value={form.phone} onChange={update('phone')} />
                </div>
                <select style={inputStyle} value={form.project} onChange={update('project')}>
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="hardware">Hardware only</option>
                  <option value="custom">Custom work</option>
                  <option value="quote">Configurator quote follow-up</option>
                  <option value="other">Other</option>
                </select>
                <textarea style={{ ...inputStyle, minHeight: 130, resize: 'vertical' }} placeholder="What’s the project? Photos, measurements, deadlines — anything helps." value={form.message} onChange={update('message')} />
                <button type="submit" className="sr-btn accent" style={{ justifyContent: 'center', marginTop: 4 }}>Send →</button>
                <p style={{ fontSize: 12, color: 'var(--ink-3)', textAlign: 'center', marginTop: 4 }}>We respond within the business day.</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
