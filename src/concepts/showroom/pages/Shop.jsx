import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { sampleHardware, brands } from '../../../data.js'

// Inline SVG icons for hardware (just decorative — keeps the file self-contained)
const productSvg = {
  'handleset-bronze': (
    <svg viewBox="0 0 100 100" style={{ width: '60%' }}>
      <rect x="42" y="18" width="16" height="64" rx="2" fill="#7A5C3F" />
      <rect x="32" y="38" width="36" height="14" rx="3" fill="#7A5C3F" />
      <circle cx="50" cy="45" r="3" fill="#3A2418" />
    </svg>
  ),
  'knob-nickel': (
    <svg viewBox="0 0 100 100" style={{ width: '55%' }}>
      <circle cx="50" cy="50" r="20" fill="#B4B4B4" />
      <circle cx="50" cy="50" r="12" fill="#D8D8D8" />
      <rect x="46" y="30" width="8" height="40" fill="#B4B4B4" />
    </svg>
  ),
  'knob-emtek': (
    <svg viewBox="0 0 100 100" style={{ width: '55%' }}>
      <circle cx="50" cy="50" r="22" fill="#C8C8C8" />
      <circle cx="50" cy="50" r="14" fill="#B4B4B4" />
      <circle cx="50" cy="50" r="5" fill="#888" />
    </svg>
  ),
  'deadbolt-bronze': (
    <svg viewBox="0 0 100 100" style={{ width: '55%' }}>
      <circle cx="50" cy="50" r="22" fill="#7A5C3F" />
      <rect x="40" y="45" width="20" height="10" rx="2" fill="#3A2418" />
    </svg>
  ),
  'handleset-oilrubbed': (
    <svg viewBox="0 0 100 100" style={{ width: '60%' }}>
      <rect x="42" y="18" width="16" height="64" rx="2" fill="#4A3528" />
      <rect x="30" y="40" width="40" height="12" rx="3" fill="#4A3528" />
    </svg>
  ),
  'smartlock-black': (
    <svg viewBox="0 0 100 100" style={{ width: '60%' }}>
      <rect x="35" y="25" width="30" height="50" rx="4" fill="#1A1A1A" />
      <rect x="40" y="35" width="20" height="14" rx="2" fill="#333" />
      <circle cx="50" cy="62" r="3" fill="#10B981" />
    </svg>
  ),
  'pull-chrome': (
    <svg viewBox="0 0 100 100" style={{ width: '60%' }}>
      <rect x="20" y="46" width="60" height="8" rx="4" fill="#E0E0E0" />
      <rect x="20" y="46" width="60" height="3" rx="1.5" fill="#FFFFFF" />
    </svg>
  ),
  'hinge-nickel': (
    <svg viewBox="0 0 100 100" style={{ width: '55%' }}>
      <rect x="32" y="28" width="14" height="44" fill="#B4B4B4" />
      <rect x="54" y="28" width="14" height="44" fill="#B4B4B4" />
      <rect x="46" y="28" width="8" height="44" fill="#888" />
    </svg>
  ),
}

const categories = [...new Set(sampleHardware.map((p) => p.category))]
const brandList = ['Schlage', 'Emtek']
const finishList = [...new Set(sampleHardware.map((p) => p.finish))]

