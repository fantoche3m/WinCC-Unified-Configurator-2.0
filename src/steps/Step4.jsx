import { PrimaryButton, SecondaryButton } from '../components/Button'
import { ES_LICENSES, ES_DEVICE_OPTIONS, SCADA_SIZES } from '../data/licenses'

function getESInfo(state) {
  if (!state.esDevice) return null
  if (state.esDevice === 'scada' && state.scadaSize) {
    return ES_LICENSES[state.scadaSize]
  }
  const opt = ES_DEVICE_OPTIONS.find(o => o.id === state.esDevice)
  return opt ? ES_LICENSES[opt.licenseKey] : null
}

function getESLabel(state) {
  if (state.esDevice === 'scada') {
    const sz = SCADA_SIZES.find(s => s.id === state.scadaSize)
    return sz ? sz.sublabel : ''
  }
  const opt = ES_DEVICE_OPTIONS.find(o => o.id === state.esDevice)
  return opt ? opt.label : ''
}

export default function Step4({ state, setState, onNext, onBack }) {
  const lic = getESInfo(state)
  const setQty = v => setState(s => ({ ...s, esQty: Math.max(1, parseInt(v) || 1) }))
  const qty = state.esQty || 1

  return (
    <div className="animate-in">
      <p style={{ fontSize: '15px', color: 'var(--text-secondary)', marginBottom: '1.75rem', lineHeight: 1.65 }}>
        Informe quantas licenças de engenharia você precisa para este projeto.
      </p>

      {/* License summary card */}
      {lic && (
        <div style={{
          padding: '14px 18px',
          background: 'rgba(0,153,153,0.06)',
          border: '1px solid var(--accent-border)',
          borderRadius: 8,
          marginBottom: 28,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
          flexWrap: 'wrap',
        }}>
          <div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.06em' }}>LICENÇA SELECIONADA</div>
            <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)', marginTop: 3 }}>{lic.name}</div>
          </div>
          <span style={{
            fontFamily: 'monospace', fontSize: '13px',
            background: 'rgba(0,153,153,0.12)', border: '1px solid var(--accent-border)',
            color: 'var(--text-accent)', padding: '4px 12px', borderRadius: 5,
            letterSpacing: '0.04em', whiteSpace: 'nowrap',
          }}>
            {state.delivery === 'osd' ? lic.osd : lic.pen}
          </span>
        </div>
      )}

      {/* Qty input */}
      <div>
        <p style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.07em', marginBottom: 14 }}>
          QUANTIDADE DE LICENÇAS
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button onClick={() => setQty(qty - 1)} style={btnStyle}>−</button>
          <input
            type="number" value={qty} min={1}
            onChange={e => setQty(e.target.value)}
            style={{
              width: 80, height: 46, textAlign: 'center',
              background: 'var(--bg-input)', border: '1px solid var(--accent-border)',
              borderRadius: 8, color: 'var(--text-primary)',
              fontSize: '20px', fontWeight: 700, fontFamily: 'var(--font-body)', outline: 'none',
            }}
          />
          <button onClick={() => setQty(qty + 1)} style={btnStyle}>+</button>
          <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
            {qty === 1 ? 'unidade' : 'unidades'}
          </span>
        </div>
      </div>

      <div style={{ marginTop: '2.5rem', display: 'flex', gap: 10 }}>
        <SecondaryButton onClick={onBack}>← Voltar</SecondaryButton>
        <PrimaryButton onClick={onNext}>Próximo →</PrimaryButton>
      </div>
    </div>
  )
}

const btnStyle = {
  width: 46, height: 46, borderRadius: 8,
  border: '1px solid var(--border)',
  background: 'var(--bg-card)',
  color: 'var(--text-primary)',
  fontSize: '22px', cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  transition: 'all 0.15s', fontFamily: 'var(--font-body)',
}
