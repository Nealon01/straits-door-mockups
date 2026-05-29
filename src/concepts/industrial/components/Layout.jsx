import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { company } from '../../../data.js'

const navItems = [
  { to: '/industrial', label: 'Home', end: true },
  { to: '/industrial/interior', label: 'Interior' },
  { to: '/industrial/exterior', label: 'Exterior' },
  { to: '/industrial/hardware', label: 'Hardware' },
  { to: '/industrial/commercial', label: 'Commercial' },
  { to: '/industrial/about', label: 'About' },
  { to: '/industrial/contact', label: 'Contact' },
]

export default function Layout({ children }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="industrial">
      <div className="ind-banner">
        <div className="ind-banner-track">
          <span>Pittsburgh’s Door Company</span>
          <span>Est. 1958</span>
          <span>65+ Years</span>
          <span>Three Generations</span>
          <span>Lawrenceville</span>
          <span>{company.phone}</span>
          <span>Schlage · Emtek · JELD-WEN</span>
          <span>Residential & Commercial</span>
          <span>Pittsburgh’s Door Company</span>
          <span>Est. 1958</span>
          <span>65+ Years</span>
        </div>
      </div>

      <header className="ind-header">
        <div className="ind-header-inner">
          <Link to="/industrial" className="ind-logo" onClick={() => setOpen(false)}>
            <span className="ind-logo-mark">S</span>
            <span className="ind-logo-text">
              Straits Door
              <small>Pittsburgh PA / 1958</small>
            </span>
          </Link>
          <nav className={`ind-nav ${open ? 'open' : ''}`}>
            {navItems.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} onClick={() => setOpen(false)}
                className={({ isActive }) => (isActive ? 'active' : '')}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <a href={company.phoneHref} className="ind-cta">{company.phone}</a>
            <button className="ind-menu-btn" onClick={() => setOpen((o) => !o)}>
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      <main className="ind-main">{children}</main>

      <footer className="ind-footer">
        <div className="ind-footer-inner">
          <div>
            <Link to="/industrial" className="ind-logo">
              <span className="ind-logo-mark">S</span>
              <span className="ind-logo-text">
                Straits Door
                <small>Pittsburgh PA / 1958</small>
              </span>
            </Link>
            <p style={{ marginTop: 16, maxWidth: 360, lineHeight: 1.6, fontSize: 14 }}>
              Family-owned and family-run since 1958. We sell doors. We hang doors. We answer the phone.
            </p>
          </div>
          <div>
            <h4>Browse</h4>
            <ul>
              <li><Link to="/industrial/interior">Interior</Link></li>
              <li><Link to="/industrial/exterior">Exterior</Link></li>
              <li><Link to="/industrial/hardware">Hardware</Link></li>
              <li><Link to="/industrial/commercial">Commercial</Link></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/industrial/about">About</Link></li>
              <li><Link to="/industrial/contact">Contact</Link></li>
              <li><Link to="/">← All mockups</Link></li>
            </ul>
          </div>
          <div>
            <h4>Visit</h4>
            <ul>
              <li>{company.address.street}</li>
              <li>{company.address.city}, {company.address.state} {company.address.zip}</li>
              <li><a href={company.phoneHref} style={{ color: 'var(--yellow)', fontWeight: 600 }}>{company.phone}</a></li>
              <li style={{ marginTop: 12 }}>{company.hours[0].day}: {company.hours[0].time}</li>
              <li>{company.hours[1].day}: {company.hours[1].time}</li>
            </ul>
          </div>
        </div>
        <div className="ind-footer-bottom">
          <span>© {new Date().getFullYear()} STRAITS DOOR COMPANY · ALL RIGHTS RESERVED</span>
          <span>CONCEPT C · INDUSTRIAL LOCAL</span>
        </div>
      </footer>
    </div>
  )
}
