
import logo from '../assets/LOGO_SIEMENS.png';

export default function Hero() {
  return (
    <div style={{
      background: 'var(--bg-hero)',
      borderRight: '1px solid var(--border)',
      padding: '48px 36px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      height: '100vh',
      overflow: 'hidden',
    }}>
      {/* Decorative background */}
      <div style={{
        position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0,
      }}>
        <div style={{
          position: 'absolute', top: -60, right: -80,
          width: 280, height: 280, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,153,153,0.08) 0%, transparent 70%)',
        }} />
        <div style={{
          position: 'absolute', bottom: 40, left: -40,
          width: 200, height: 200, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,153,153,0.05) 0%, transparent 70%)',
        }} />
        {/* Grid lines */}
        <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.04 }}>
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#009999" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Logo */}
        <div style={{ marginBottom: 40 }}>
          <img src={logo} alt="Siemens" style={{ width: 250, height: 'auto' }} />
          <div style={{
            width: 36, height: 2,
            background: 'linear-gradient(90deg, var(--accent), transparent)',
            marginTop: 8,
          }} />
        </div>

        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '26px',
          fontWeight: 700,
          color: 'var(--text-primary)',
          lineHeight: 1.25,
          letterSpacing: '-0.01em',
          marginBottom: 14,
        }}>
          WinCC Unified<br />
          <span style={{ color: 'var(--accent)' }}>V21</span>
        </h1>

        <p style={{
          fontSize: '14px',
          color: 'var(--text-secondary)',
          lineHeight: 1.65,
          maxWidth: 220,
        }}>
          Configurador inteligente de licenças. Especifique seu projeto passo a passo e exporte a lista de MLFBs pronta para pedido.
        </p>
      </div>

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{
          padding: '14px 16px',
          background: 'rgba(0,153,153,0.06)',
          border: '1px solid var(--accent-border)',
          borderRadius: 8,
          fontSize: '12px',
          color: 'var(--text-muted)',
          lineHeight: 1.6,
        }}>
          <span style={{ color: 'var(--accent)', fontWeight: 600, display: 'block', marginBottom: 4 }}>
            License Configurator
          </span>
          Baseado na lista oficial de MLFBs SIEMENS WinCC Unified V21
        </div>
        <div style={{
          padding: '10px 14px', borderRadius: 8,
          background: 'rgba(251,191,36,0.05)', border: '1px solid rgba(251,191,36,0.2)',
          fontSize: '11px', color: 'rgba(251,191,36,0.8)', lineHeight: 1.55,
        }}>
          Esta não é uma ferramenta oficial SIEMENS. A ferramenta oficial é o{' '}
          <a
            href="https://www.siemens.com/en-us/products/tia/selection-tool/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'rgba(0,204,204,0.9)', fontWeight: 600 }}
          >
            TIA Selection Tool
          </a>.
        </div>
      </div>
    </div>
  )
}
