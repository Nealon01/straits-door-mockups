import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import DoorPreview from '../components/DoorPreview.jsx'

const styles = [
  { id: 'panel-6', label: '6 Panel', basePrice: 480 },
  { id: 'panel-2', label: '2 Panel', basePrice: 520 },
  { id: 'glass-half', label: 'Half Glass', basePrice: 720 },
  { id: 'glass-full', label: 'Full Glass', basePrice: 890 },
  { id: 'flush', label: 'Flush', basePrice: 380 },
]

const sizes = [
  { id: '30x80', label: '30" × 80"' },
  { id: '32x80', label: '32" × 80"' },
  { id: '36x80', label: '36" × 80"' },
  { id: '36x84', label: '36" × 84"' },
  { id: 'custom', label: 'Custom' },
]

const materials = [
  { id: 'wood-oak', label: 'White Oak', color: '#D4B98C', delta: 240 },
  { id: 'wood-cherry', label: 'Cherry', color: '#9D5A3E', delta: 290 },
  { id: 'wood-walnut', label: 'Walnut', color: '#7A5232', delta: 380 },
  { id: 'wood-mahogany', label: 'Mahogany', color: '#A05A3F', delta: 420 },
  { id: 'paint-white', label: 'Paint Grade', color: '#F0F0F0', delta: 0 },
  { id: 'paint-black', label: 'Black Paint', color: '#1A1A1A', delta: 60 },
  { id: 'fiberglass', label: 'Fiberglass', color: '#8B6843', delta: 180 },
  { id: 'steel', label: 'Steel', color: '#3A3A3A', delta: 0 },
]

const finishes = [
  { id: 'satin-nickel', label: 'Satin Nickel', color: '#B4B4B4' },
  { id: 'polished-chrome', label: 'Polished Chrome', color: '#E0E0E0' },
  { id: 'aged-bronze', label: 'Aged Bronze', color: '#7A5C3F' },
  { id: 'oil-rubbed', label: 'Oil Rubbed', color: '#4A3528' },
  { id: 'matte-black', label: 'Matte Black', color: '#1A1A1A' },
  { id: 'polished-brass', label: 'Polished Brass', color: '#C4A050' },
]

const hardwareTypes = [
  { id: 'knob', label: 'Knob Lockset', delta: 0 },
  { id: 'lever', label: 'Lever Lockset', delta: 20 },
  { id: 'handleset', label: 'Handle Set', delta: 140 },
  { id: 'smart', label: 'Smart Lock', delta: 220 },
]

