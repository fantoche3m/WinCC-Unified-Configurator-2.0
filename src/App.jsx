import { useState } from 'react'
import Hero from './components/Hero'
import StepIndicator from './components/StepIndicator'
import Step1 from './steps/Step1'
import Step2 from './steps/Step2'
import Step3 from './steps/Step3'
import Step4 from './steps/Step4'
import Step5 from './steps/Step5'
import Step6 from './steps/Step6'
import Step7 from './steps/Step7'
import StepFinal from './steps/StepFinal'

const initialState = {
  configType: null,   // 'eng' | 'eng_rt'
  delivery: null,     // 'osd' | 'pen'
  esDevice: null,     // 'basic' | 'comfort' | 'scada'
  scadaSize: null,    // 'scada_10k' | 'scada_100k' | 'scada_max'
  esQty: 1,
  // RT fields
  redundant: null,    // true | false
  serverCount: 1,
  servers: [],        // [{ rtId, clients, unlimitedClients, optionals: {} }]
}

// Build step labels dynamically
function buildSteps(state) {
  const base = ['Tipo', 'Entrega', 'Dispositivo ES', 'Quantidade ES']
  if (state.configType !== 'eng_rt') return [...base, 'Especificação']
  const srvLabel = state.redundant ? 'Pares' : 'Servidores'
  const srvCount = state.serverCount || 1
  const srvSteps = Array.from({ length: srvCount }, (_, i) =>
    state.redundant ? `Par ${i + 1}` : `Servidor ${i + 1}`
  )
  return [...base, 'Redundância', srvLabel, ...srvSteps, 'Especificação']
}

export default function App() {
  const [state, setState] = useState(initialState)
  const [phase, setPhase] = useState('step1') // step1..step4, redundancy, serverCount, server_N, final

  const reset = () => { setState(initialState); setPhase('step1') }

  const steps = buildSteps(state)

  // Map phase to step number for indicator
  function currentStepNum() {
    const phaseMap = { step1: 1, step2: 2, step3: 3, step4: 4 }
    if (phaseMap[phase]) return phaseMap[phase]
    if (phase === 'redundancy') return 5
    if (phase === 'serverCount') return 6
    if (phase.startsWith('server_')) {
      const idx = parseInt(phase.split('_')[1])
      return 7 + idx
    }
    if (phase === 'final') return steps.length
    return 1
  }

  function getTitle() {
    const titles = {
      step1: 'O que você deseja configurar?',
      step2: 'Como deseja receber sua licença?',
      step3: 'Quais dispositivos você deseja programar?',
      step4: 'Quantidade de licenças de engenharia',
      redundancy: 'Você utilizará arquitetura redundante?',
      serverCount: state.redundant ? 'Quantos pares de servidores redundantes?' : 'Quantos servidores você irá utilizar?',
      final: 'Especificação de licenças',
    }
    if (phase.startsWith('server_')) {
      const idx = parseInt(phase.split('_')[1])
      return state.redundant
        ? `Configuração do Par ${idx + 1}`
        : `Configuração do Servidor ${idx + 1}`
    }
    return titles[phase] || ''
  }

  function renderStep() {
    if (phase === 'step1') return (
      <Step1 state={state} setState={setState}
        onNext={() => setPhase('step2')} />
    )
    if (phase === 'step2') return (
      <Step2 state={state} setState={setState}
        onNext={() => setPhase('step3')}
        onBack={() => setPhase('step1')} />
    )
    if (phase === 'step3') return (
      <Step3 state={state} setState={setState}
        onNext={() => setPhase('step4')}
        onBack={() => setPhase('step2')} />
    )
    if (phase === 'step4') return (
      <Step4 state={state} setState={setState}
        onNext={() => {
          if (state.configType === 'eng') setPhase('final')
          else setPhase('redundancy')
        }}
        onBack={() => setPhase('step3')} />
    )
    if (phase === 'redundancy') return (
      <Step5 state={state} setState={setState}
        onNext={() => setPhase('serverCount')}
        onBack={() => setPhase('step4')} />
    )
    if (phase === 'serverCount') return (
      <Step6 state={state} setState={setState}
        onNext={() => setPhase('server_0')}
        onBack={() => setPhase('redundancy')} />
    )
    if (phase.startsWith('server_')) {
      const idx = parseInt(phase.split('_')[1])
      const total = state.serverCount || 1
      return (
        <Step7
          key={`server_${idx}`}
          state={state} setState={setState}
          serverIndex={idx}
          onNext={() => {
            if (idx + 1 < total) setPhase(`server_${idx + 1}`)
            else setPhase('final')
          }}
          onBack={() => {
            if (idx === 0) setPhase('serverCount')
            else setPhase(`server_${idx - 1}`)
          }}
        />
      )
    }
    if (phase === 'final') return (
      <StepFinal state={state}
        onBack={() => {
          if (state.configType === 'eng') setPhase('step4')
          else {
            const last = (state.serverCount || 1) - 1
            setPhase(`server_${last}`)
          }
        }}
        onReset={reset} />
    )
  }

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 900

  return (
    <div style={{
      minHeight: '100vh',
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '320px 1fr',
    }}>
      {/* Hero sidebar — hidden on mobile */}
      {!isMobile && <Hero />}

      {/* Main content */}
      <div style={{
        padding: isMobile ? '28px 18px 48px' : '44px 52px',
        background: 'var(--bg-page)',
        overflowY: 'auto',
        minHeight: '100vh',
      }}>
        {/* Mobile header */}
        {isMobile && (
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: '20px', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--accent)', letterSpacing: '0.05em' }}>
              SIEMENS
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: 2 }}>WinCC Unified V21 — Configurador</div>
          </div>
        )}

        {/* Top links & disclaimer */}
        <div style={{ marginBottom: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <a
            href="https://sales-specilist-tool.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              fontSize: '12px', fontWeight: 600, color: 'var(--text-accent)',
              textDecoration: 'none', padding: '6px 12px',
              background: 'var(--accent-dim)', border: '1px solid var(--accent-border)',
              borderRadius: 6, width: 'fit-content',
            }}
          >
            ↗ Acessar Sales Specialist Tool
          </a>
          <div style={{
            padding: '8px 14px', borderRadius: 7,
            background: 'rgba(251,191,36,0.05)', border: '1px solid rgba(251,191,36,0.2)',
            fontSize: '12px', color: 'rgba(251,191,36,0.85)', lineHeight: 1.55,
          }}>
            Esta não é uma ferramenta oficial SIEMENS. A ferramenta oficial de seleção é o{' '}
            <a
              href="https://www.siemens.com/en-us/products/tia/selection-tool/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--accent)', fontWeight: 600 }}
            >
              TIA Selection Tool
            </a>.
          </div>
        </div>

        <StepIndicator steps={steps} current={currentStepNum()} />

        <div style={{ marginBottom: '1.5rem' }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: isMobile ? '20px' : '23px',
            fontWeight: 700, color: 'var(--text-primary)',
            letterSpacing: '-0.01em', lineHeight: 1.3,
          }}>
            {getTitle()}
          </h2>
        </div>

        <div key={phase}>
          {renderStep()}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          div[style*="gridTemplateColumns"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}
