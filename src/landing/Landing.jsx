import { Link } from 'react-router-dom'
import styles from './Landing.module.css'

const concepts = [
  {
    slug: 'heritage',
    label: 'A',
    name: 'Editorial Heritage',
    pitch: 'Premium, magazine-style. Warm neutrals, serif headlines, big editorial photography. The 65-year family story takes center stage.',
    vibe: 'Aesop × Architectural Digest',
    palette: ['#F5F0E8', '#E8DCC9', '#A88863', '#3D2E1F'],
    href: '/heritage',
  },
  {
    slug: 'showroom',
    label: 'B',
    name: 'Interactive Showroom',
    pitch: 'App-like with a live door configurator (style → material → finish → hardware) and a Shopify-ready hardware shop. Clean, modern, tool-driven.',
    vibe: 'Tesla configurator × Shopify',
    palette: ['#FFFFFF', '#F5F5F5', '#0A0A0A', '#E85D1F'],
    href: '/showroom',
  },
  {
    slug: 'industrial',
    label: 'C',
    name: 'Industrial Local',
    pitch: 'Bold Pittsburgh pride. Steel and brass, oversized typography, photos of the actual shop. Trade-friendly, no-nonsense, builds trust fast.',
    vibe: 'Carhartt × craftsman',
    palette: ['#0A0A0A', '#2A2A2A', '#8A6F3C', '#F4C430'],
    href: '/industrial',
  },
]

export default function Landing() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
            <rect x="6" y="3" width="20" height="26" rx="1" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="21" cy="17" r="1.2" fill="currentColor" />
          </svg>
          <span>Straits Door</span>
        </div>
        <span className={styles.tag}>Redesign mockups · v1</span>
      </header>

      <section className={styles.hero}>
        <p className={styles.kicker}>Three concepts. One door company.</p>
        <h1 className={styles.title}>
          Pick a direction.
          <br />
          <span className={styles.titleAccent}>We’ll iterate from there.</span>
        </h1>
        <p className={styles.lede}>
          Three full mockups of straitsdoor.com, each built around a different voice and visual system. Click any concept to explore — all pages are wired up and responsive. Nothing is final; this is a starting point for the conversation.
        </p>
      </section>

      <section className={styles.grid}>
        {concepts.map((c) => (
          <Link key={c.slug} to={c.href} className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardLabel}>Concept {c.label}</span>
              <span className={styles.cardArrow}>→</span>
            </div>
            <h2 className={styles.cardTitle}>{c.name}</h2>
            <p className={styles.cardVibe}>{c.vibe}</p>
            <div className={styles.swatches}>
              {c.palette.map((color) => (
                <span key={color} className={styles.swatch} style={{ background: color }} />
              ))}
            </div>
            <p className={styles.cardPitch}>{c.pitch}</p>
            <div className={styles.cardFoot}>Explore →</div>
          </Link>
        ))}
      </section>

      <section className={styles.notes}>
        <div>
          <h3>What’s in each mockup</h3>
          <ul>
            <li>Home, Interior Doors, Exterior Doors, Hardware, About, Contact</li>
            <li>Real content pulled from the existing site (phone, address, brands, family history)</li>
            <li>Responsive layouts — try resizing your browser</li>
            <li>Instant page transitions (single-page app, no full reloads)</li>
          </ul>
        </div>
        <div>
          <h3>Concept B extras</h3>
          <ul>
            <li>Live door configurator with finish/hardware swaps</li>
            <li>Storefront-style hardware shop with filters and a working cart</li>
            <li>Designed to drop in Shopify Storefront API later — no migration needed</li>
          </ul>
        </div>
        <div>
          <h3>How to give feedback</h3>
          <ul>
            <li>Flag what works and what doesn’t — voice, layout, photos, anything</li>
            <li>Mix-and-match is fine: nav from one, hero from another, etc.</li>
            <li>Round 2 narrows to a single direction and refines</li>
          </ul>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>Mockups by Kanis · For Straits Door Company</span>
        <a href="https://straitsdoor.com" target="_blank" rel="noreferrer">View current site ↗</a>
      </footer>
    </div>
  )
}
