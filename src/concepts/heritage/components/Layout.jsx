import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { company } from '../../../data.js'

const navItems = [
  { to: '/heritage', label: 'Home', end: true },
  { to: '/heritage/interior', label: 'Interior' },
  { to: '/heritage/exterior', label: 'Exterior' },
  { to: '/heritage/hardware', label: 'Hardware' },
  { to: '/heritage/commercial', label: 'Commercial' },
  { to: '/heritage/about', label: 'About' },
  { to: '/heritage/contact', label: 'Contact' },
]

export default function Layout({ children }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="heritage">
      <header className="heritage-header">
        <div className="heritage-header-inner">
          <Link to="/heritage" className="heritage-logo" onClick={() => setOpen(false)}>
            Straits Door
            <small>Pittsburgh · Est. {company.founded}</small>
          </Link>
          <nav className={`heritage-nav ${open ? 'open' : ''}`}>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                {item.label}
              </NavLink>
            ))}
            <a className="heritage-cta-phone" href={company.phoneHref}>{company.phone}</a>
          </nav>
          <button className="heritage-menu-btn" onClick={() => setOpen((o) => !o)}>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      <main className="heritage-main">{children}</main>

      <footer className="heritage-footer">
        <div className="heritage-footer-inner">
          <div>
            <h4>Straits Door Company</h4>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: 'var(--cream)' }}>
              Pittsburgh’s door company since {company.founded}.
            </p>
            <p style={{ marginTop: 16 }}>
              Family-owned. Three generations. Every door we hang carries our name.
            </p>
          </div>
          <div>
            <h4>Visit</h4>
            <p>{company.address.street}</p>
            <p>{company.address.city}, {company.address.state} {company.address.zip}</p>
            <p style={{ marginTop: 12 }}>{company.address.neighborhood}</p>
          </div>
          <div>
            <h4>Hours</h4>
            <ul>
              {company.hours.map((h) => (
                <li key={h.day}>{h.day}<br /><span style={{ opacity: 0.6 }}>{h.time}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <p><a href={company.phoneHref}>{company.phone}</a></p>
            <p><a href={`mailto:${company.email}`}>{company.email}</a></p>
            <p style={{ marginTop: 12 }}><Link to="/">← Back to mockups</Link></p>
          </div>
        </div>
        <div className="heritage-footer-bottom">
          <span>© {new Date().getFullYear()} Straits Door Company · All rights reserved</span>
          <span>Concept A · Editorial Heritage</span>
        </div>
      </footer>
    </div>
  )
}
