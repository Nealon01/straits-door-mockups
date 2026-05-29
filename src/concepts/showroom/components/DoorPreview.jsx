/**
 * SVG door that responds to configurator state.
 * style: 'panel-6' | 'panel-2' | 'glass-half' | 'glass-full' | 'flush'
 * material color comes from the material/finish swatches
 */
export default function DoorPreview({ style, materialColor, hardwareFinish }) {
  // Panel rect positions for the 6-panel layout
  const panels6 = [
    { x: 24, y: 30, w: 52, h: 60 },
    { x: 84, y: 30, w: 52, h: 60 },
    { x: 24, y: 100, w: 52, h: 60 },
    { x: 84, y: 100, w: 52, h: 60 },
    { x: 24, y: 170, w: 52, h: 60 },
    { x: 84, y: 170, w: 52, h: 60 },
  ]

  const panels2 = [
    { x: 24, y: 30, w: 112, h: 100 },
    { x: 24, y: 140, w: 112, h: 100 },
  ]

  const knobColor = hardwareFinish

  return (
    <svg viewBox="0 0 160 280" width="100%" style={{ maxHeight: 480, filter: 'drop-shadow(0 16px 32px rgba(0,0,0,0.18))' }}>
      <defs>
        <linearGradient id="doorGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={materialColor} />
          <stop offset="50%" stopColor={shade(materialColor, -10)} />
          <stop offset="100%" stopColor={shade(materialColor, -20)} />
        </linearGradient>
        <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E8F1F5" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#C8D7DE" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="knobGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={knobColor} />
          <stop offset="100%" stopColor={shade(knobColor, -25)} />
        </linearGradient>
      </defs>

      {/* Frame */}
      <rect x="6" y="10" width="148" height="265" rx="1" fill={shade(materialColor, -35)} />

      {/* Door slab */}
      <rect x="14" y="18" width="132" height="252" rx="1" fill="url(#doorGrad)" />

      {/* Style variants */}
      {style === 'panel-6' && panels6.map((p, i) => (
        <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} rx="2"
          fill="none" stroke={shade(materialColor, -25)} strokeWidth="1.5" />
      ))}
      {style === 'panel-6' && panels6.map((p, i) => (
        <rect key={`inner-${i}`} x={p.x + 6} y={p.y + 6} width={p.w - 12} height={p.h - 12} rx="1"
          fill={shade(materialColor, -8)} opacity="0.7" />
      ))}

      {style === 'panel-2' && panels2.map((p, i) => (
        <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} rx="2"
          fill="none" stroke={shade(materialColor, -25)} strokeWidth="1.5" />
      ))}
      {style === 'panel-2' && panels2.map((p, i) => (
        <rect key={`inner-${i}`} x={p.x + 8} y={p.y + 8} width={p.w - 16} height={p.h - 16} rx="1"
          fill={shade(materialColor, -8)} opacity="0.7" />
      ))}

      {style === 'glass-half' && (
        <>
          <rect x="24" y="30" width="112" height="100" fill="url(#glassGrad)" stroke={shade(materialColor, -25)} strokeWidth="1.5" />
          <line x1="80" y1="30" x2="80" y2="130" stroke={shade(materialColor, -25)} strokeWidth="1.5" />
          <line x1="24" y1="80" x2="136" y2="80" stroke={shade(materialColor, -25)} strokeWidth="1.5" />
          <rect x="24" y="140" width="112" height="100" rx="2" fill="none" stroke={shade(materialColor, -25)} strokeWidth="1.5" />
          <rect x="32" y="148" width="96" height="84" rx="1" fill={shade(materialColor, -8)} opacity="0.7" />
        </>
      )}

      {style === 'glass-full' && (
        <>
          <rect x="24" y="30" width="112" height="220" fill="url(#glassGrad)" stroke={shade(materialColor, -25)} strokeWidth="1.5" />
          <line x1="80" y1="30" x2="80" y2="250" stroke={shade(materialColor, -25)} strokeWidth="1.5" />
          <line x1="24" y1="85" x2="136" y2="85" stroke={shade(materialColor, -25)} strokeWidth="1.5" />
          <line x1="24" y1="140" x2="136" y2="140" stroke={shade(materialColor, -25)} strokeWidth="1.5" />
          <line x1="24" y1="195" x2="136" y2="195" stroke={shade(materialColor, -25)} strokeWidth="1.5" />
        </>
      )}

      {style === 'flush' && (
        <>
          {/* Subtle vertical grain lines */}
          <line x1="40" y1="18" x2="40" y2="270" stroke={shade(materialColor, -15)} strokeWidth="0.5" opacity="0.5" />
          <line x1="70" y1="18" x2="70" y2="270" stroke={shade(materialColor, -15)} strokeWidth="0.5" opacity="0.5" />
          <line x1="100" y1="18" x2="100" y2="270" stroke={shade(materialColor, -15)} strokeWidth="0.5" opacity="0.5" />
          <line x1="130" y1="18" x2="130" y2="270" stroke={shade(materialColor, -15)} strokeWidth="0.5" opacity="0.5" />
        </>
      )}

      {/* Knob */}
      <circle cx="128" cy="148" r="4" fill="url(#knobGrad)" stroke={shade(knobColor, -40)} strokeWidth="0.5" />
      <circle cx="128" cy="148" r="1.2" fill={shade(knobColor, -30)} />

      {/* Deadbolt */}
      <rect x="125" y="130" width="6" height="4" rx="1" fill="url(#knobGrad)" />

      {/* Hinges */}
      <rect x="14" y="36" width="4" height="14" fill={shade(knobColor, -10)} />
      <rect x="14" y="130" width="4" height="14" fill={shade(knobColor, -10)} />
      <rect x="14" y="234" width="4" height="14" fill={shade(knobColor, -10)} />
    </svg>
  )
}

// Helper to lighten/darken hex colors
function shade(hex, percent) {
  const num = parseInt(hex.replace('#', ''), 16)
  const r = Math.max(0, Math.min(255, (num >> 16) + Math.round(255 * percent / 100)))
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0xff) + Math.round(255 * percent / 100)))
  const b = Math.max(0, Math.min(255, (num & 0xff) + Math.round(255 * percent / 100)))
  return '#' + [r, g, b].map((c) => c.toString(16).padStart(2, '0')).join('')
}
