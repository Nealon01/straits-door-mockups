# Straits Door — Redesign Mockups

Three different design concepts for the [straitsdoor.com](https://straitsdoor.com) redesign, each with all the major pages from the current site (Home, Interior, Exterior, Hardware, Commercial, About, Contact), plus a landing page that links to all three.

Built with **React 19 + Vite 6 + React Router 7**, served from a single **nginx Docker container**.

## The three concepts

| Concept | Vibe | Best for |
|---------|------|----------|
| **A · Editorial Heritage** | Aesop × Architectural Digest. Warm neutrals, serif headlines, large photography, the 65-year family story. | Aspirational/residential branding; premium positioning. |
| **B · Interactive Showroom** | Tesla configurator × Shopify. Live door builder, working hardware shop with filters and cart. Clean, modern, app-like. | Modernization + e-commerce path. |
| **C · Industrial Local** | Carhartt × craftsman. Bold Pittsburgh pride. Black + yellow + brass. Big confident type, photo-forward, trade-friendly. | Trust-building, contractor-friendly, no-nonsense. |

## Run it

### From the pre-built image (GHCR)

Every push to `main` builds a new image and publishes it to GitHub Container Registry. Pull it anywhere Docker runs:

```bash
docker run -d --name straits-door-mockups -p 8080:80 ghcr.io/nealon01/straits-door-mockups:latest
# → open http://localhost:8080
```

### On unraid

1. **Docker** tab → **Add Container**
2. Fill in:
   - **Name**: `straits-door-mockups`
   - **Repository**: `ghcr.io/nealon01/straits-door-mockups:latest`
   - **Network Type**: Bridge
   - **Port**: Container `80` → Host `8080` (or whatever you want)
3. Apply
4. Browse to `http://<unraid-ip>:8080`

To update after a new push, hit **Force Update** on the container.

### Local Docker (build from source)

```bash
docker compose up -d --build
# → open http://localhost:8080
```

The container is ~50 MB (nginx alpine + the built static assets) and serves all three mockups from a single image.

### Local development (hot reload)

```bash
npm install
npm run dev
# → open http://localhost:5174
```

### Production build (without Docker)

```bash
npm install
npm run build
npm run preview
# → open http://localhost:4173
```

## Routes

- `/` — Landing page with the three concept cards
- `/heritage` — Concept A home, plus `/heritage/interior`, `/exterior`, `/hardware`, `/commercial`, `/about`, `/contact`
- `/showroom` — Concept B home, plus `/configurator`, `/shop`, `/interior`, `/exterior`, `/hardware`, `/about`, `/contact`
- `/industrial` — Concept C home, plus the same six sub-pages

## Architecture

Single Vite app with three sub-routers — keeps the bundle small, the deployment simple, and lets the three concepts share the shared `data.js` (phone number, address, brand list, founder names). Each concept has its own scoped CSS (`heritage.css`, `showroom.css`, `industrial.css`) using namespaced class prefixes so styles never collide.

```
src/
├── data.js                  # shared content: company info, brand lists, etc.
├── App.jsx                  # top-level router
├── main.jsx                 # entry
├── global.css               # reset + base styles
├── landing/                 # the hub page
└── concepts/
    ├── heritage/            # Concept A
    │   ├── HeritageApp.jsx
    │   ├── heritage.css
    │   ├── components/      # Layout, header, footer
    │   └── pages/           # Home, Interior, Exterior, Hardware, Commercial, About, Contact
    ├── showroom/            # Concept B (also has Configurator + Shop)
    └── industrial/          # Concept C
```

## Concept B extras (the configurator + shop)

The configurator (`/showroom/configurator`) is a working interactive demo:
- Pick style → size → material → hardware type → finish
- SVG door preview updates live as you change selections
- Price recalculates per option
- Final step submits a (fake) quote request

The shop (`/showroom/shop`) is also working:
- Filter by category, brand, finish
- Sort by price/name
- Add to cart, see running total
- "Shopify-ready" — all UI state is in place; drop in Shopify Storefront API credentials and the same components fetch real products with no rebuild.

If we go forward with Concept B, the recommended e-commerce path is:
1. Keep the front-end as-is
2. Create a Shopify store, add products
3. Swap the static `sampleHardware` array for Shopify Storefront API calls
4. Checkout hands off to Shopify Hosted (PCI-compliant, no backend to maintain)

## Imagery

All photos are from [Unsplash](https://unsplash.com) (free for commercial use, no attribution required). For round two, real photos of the actual showroom, doors, and family would be a big upgrade — especially for Concept A (story-driven) and Concept C (Pittsburgh pride).

## Responsive

All concepts are responsive — try resizing the browser window to see them adapt. Mobile breakpoints at 540px, 800px, and 980px.

## Performance

- Single Vite production build is ~150 KB gzipped JS + the CSS bundle
- nginx serves static assets with `Cache-Control: public, immutable` for hashed assets
- HTML shell is no-cache so deployments are immediate
- No backend, no database, no API calls — everything is static
- Fonts are loaded from Google Fonts CDN with `display=swap` to avoid render-blocking
