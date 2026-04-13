export default function OptionCard({ children, selected, onClick, disabled, badge }) {
  return (
    <div
      onClick={!disabled ? onClick : undefined}
      style={{
        position: 'relative',
        padding: '16px 18px',
        borderRadius: 'var(--radius)',
        border: selected ? '1.5px solid var(--border-selected)' : '1px solid var(--border)',
        background: selected ? 'var(--bg-selected)' : 'var(--bg-card)',
        cursor: disabled ? 'default' : 'pointer',
        transition: 'all 0.18s',
        marginBottom: 10,
        boxShadow: selected ? 'var(--shadow-selected)' : 'var(--shadow-card)',
        opacity: disabled ? 0.45 : 1,
      }}
      onMouseEnter={e => { if (!disabled && !selected) e.currentTarget.style.borderColor = 'rgba(0,153,153,0.3)' }}
      onMouseLeave={e => { if (!disabled && !selected) e.currentTarget.style.borderColor = 'var(--border)' }}
    >
      {badge && (
        <span style={{
          position: 'absolute', top: 12, right: 14,
          fontSize: '11px', fontWeight: 600,
          background: 'rgba(255,255,255,0.06)',
          color: 'var(--text-muted)',
          padding: '2px 8px', borderRadius: 20,
          letterSpacing: '0.04em',
        }}>{badge}</span>
      )}
      {selected && (
        <span style={{
          position: 'absolute', top: 12, right: 14,
          width: 18, height: 18, borderRadius: '50%',
          background: 'var(--accent)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 11, color: '#fff', fontWeight: 700,
        }}>✓</span>
      )}
      {children}
    </div>
  )
}
