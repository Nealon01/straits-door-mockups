import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { company } from '../../../data.js'

const navItems = [
  { to: '/showroom', label: 'Home', end: true },
  { to: '/showroom/configurator', label: 'Build a Door' },
  { to: '/showroom/interior', label: 'Interior' },
  { to: '/showroom/exterior', label: 'Exterior' },
  { to: '/showroom/shop', label: 'Shop Hardware' },
  { to: '/showroom/about', label: 'About' },
]

export default function Layout({ children, cart = [] }) {
  const [open, setOpen] = useState(false)
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  return (
    <div className="showroom">
      <header className="sr-header">
        <div className="sr-header-inner">
          <Link to="/showroom" className="sr-logo" onClick={() => setOpen(false)}>
            <svg viewBox="0 0 32 32" aria-hidden="true">
              <rect x="6" y="3" width="20" height="26" rx="1" fill="none" stroke="currentColor" strokeWidth="2.4" />
              <circle cx="21" cy="17" r="1.4" fill="currentColor" />
            </svg>
            Straits Door
          </Link>

          <nav className={`sr-nav ${open ? 'open' : ''}`}>
            {navItems.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} onClick={() => setOpen(false)}
                className={({ isActive }) => (isActive ? 'active' : '')}>
                {n.label}
              </NavLink>
            ))}
          </nav>

          <div className="sr-actions">
            <Link to="/showroom/shop" className="sr-cart-btn">
              <span>Cart</span>
              {cartCount > 0 && <span className="sr-cart-count">{cartCount}</span>}
            </Link>
            <a href={company.phoneHref} className="sr-cart-btn" style={{ background: 'var(--ink)', color: 'white', borderColor: 'var(--ink)' }}>
              Call
            </a>
            <button className="sr-menu-btn" onClick={() => setOpen((o) => !o)}>
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      <main className="sr-main">{children}</main>

      <footer className="sr-footer">
        <div className="sr-footer-inner">
          <div>
            <div className="sr-logo" style={{ color: 'white' }}>
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <rect x="6" y="3" width="20" height="26" rx="1" fill="none" stroke="currentColor" strokeWidth="2.4" />
                <circle cx="21" cy="17" r="1.4" fill="currentColor" />
              </svg>
              Straits Door
            </div>
            <p style={{ marginTop: 16, maxWidth: 360, lineHeight: 1.65 }}>
              Pittsburgh’s door company since 1958. Three generations, one phone number, every door we can think of.
            </p>
          </div>
          <div>
            <h4>Shop</h4>
            <ul>
              <li><Link to="/showroom/configurator">Build a Door</Link></li>
              <li><Link to="/showroom/interior">Interior Doors</Link></li>
              <li><Link to="/showroom/exterior">Exterior Doors</Link></li>
              <li><Link to="/showroom/shop">Hardware</Link></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/showroom/about">About</Link></li>
              <li><Link to="/showroom/contact">Contact</Link></li>
              <li><Link to="/">← All mockups</Link></li>
            </ul>
          </div>
          <div>
            <h4>Visit</h4>
            <ul>
              <li>{company.address.street}</li>
              <li>{company.address.city}, {company.address.state} {company.address.zip}</li>
              <li><a href={company.phoneHref}>{company.phone}</a></li>
            </ul>
          </div>
        </div>
        <div className="sr-footer-bottom">
          <span>© {new Date().getFullYear()} Straits Door Company</span>
          <span>Concept B · Interactive Showroom</span>
        </div>
      </footer>
    </div>
  )
}