export default function Shop({ cart, setCart }) {
  const [activeCategories, setActiveCategories] = useState(new Set())
  const [activeBrands, setActiveBrands] = useState(new Set())
  const [activeFinishes, setActiveFinishes] = useState(new Set())
  const [sort, setSort] = useState('featured')

  const filtered = useMemo(() => {
    let items = sampleHardware
    if (activeCategories.size) items = items.filter((p) => activeCategories.has(p.category))
    if (activeBrands.size) items = items.filter((p) => activeBrands.has(p.brand))
    if (activeFinishes.size) items = items.filter((p) => activeFinishes.has(p.finish))
    if (sort === 'price-asc') items = [...items].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') items = [...items].sort((a, b) => b.price - a.price)
    if (sort === 'name') items = [...items].sort((a, b) => a.name.localeCompare(b.name))
    return items
  }, [activeCategories, activeBrands, activeFinishes, sort])

  function toggle(set, setter, value) {
    const next = new Set(set)
    if (next.has(value)) next.delete(value)
    else next.add(value)
    setter(next)
  }

  function addToCart(product) {
    const existing = cart.find((c) => c.id === product.id)
    if (existing) {
      setCart(cart.map((c) => (c.id === product.id ? { ...c, qty: c.qty + 1 } : c)))
    } else {
      setCart([...cart, { ...product, qty: 1 }])
    }
  }

  function inCart(id) {
    return cart.some((c) => c.id === id)
  }

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  function countByCategory(category) {
    return sampleHardware.filter((p) => p.category === category).length
  }

  function countByBrand(brand) {
    return sampleHardware.filter((p) => p.brand === brand).length
  }

  return (
    <>
      <section className="sr-section-tight">
        <Link to="/showroom" style={{ fontSize: 13, color: 'var(--ink-3)', textDecoration: 'none', display: 'inline-block', marginBottom: 16 }}>
          ← Back home
        </Link>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <span className="sr-pill"><span className="dot"></span>Ships next-day · Schlage & Emtek</span>
            <h1 style={{ marginTop: 12, fontSize: 'clamp(32px, 4vw, 48px)' }}>Shop hardware.</h1>
            <p style={{ marginTop: 8, color: 'var(--ink-2)' }}>
              {sampleHardware.length} items shown — the showroom carries 180+. Don’t see it? Call us.
            </p>
          </div>
        </div>
      </section>

      <section className="sr-section-tight" style={{ paddingTop: 0 }}>
        <div className="sr-shop">
          <aside>
            <div className="sr-filter-group">
              <h4>Category</h4>
              {categories.map((c) => (
                <label key={c} className="sr-filter-check">
                  <input type="checkbox" checked={activeCategories.has(c)} onChange={() => toggle(activeCategories, setActiveCategories, c)} />
                  {c}
                  <span className="count">{countByCategory(c)}</span>
                </label>
              ))}
            </div>
            <div className="sr-filter-group">
              <h4>Brand</h4>
              {brandList.map((b) => (
                <label key={b} className="sr-filter-check">
                  <input type="checkbox" checked={activeBrands.has(b)} onChange={() => toggle(activeBrands, setActiveBrands, b)} />
                  {b}
                  <span className="count">{countByBrand(b)}</span>
                </label>
              ))}
            </div>
            <div className="sr-filter-group">
              <h4>Finish</h4>
              {finishList.map((f) => (
                <label key={f} className="sr-filter-check">
                  <input type="checkbox" checked={activeFinishes.has(f)} onChange={() => toggle(activeFinishes, setActiveFinishes, f)} />
                  {f}
                </label>
              ))}
            </div>
            {(activeCategories.size + activeBrands.size + activeFinishes.size) > 0 && (
              <button onClick={() => { setActiveCategories(new Set()); setActiveBrands(new Set()); setActiveFinishes(new Set()) }}
                className="sr-btn outline" style={{ marginTop: 16, width: '100%', justifyContent: 'center', fontSize: 13 }}>
                Clear filters
              </button>
            )}

            {cartCount > 0 && (
              <div style={{ marginTop: 32, padding: 18, background: 'var(--ink)', color: 'white', borderRadius: 14 }}>
                <h4 style={{ color: 'white', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 }}>Your cart · {cartCount}</h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {cart.map((item) => (
                    <li key={item.id} style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.qty}× {item.name.split(' ').slice(0, 3).join(' ')}…</span>
                      <span className="mono" style={{ color: 'rgba(255,255,255,0.6)' }}>${(item.price * item.qty).toFixed(2)}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.15)', fontSize: 14, fontWeight: 600 }}>
                  <span>Subtotal</span>
                  <span className="mono" style={{ fontSize: 14, fontWeight: 600 }}>${cartTotal.toFixed(2)}</span>
                </div>
                <button className="sr-btn accent" style={{ width: '100%', justifyContent: 'center', marginTop: 14, fontSize: 13 }}>Checkout →</button>
              </div>
            )}
          </aside>

          <div>
            <div className="sr-toolbar">
              <span>{filtered.length} item{filtered.length !== 1 ? 's' : ''}</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="price-asc">Price · Low to High</option>
                <option value="price-desc">Price · High to Low</option>
                <option value="name">Name A–Z</option>
              </select>
            </div>

            {filtered.length === 0 ? (
              <div style={{ padding: '80px 20px', textAlign: 'center', background: 'var(--bg-2)', borderRadius: 16 }}>
                <p style={{ fontSize: 16, color: 'var(--ink-2)' }}>No items match those filters.</p>
                <button onClick={() => { setActiveCategories(new Set()); setActiveBrands(new Set()); setActiveFinishes(new Set()) }}
                  className="sr-btn" style={{ marginTop: 16 }}>Clear filters</button>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
                {filtered.map((p) => (
                  <article key={p.id} className="sr-product">
                    <div className="sr-product-img">{productSvg[p.img]}</div>
                    <div className="sr-product-body">
                      <span className="sr-product-brand">{p.brand}</span>
                      <span className="sr-product-name">{p.name}</span>
                      <span className="sr-product-meta">{p.finish} · {p.category}</span>
                      <div className="sr-product-bottom">
                        <span className="sr-product-price">${p.price.toFixed(2)}</span>
                        <button onClick={() => addToCart(p)} className={`sr-product-add ${inCart(p.id) ? 'added' : ''}`}>
                          {inCart(p.id) ? '✓ Added' : 'Add'}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            <div style={{ marginTop: 48, padding: '32px 28px', background: 'var(--bg-2)', borderRadius: 16, border: '1px dashed var(--line-2)' }}>
              <span className="sr-pill"><span className="dot"></span>Shopify-ready</span>
              <h3 style={{ marginTop: 12 }}>This shop is wired for Shopify Storefront API.</h3>
              <p style={{ marginTop: 8, color: 'var(--ink-2)', fontSize: 14.5, lineHeight: 1.55, maxWidth: 640 }}>
                Filters, cart, sort — all the front-end logic is in place. Drop in a Shopify access token and the same components fetch real products. Checkout hands off to Shopify Hosted. No store rebuild needed.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
