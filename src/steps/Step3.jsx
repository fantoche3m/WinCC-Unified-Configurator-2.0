import OptionCard from '../components/OptionCard'
import Tooltip from '../components/Tooltip'
import { PrimaryButton, SecondaryButton } from '../components/Button'
import { ES_DEVICE_OPTIONS, SCADA_SIZES } from '../data/licenses'

export default function Step3({ state, setState, onNext, onBack }) {
  const selDevice = (id) => setState(s => ({ ...s, esDevice: id, scadaSize: null }))
  const selSize = (id) => setState(s => ({ ...s, scadaSize: id }))

  const canProceed = state.esDevice && (state.esDevice !== 'scada' || state.scadaSize)

  return (
    <div className="animate-in">
      <p style={{ fontSize: '15px', color: 'var(--text-secondary)', marginBottom: '1.75rem', lineHeight: 1.65 }}>
        Selecione o tipo de licença de engenharia. Cada opção determina quais dispositivos você poderá programar.
      </p>

      {ES_DEVICE_OPTIONS.map(opt => (
        <OptionCard key={opt.id} selected={state.esDevice === opt.id} onClick={() => selDevice(opt.id)}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--font-display)', letterSpacing: '0.01em' }}>
                  {opt.label}
                </span>
                <Tooltip text={opt.tooltip} />
              </div>
              <span style={{ display: 'block', fontSize: '13px', color: 'var(--text-secondary)', marginTop: 4 }}>
                {opt.description}
              </span>
            </div>
          </div>
        </OptionCard>
      ))}

      {/* SCADA size sub-selector */}
      {state.esDevice === 'scada' && (
        <div className="animate-in" style={{
          marginTop: 4, marginBottom: 4,
          padding: '18px 18px',
          border: '1px solid var(--accent-border)',
          borderRadius: 'var(--radius)',
          background: 'rgba(0,153,153,0.04)',
        }}>
          <p style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-accent)', letterSpacing: '0.07em', marginBottom: 14, fontFamily: 'var(--font-body)' }}>
            TAMANHO DO SISTEMA
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {SCADA_SIZES.map(sz => (
              <div
                key={sz.id}
                onClick={() => selSize(sz.id)}
                style={{
                  padding: '14px 12px',
                  border: state.scadaSize === sz.id ? '1.5px solid var(--border-selected)' : '1px solid var(--border)',
                  borderRadius: 8,
                  cursor: 'pointer',
                  background: state.scadaSize === sz.id ? 'rgba(0,153,153,0.1)' : 'var(--bg-card)',
                  transition: 'all 0.18s',
                  textAlign: 'center',
                  boxShadow: state.scadaSize === sz.id ? 'var(--shadow-selected)' : 'none',
                }}
              >
                <div style={{ fontSize: '16px', fontWeight: 700, color: state.scadaSize === sz.id ? 'var(--accent)' : 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
                  {sz.label}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: 4 }}>{sz.sublabel}</div>
                <div style={{ marginTop: 8, display: 'flex', justifyContent: 'center' }}>
                  <Tooltip text={sz.tooltip} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ marginTop: '2rem', display: 'flex', gap: 10 }}>
        <SecondaryButton onClick={onBack}>← Voltar</SecondaryButton>
        <PrimaryButton onClick={onNext} disabled={!canProceed}>Próximo →</PrimaryButton>
      </div>
    </div>
  )
}
