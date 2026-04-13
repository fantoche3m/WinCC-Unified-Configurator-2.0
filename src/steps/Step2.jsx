import { PrimaryButton, SecondaryButton } from '../components/Button'

const options = [
  {
    id: 'osd',
    label: 'OSD — Download',
    sublabel: 'Online Software Delivery',
    desc: 'A licença é entregue digitalmente por e-mail.',
    badge: '⚡ Entrega mais rápida',
    badgeColor: 'var(--accent)',
    icon: '📧',
  },
  {
    id: 'pen',
    label: 'Pen Drive',
    sublabel: 'Mídia física',
    desc: 'Mídia física enviada com a licença gravada.',
    badge: 'Envio físico',
    badgeColor: 'var(--text-muted)',
    icon: '💾',
  },
]

export default function Step2({ state, setState, onNext, onBack }) {
  const sel = (v) => setState(s => ({ ...s, delivery: v }))
  return (
    <div className="animate-in">
      <p style={{ fontSize: '15px', color: 'var(--text-secondary)', marginBottom: '1.75rem', lineHeight: 1.65 }}>
        Escolha como deseja receber suas licenças. Essa escolha se aplica a <strong style={{ color: 'var(--text-primary)' }}>todas</strong> as licenças do projeto.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {options.map(opt => (
          <div
            key={opt.id}
            onClick={() => sel(opt.id)}
            style={{
              padding: '20px 18px',
              borderRadius: 'var(--radius)',
              border: state.delivery === opt.id ? '1.5px solid var(--border-selected)' : '1px solid var(--border)',
              background: state.delivery === opt.id ? 'var(--bg-selected)' : 'var(--bg-card)',
              cursor: 'pointer',
              transition: 'all 0.18s',
              boxShadow: state.delivery === opt.id ? 'var(--shadow-selected)' : 'var(--shadow-card)',
            }}
            onMouseEnter={e => { if (state.delivery !== opt.id) e.currentTarget.style.borderColor = 'rgba(0,153,153,0.3)' }}
            onMouseLeave={e => { if (state.delivery !== opt.id) e.currentTarget.style.borderColor = 'var(--border)' }}
          >
            <div style={{ fontSize: 28, marginBottom: 10 }}>{opt.icon}</div>
            <div style={{ fontSize: '17px', fontWeight: 700, fontFamily: 'var(--font-display)', color: state.delivery === opt.id ? 'var(--text-accent)' : 'var(--text-primary)', letterSpacing: '0.02em' }}>
              {opt.label}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: 2 }}>{opt.sublabel}</div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: 8, lineHeight: 1.5 }}>{opt.desc}</div>
            <div style={{ fontSize: '12px', fontWeight: 600, color: opt.badgeColor, marginTop: 10 }}>{opt.badge}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '2rem', display: 'flex', gap: 10 }}>
        <SecondaryButton onClick={onBack}>← Voltar</SecondaryButton>
        <PrimaryButton onClick={onNext} disabled={!state.delivery}>Próximo →</PrimaryButton>
      </div>
    </div>
  )
}
