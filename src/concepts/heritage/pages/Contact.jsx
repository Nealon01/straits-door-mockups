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

  function update(field) {
    return (e) => setForm({ ...form, [field]: e.target.value })
  }

  const inputStyle = {
    width: '100%',
    padding: '14px 16px',
    background: 'transparent',
    border: '1px solid var(--rule)',
    fontFamily: 'inherit',
    fontSize: 15,
    color: 'var(--ink)',
    borderRadius: 0,
    outline: 'none',
  }

  return (
    <>
      <section className="heritage-section" style={{ paddingBottom: 40 }}>
        <Link to="/heritage" className="heritage-back">← Back home</Link>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 800 }}>
          <span className="kicker">Get in touch</span>
          <hr className="heritage-rule-brass" />
          <h1 className="serif">Let’s talk doors.</h1>
          <p style={{ fontSize: 19, lineHeight: 1.65, color: 'var(--ink-2)' }}>
            Easiest: pick up the phone. We answer it. Or send a note below and we’ll be back to you the same business day.
          </p>
        </div>
      </section>

      <section className="heritage-section" style={{ paddingTop: 0 }}>
        <div className="heritage-grid-2" style={{ gap: 64, alignItems: 'flex-start' }}>
          <div>
            <span className="kicker">By phone</span>
            <hr className="heritage-rule-brass" />
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(36px, 5vw, 56px)', marginTop: 16 }}>
              <a href={company.phoneHref} style={{ color: 'var(--ink)', textDecoration: 'none' }}>{company.phone}</a>
            </p>
            <p style={{ marginTop: 8, color: 'var(--ink-2)' }}>The number we’ve had since 1958.</p>

            <div style={{ marginTop: 48 }}>
              <span className="kicker">In person</span>
              <hr className="heritage-rule-brass" />
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, marginTop: 16 }}>{company.address.street}</p>
              <p style={{ color: 'var(--ink-2)' }}>{company.address.city}, {company.address.state} {company.address.zip}</p>
              <p style={{ color: 'var(--ink-2)', marginTop: 8 }}>The {company.address.neighborhood} neighborhood, just off Penn Avenue.</p>
            </div>

            <div style={{ marginTop: 48 }}>
              <span className="kicker">Hours</span>
              <hr className="heritage-rule-brass" />
              <ul className="heritage-styled-list" style={{ marginTop: 16 }}>
                {company.hours.map((h) => (
                  <li key={h.day}>
                    <span className="serif">{h.day}</span>
                    <span>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div style={{ background: 'var(--paper)', padding: 'clamp(28px, 4vw, 48px)', border: '1px solid var(--rule)' }}>
            <span className="kicker">By message</span>
            <hr className="heritage-rule-brass" />
            <h2 className="serif" style={{ marginTop: 8 }}>Tell us about it.</h2>
            {sent ? (
              <div style={{ marginTop: 32, padding: '32px 0' }}>
                <h3 className="serif" style={{ color: 'var(--brass-dark)' }}>Got it. Talk soon.</h3>
                <p style={{ marginTop: 8, color: 'var(--ink-2)' }}>We’ll be back to {form.email || 'you'} within the day. If it’s urgent, give us a call.</p>
              </div>
            ) : (
              <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 24 }}>
                <input style={inputStyle} type="text" required placeholder="Your name" value={form.name} onChange={update('name')} />
                <input style={inputStyle} type="email" required placeholder="Email" value={form.email} onChange={update('email')} />
                <input style={inputStyle} type="tel" placeholder="Phone (optional)" value={form.phone} onChange={update('phone')} />
                <select style={inputStyle} value={form.project} onChange={update('project')}>
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="hardware">Hardware only</option>
                  <option value="custom">Custom work</option>
                  <option value="other">Other</option>
                </select>
                <textarea style={{ ...inputStyle, minHeight: 140, resize: 'vertical', fontFamily: 'inherit' }} placeholder="Tell us what you’re working on…" value={form.message} onChange={update('message')} />
                <button type="submit" className="heritage-btn" style={{ width: 'fit-content', marginTop: 8 }}>Send →</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
