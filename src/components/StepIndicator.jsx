export default function StepIndicator({ steps, current }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginBottom: 28, flexWrap: 'wrap', rowGap: 8 }}>
      {steps.map((label, i) => {
        const num = i + 1
        const done = num < current
        const active = num === current
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 700,
                fontFamily: 'var(--font-display)',
                background: done ? 'var(--accent)' : active ? 'rgba(0,153,153,0.2)' : 'rgba(255,255,255,0.05)',
                border: active ? '1.5px solid var(--accent)' : done ? 'none' : '1px solid var(--border)',
                color: done ? '#fff' : active ? 'var(--accent)' : 'var(--text-muted)',
                transition: 'all 0.2s',
                flexShrink: 0,
              }}>
                {done ? '✓' : num}
              </div>
              <span style={{
                fontSize: 12, fontWeight: active ? 600 : 400,
                color: active ? 'var(--text-primary)' : done ? 'var(--text-secondary)' : 'var(--text-muted)',
                fontFamily: 'var(--font-body)',
                display: window.innerWidth < 600 ? 'none' : 'inline',
              }}>{label}</span>
            </div>
            {i < steps.length - 1 && (
              <div style={{
                width: 24, height: 1,
                background: done ? 'var(--accent-border)' : 'var(--border)',
                margin: '0 6px',
                transition: 'background 0.2s',
              }} />
            )}
          </div>
        )
      })}
    </div>
  )
}
