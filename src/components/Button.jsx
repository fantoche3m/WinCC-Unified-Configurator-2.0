const base = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  gap: 8, border: 'none', borderRadius: 8, cursor: 'pointer',
  fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '15px',
  transition: 'all 0.18s', minHeight: 46, padding: '0 24px',
  letterSpacing: '0.01em',
}

export function PrimaryButton({ children, onClick, disabled }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{
      ...base,
      background: disabled ? 'rgba(0,153,153,0.2)' : 'var(--accent)',
      color: disabled ? 'rgba(255,255,255,0.3)' : '#fff',
      cursor: disabled ? 'not-allowed' : 'pointer',
      boxShadow: disabled ? 'none' : '0 2px 16px rgba(0,153,153,0.3)',
    }}
    onMouseEnter={e => { if (!disabled) e.currentTarget.style.background = 'var(--accent-bright)' }}
    onMouseLeave={e => { if (!disabled) e.currentTarget.style.background = 'var(--accent)' }}
    >
      {children}
    </button>
  )
}

export function SecondaryButton({ children, onClick }) {
  return (
    <button onClick={onClick} style={{
      ...base,
      background: 'transparent',
      color: 'var(--text-secondary)',
      border: '1px solid var(--border)',
    }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = 'var(--text-primary)' }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)' }}
    >
      {children}
    </button>
  )
}
