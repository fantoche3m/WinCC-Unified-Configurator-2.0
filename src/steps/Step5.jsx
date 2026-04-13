import OptionCard from '../components/OptionCard'
import { PrimaryButton, SecondaryButton } from '../components/Button'

export default function Step5({ state, setState, onNext, onBack }) {
  const sel = v => setState(s => ({ ...s, redundant: v, servers: [] }))

  return (
    <div className="animate-in">
      <p style={{ fontSize: '15px', color: 'var(--text-secondary)', marginBottom: '1.75rem', lineHeight: 1.65 }}>
        A redundância garante alta disponibilidade: dois servidores operam em espelho. Em caso de falha em um, o outro assume automaticamente sem interrupção do processo.
      </p>

      <OptionCard selected={state.redundant === false} onClick={() => sel(false)}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 22 }}>🖥️</span>
          <div>
            <div style={{ fontSize: '16px', fontWeight: 600, fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
              Não — Arquitetura Simples
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: 3 }}>
              Um ou mais servidores independentes, configurados individualmente
            </div>
          </div>
        </div>
      </OptionCard>

      <OptionCard selected={state.redundant === true} onClick={() => sel(true)}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 22 }}>🔄</span>
          <div>
            <div style={{ fontSize: '16px', fontWeight: 600, fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
              Sim — Arquitetura Redundante
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: 3 }}>
              Pares de servidores espelhados. Todas as licenças são duplicadas por par + licença de Redundância
            </div>
          </div>
        </div>
      </OptionCard>

      <div style={{ marginTop: '2rem', display: 'flex', gap: 10 }}>
        <SecondaryButton onClick={onBack}>← Voltar</SecondaryButton>
        <PrimaryButton onClick={onNext} disabled={state.redundant === undefined || state.redundant === null}>
          Próximo →
        </PrimaryButton>
      </div>
    </div>
  )
}
