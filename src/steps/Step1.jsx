import OptionCard from '../components/OptionCard'
import Tooltip from '../components/Tooltip'
import { PrimaryButton } from '../components/Button'

const options = [
  {
    id: 'eng',
    label: 'Apenas licenças de Engenharia',
    desc: 'Configuração e programação de projetos WinCC Unified',
    tooltip: 'A licença de engenharia (ES — Engineering System) é utilizada no computador do engenheiro/programador para desenvolver, configurar e programar projetos WinCC Unified. Ela não executa o projeto em produção.',
    icon: '⚙️',
  },
  {
    id: 'eng_rt',
    label: 'Engenharia + Runtime',
    desc: 'Pacote completo: desenvolvimento e execução em produção',
    tooltip: 'Além da licença de engenharia, o Runtime (RT) é a licença instalada no servidor ou PC industrial que hospeda e executa o projeto desenvolvido — é o que roda em produção na planta.',
    icon: '🖥️',
  },
]

export default function Step1({ state, setState, onNext }) {
  return (
    <div className="animate-in">
      <p style={{ fontSize: '15px', color: 'var(--text-secondary)', marginBottom: '1.75rem', lineHeight: 1.65 }}>
        Selecione o tipo de licença que você deseja configurar para o seu projeto WinCC Unified V21.
      </p>

      {options.map(opt => (
        <OptionCard key={opt.id} selected={state.configType === opt.id} onClick={() => setState(s => ({ ...s, configType: opt.id }))}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
            <span style={{ fontSize: 22, lineHeight: 1, marginTop: 1 }}>{opt.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--font-display)', letterSpacing: '0.01em' }}>
                  {opt.label}
                </span>
                <Tooltip text={opt.tooltip} />
              </div>
              <span style={{ display: 'block', fontSize: '13px', color: 'var(--text-secondary)', marginTop: 4 }}>
                {opt.desc}
              </span>
            </div>
          </div>
        </OptionCard>
      ))}

      <div style={{ marginTop: '2rem' }}>
        <PrimaryButton onClick={onNext} disabled={!state.configType}>
          Próximo →
        </PrimaryButton>
      </div>
    </div>
  )
}