export default function Configurator() {
  const [style, setStyle] = useState('panel-6')
  const [size, setSize] = useState('36x80')
  const [material, setMaterial] = useState('wood-walnut')
  const [finish, setFinish] = useState('aged-bronze')
  const [hardware, setHardware] = useState('handleset')
  const [submitted, setSubmitted] = useState(false)

  const selectedStyle = styles.find((s) => s.id === style)
  const selectedMaterial = materials.find((m) => m.id === material)
  const selectedFinish = finishes.find((f) => f.id === finish)
  const selectedHardware = hardwareTypes.find((h) => h.id === hardware)

  const price = useMemo(() => {
    return selectedStyle.basePrice + selectedMaterial.delta + selectedHardware.delta + (size === 'custom' ? 120 : 0)
  }, [selectedStyle, selectedMaterial, selectedHardware, size])

  if (submitted) {
    return (
      <section className="sr-section" style={{ textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: 600, margin: '0 auto' }}>
        <span className="sr-pill accent" style={{ margin: '0 auto', marginBottom: 16 }}><span className="dot"></span>Quote requested</span>
        <h1>Got it. Talk soon.</h1>
        <p style={{ marginTop: 16, fontSize: 18, color: 'var(--ink-2)' }}>
          We’ll review your configuration and send you a real quote within the business day. If you need it faster, just call us.
        </p>
        <div style={{ marginTop: 32, padding: 24, background: 'var(--bg-2)', borderRadius: 16, textAlign: 'left' }}>
          <h3 style={{ fontSize: 14, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Your configuration</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: '16px 0 0', display: 'flex', flexDirection: 'column', gap: 8, fontSize: 15 }}>
            <li><strong>Style:</strong> {selectedStyle.label}</li>
            <li><strong>Size:</strong> {sizes.find((s) => s.id === size).label}</li>
            <li><strong>Material:</strong> {selectedMaterial.label}</li>
            <li><strong>Hardware:</strong> {selectedHardware.label}, {selectedFinish.label}</li>
            <li><strong>Estimated price:</strong> ${price.toFixed(2)} (final quote may vary)</li>
          </ul>
        </div>
        <div style={{ marginTop: 32, display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button onClick={() => setSubmitted(false)} className="sr-btn outline">Edit configuration</button>
          <Link to="/showroom" className="sr-btn">Back to home</Link>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="sr-section-tight">
        <Link to="/showroom" style={{ fontSize: 13, color: 'var(--ink-3)', textDecoration: 'none', display: 'inline-block', marginBottom: 24 }}>
          ← Back home
        </Link>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <span className="sr-pill accent"><span className="dot"></span>Live preview</span>
            <h1 style={{ marginTop: 12, fontSize: 'clamp(32px, 4vw, 48px)' }}>Build your door.</h1>
            <p style={{ marginTop: 8, color: 'var(--ink-2)', maxWidth: 600 }}>
              Pick a style, material, finish, and hardware — see it update live. Estimate is good for 30 days.
            </p>
          </div>
        </div>
      </section>

      <section className="sr-section-tight" style={{ paddingTop: 0 }}>
        <div className="sr-config">
          <div className="sr-config-preview">
            <DoorPreview style={style} materialColor={selectedMaterial.color} hardwareFinish={selectedFinish.color} />
            <div style={{ position: 'absolute', top: 24, left: 24, display: 'flex', gap: 8, flexWrap: 'wrap', maxWidth: 'calc(100% - 48px)' }}>
              <span className="sr-pill" style={{ background: 'white' }}>{selectedStyle.label}</span>
              <span className="sr-pill" style={{ background: 'white' }}>{selectedMaterial.label}</span>
              <span className="sr-pill" style={{ background: 'white' }}>{selectedFinish.label}</span>
            </div>
            <div style={{ position: 'absolute', bottom: 24, right: 24, background: 'white', padding: '14px 20px', borderRadius: 12, boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }}>
              <div className="mono" style={{ color: 'var(--ink-3)' }}>Estimated</div>
              <div style={{ fontSize: 28, fontWeight: 600, marginTop: 2 }}>${price}</div>
            </div>
          </div>

          <aside className="sr-config-panel">
            <div className="sr-config-step">
              <h4>01 · Style</h4>
              <div className="sr-option-grid">
                {styles.map((s) => (
                  <button key={s.id} className={`sr-option ${style === s.id ? 'selected' : ''}`} onClick={() => setStyle(s.id)}>
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="sr-config-step">
              <h4>02 · Size</h4>
              <div className="sr-option-grid">
                {sizes.map((s) => (
                  <button key={s.id} className={`sr-option ${size === s.id ? 'selected' : ''}`} onClick={() => setSize(s.id)}>
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="sr-config-step">
              <h4>03 · Material</h4>
              <div className="sr-swatch-row">
                {materials.map((m) => (
                  <button
                    key={m.id}
                    className={`sr-swatch ${material === m.id ? 'selected' : ''}`}
                    style={{ background: m.color }}
                    onClick={() => setMaterial(m.id)}
                    title={m.label}
                    aria-label={m.label}
                  />
                ))}
              </div>
              <p style={{ marginTop: 8, fontSize: 12.5, color: 'var(--ink-3)' }}>
                {selectedMaterial.label} {selectedMaterial.delta ? `· +$${selectedMaterial.delta}` : '· included'}
              </p>
            </div>

            <div className="sr-config-step">
              <h4>04 · Hardware</h4>
              <div className="sr-option-grid">
                {hardwareTypes.map((h) => (
                  <button key={h.id} className={`sr-option ${hardware === h.id ? 'selected' : ''}`} onClick={() => setHardware(h.id)}>
                    {h.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="sr-config-step">
              <h4>05 · Finish</h4>
              <div className="sr-swatch-row">
                {finishes.map((f) => (
                  <button
                    key={f.id}
                    className={`sr-swatch ${finish === f.id ? 'selected' : ''}`}
                    style={{ background: f.color }}
                    onClick={() => setFinish(f.id)}
                    title={f.label}
                    aria-label={f.label}
                  />
                ))}
              </div>
              <p style={{ marginTop: 8, fontSize: 12.5, color: 'var(--ink-3)' }}>{selectedFinish.label}</p>
            </div>

            <button onClick={() => setSubmitted(true)} className="sr-btn accent" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}>
              Request quote · ${price}
            </button>
            <p style={{ fontSize: 11.5, color: 'var(--ink-3)', textAlign: 'center' }}>
              No payment yet. We confirm pricing and lead time first.
            </p>
          </aside>
        </div>
      </section>
    </>
  )
}
