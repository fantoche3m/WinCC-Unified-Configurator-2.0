import { useState } from 'react'

export default function Tooltip({ text }) {
  const [open, setOpen] = useState(false)
  return (
    <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
      <button
        type="button"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen(v => !v)}
        aria-label="Mais informações"
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: 'var(--accent)', fontSize: '15px', lineHeight: 1,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          width: 22, height: 22, borderRadius: '50%',
          transition: 'color 0.15s',
          flexShrink: 0,
        }}
      >ⓘ</button>
      {open && (
        <span style={{
          position: 'absolute', left: '26px', top: '50%', transform: 'translateY(-50%)',
          background: '#1e2326',
          border: '1px solid var(--accent-border)',
          borderRadius: 8, padding: '10px 14px',
          fontSize: '13px', color: 'var(--text-secondary)',
          lineHeight: 1.55, width: 260, zIndex: 100,
          boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
          pointerEvents: 'none',
          animation: 'fadeIn 0.15s ease',
        }}>
          {text}
        </span>
      )}
    </span>
  )
}
