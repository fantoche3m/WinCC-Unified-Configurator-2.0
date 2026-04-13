import { PrimaryButton, SecondaryButton } from '../components/Button'

export default function Step6({ state, setState, onNext, onBack }) {
  const isRedundant = state.redundant
  const count = state.serverCount || 1
  const setCount = v => setState(s => ({ ...s, serverCount: Math.max(1, parseInt(v) || 1), servers: [] }))

  return (
    <div className="animate-in">
      <p style={{ fontSize: '15px', color: 'var(--text-secondary)', marginBottom: '1.75rem', lineHeight: 1.65 }}>
        {isRedundant
          ? 'Cada par é composto por 2 servidores espelhados. Você configura o par uma vez e todas as licenças são automaticamente duplicadas.'
          : 'Cada servidor será configurado individualmente com sua própria licença RT, clientes e opcionais.'}
      </p>

      <div style={{
        padding: '28px 24px',
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        marginBottom: 24,
      }}>
        <p style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.07em', marginBottom: 16 }}>
          {isRedundant ? 'NÚMERO DE PARES REDUNDANTES' : 'NÚMERO DE SERVIDORES'}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={() => setCount(count - 1)} style={btnStyle}>−</button>
          <input
            type="number" value={count} min={1}
            onChange={e => setCount(e.target.value)}
            style={{
              width: 80, height: 46, textAlign: 'center',
              background: 'var(--bg-input)', border: '1px solid var(--accent-border)',
              borderRadius: 8, color: 'var(--text-primary)',
              fontSize: '20px', fontWeight: 700, outline: 'none',
            }}
          />
          <button onClick={() => setCount(count + 1)} style={btnStyle}>+</button>
          <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
            {isRedundant
              ? count === 1 ? 'par redundante' : 'pares redundantes'
              : count === 1 ? 'servidor' : 'servidores'}
          </span>
        </div>

        {isRedundant && (
          <div style={{
            marginTop: 16, padding: '10px 14px',
            background: 'rgba(0,153,153,0.06)', borderRadius: 6,
            fontSize: '13px', color: 'var(--text-secondary)',
          }}>
            💡 Total de servidores físicos: <strong style={{ color: 'var(--text-primary)' }}>{count * 2}</strong>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: 10 }}>
        <SecondaryButton onClick={onBack}>← Voltar</SecondaryButton>
        <PrimaryButton onClick={onNext}>
          Configurar {isRedundant ? 'pares' : 'servidores'} →
        </PrimaryButton>
      </div>
    </div>
  )
}

const btnStyle = {
  width: 46, height: 46, borderRadius: 8,
  border: '1px solid var(--border)', background: 'var(--bg-card)',
  color: 'var(--text-primary)', fontSize: '22px', cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  transition: 'all 0.15s',
}
