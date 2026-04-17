import { useState } from 'react'
import Tooltip from '../components/Tooltip'
import { PrimaryButton, SecondaryButton } from '../components/Button'
import { RT_LICENSES, LOGGING_OPTIONS, OPTIONAL_LICENSES } from '../data/licenses'

const OPTIONALS_CONFIG = [
  {
    key: 'logging', label: 'Logging de Tags',
    question: 'Deseja armazenar tags do processo para historiadores ou análise histórica?',
    tooltip: 'O historiador registra valores de variáveis ao longo do tempo, permitindo análise de tendências, auditorias e relatórios históricos de processo.',
    type: 'select',
  },
  {
    key: 'database', label: 'Database Storage (SQL Server)',
    question: 'Deseja armazenar os dados em SQL Server?',
    tooltip: 'Recomendado quando o número de tags armazenadas for maior que 5.000. Por padrão, o WinCC Unified utiliza SQLite nativo — para maior robustez e escalabilidade, esta licença é necessária.',
    type: 'yesno',
  },
  {
    key: 'reporting', label: 'Reporting',
    question: 'Deseja adicionar licença para geração automática de relatórios de processo?',
    tooltip: 'Permite criar e executar relatórios automáticos de dados de processo, alarmes e eventos diretamente do WinCC Unified.',
    type: 'yesno',
  },
  {
    key: 'paco', label: 'PaCo — Controle de Parâmetros',
    question: 'Deseja adicionar licença de controle de parâmetros?',
    tooltip: 'Permite a criação de receitas e configurações operacionais do processo. Ideal para indústrias com múltiplos produtos que exigem troca de parâmetros.',
    type: 'yesno',
  },
  {
    key: 'prodiag', label: 'ProDiag',
    question: 'Deseja adicionar licença ProDiag?',
    tooltip: 'Sistema de diagnóstico inteligente de falhas integrado com o TIA Portal. Facilita a identificação e resolução de problemas no processo.',
    note: 'Atenção: o ProDiag exige duas licenças distintas — uma para o WinCC Unified (SCADA) e uma para cada CLP (PLC). Esta ferramenta inclui apenas a licença do SCADA. A licença do PLC deve ser especificada separadamente no TIA Portal.',
    type: 'yesno',
  },
  {
    key: 'graphql', label: 'Connectivity GraphQL',
    question: 'Deseja adicionar licença para acesso a dados históricos via API GraphQL?',
    tooltip: 'Facilita integração com sistemas externos como Power BI, Tableau, entre outros, permitindo acesso programático aos dados históricos do processo.',
    type: 'yesno',
  },
]

function ClientInput({ clients, setClients, unlimited, setUnlimited }) {
  return (
    <div style={{ marginTop: 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <button onClick={() => { if (!unlimited) setClients(Math.max(1, clients - 1)) }} style={btnStyle} disabled={unlimited}>−</button>
        <input
          type="number" value={unlimited ? '∞' : clients} min={1} disabled={unlimited}
          onChange={e => setClients(Math.max(1, parseInt(e.target.value) || 1))}
          style={{
            width: 80, height: 46, textAlign: 'center',
            background: 'var(--bg-input)', border: '1px solid var(--accent-border)',
            borderRadius: 8, color: unlimited ? 'var(--text-muted)' : 'var(--text-primary)',
            fontSize: '20px', fontWeight: 700, outline: 'none',
            opacity: unlimited ? 0.5 : 1,
          }}
        />
        <button onClick={() => { if (!unlimited) setClients(clients + 1) }} style={btnStyle} disabled={unlimited}>+</button>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 14, color: 'var(--text-secondary)' }}>
          <input
            type="checkbox" checked={unlimited}
            onChange={e => { setUnlimited(e.target.checked); if (e.target.checked) setClients(1) }}
            style={{ accentColor: 'var(--accent)', width: 16, height: 16 }}
          />
          Ilimitado
        </label>
      </div>
      {!unlimited && (
        <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: 8 }}>
          ℹ️ A licença RT já inclui 1 cliente Operate. {clients <= 1 ? 'Nenhuma licença adicional será gerada.' : `Serão adicionadas licenças para ${clients - 1} cliente${clients - 1 > 1 ? 's' : ''} extra${clients - 1 > 1 ? 's' : ''}.`}
        </p>
      )}
    </div>
  )
}

export default function Step7({ state, setState, serverIndex, onNext, onBack }) {
  const isRedundant = state.redundant
  const label = isRedundant ? `Par ${serverIndex + 1}` : `Servidor ${serverIndex + 1}`
  const total = state.serverCount || 1

  const srv = (state.servers || [])[serverIndex] || {}
  const updateSrv = (patch) => {
    const servers = [...(state.servers || [])]
    servers[serverIndex] = { ...srv, ...patch }
    setState(s => ({ ...s, servers }))
  }

  const [clients, setClients] = useState(srv.clients || 1)
  const [unlimited, setUnlimited] = useState(srv.unlimitedClients || false)

  const syncClients = (v) => { setClients(v); updateSrv({ clients: v, unlimitedClients: unlimited }) }
  const syncUnlimited = (v) => { setUnlimited(v); updateSrv({ clients: clients, unlimitedClients: v }) }

  const setRT = (id) => updateSrv({ rtId: id })
  const setOptional = (key, value) => updateSrv({ optionals: { ...(srv.optionals || {}), [key]: value } })
  const setLogging = (id) => updateSrv({ optionals: { ...(srv.optionals || {}), logging: id } })

  const canProceed = !!srv.rtId

  return (
    <div className="animate-in">
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginBottom: 20, flexWrap: 'wrap', gap: 8,
      }}>
        <div style={{
          padding: '6px 14px',
          background: 'var(--accent-dim)', border: '1px solid var(--accent-border)',
          borderRadius: 20, fontSize: '13px', fontWeight: 600, color: 'var(--text-accent)',
          fontFamily: 'var(--font-display)', letterSpacing: '0.04em',
        }}>
          {label} de {total}
        </div>
        {isRedundant && (
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            Todas as licenças serão × 2
          </span>
        )}
      </div>

      {/* RT License */}
      <Section label="LICENÇA RUNTIME — POWER TAGS" tooltip="Power Tags são as variáveis de processo conectadas ao runtime. O número de tags define o tamanho máximo do projeto que poderá ser executado neste servidor.">
        <div style={{
          padding: '10px 14px', borderRadius: 7, marginBottom: 10,
          background: 'rgba(74,158,255,0.06)', border: '1px solid rgba(74,158,255,0.2)',
          fontSize: '13px', color: 'rgba(74,158,255,0.9)', lineHeight: 1.55,
        }}>
          Escolha uma licença Runtime com quantidade de Power Tags igual ou superior ao número de tags do seu projeto. A licença de engenharia (ES) define o tamanho máximo do programa — a licença Runtime deve ser compatível para que o projeto possa ser executado sem restrições.
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 8, marginTop: 10 }}>
          {RT_LICENSES.map(rt => (
            <div key={rt.id} onClick={() => setRT(rt.id)} style={{
              padding: '12px 14px', borderRadius: 8, cursor: 'pointer', transition: 'all 0.18s',
              border: srv.rtId === rt.id ? '1.5px solid var(--border-selected)' : '1px solid var(--border)',
              background: srv.rtId === rt.id ? 'var(--bg-selected)' : 'var(--bg-card)',
              boxShadow: srv.rtId === rt.id ? 'var(--shadow-selected)' : 'none',
            }}
            onMouseEnter={e => { if (srv.rtId !== rt.id) e.currentTarget.style.borderColor = 'rgba(0,153,153,0.3)' }}
            onMouseLeave={e => { if (srv.rtId !== rt.id) e.currentTarget.style.borderColor = 'var(--border)' }}
            >
              <div style={{ fontSize: '14px', fontWeight: 600, color: srv.rtId === rt.id ? 'var(--text-accent)' : 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
                {rt.label}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: 3 }}>{rt.sublabel}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Clients */}
      <Section label="CLIENTES OPERATE" tooltip="A licença RT já inclui 1 cliente Operate (visualiza e atua no supervisório). Informe o número total de clientes desejados — licenças adicionais serão calculadas automaticamente usando a combinação mais econômica.">
        <ClientInput
          clients={clients} setClients={syncClients}
          unlimited={unlimited} setUnlimited={syncUnlimited}
        />
      </Section>

      {/* Optionals */}
      <div style={{ marginTop: 24 }}>
        <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.07em', marginBottom: 14 }}>
          LICENÇAS OPCIONAIS
        </div>

        {isRedundant && (
          <div style={{
            padding: '10px 14px', borderRadius: 7, marginBottom: 14,
            background: 'rgba(248,113,113,0.06)', border: '1px solid rgba(248,113,113,0.2)',
            fontSize: '13px', color: 'rgba(248,113,113,0.9)', lineHeight: 1.55,
          }}>
            Arquitetura redundante: a licença <strong>Database Storage</strong> é obrigatória e já será incluída automaticamente (2 licenças por par).
          </div>
        )}

        {OPTIONALS_CONFIG.filter(opt => !(opt.key === 'database' && isRedundant)).map(opt => (
          <div key={opt.key} style={{
            padding: '16px 18px', borderRadius: 8, marginBottom: 10,
            background: 'var(--bg-card)', border: '1px solid var(--border)',
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>{opt.label}</span>
                  <Tooltip text={opt.tooltip} />
                </div>
                <span style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: 3, display: 'block' }}>{opt.question}</span>
                {opt.note && (
                  <span style={{
                    fontSize: '12px', color: 'rgba(251,191,36,0.85)', marginTop: 6, display: 'block',
                    lineHeight: 1.5, padding: '6px 10px', borderRadius: 5,
                    background: 'rgba(251,191,36,0.06)', border: '1px solid rgba(251,191,36,0.2)',
                  }}>
                    {opt.note}
                  </span>
                )}
              </div>
              {opt.type === 'yesno' && (
                <div style={{ display: 'flex', gap: 8, marginTop: 2 }}>
                  {['Sim', 'Não'].map(v => (
                    <button key={v} onClick={() => setOptional(opt.key, v === 'Sim')} style={{
                      padding: '6px 18px', borderRadius: 6, fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                      border: (v === 'Sim' ? (srv.optionals?.[opt.key] === true) : (srv.optionals?.[opt.key] === false))
                        ? '1.5px solid var(--accent)' : '1px solid var(--border)',
                      background: (v === 'Sim' ? (srv.optionals?.[opt.key] === true) : (srv.optionals?.[opt.key] === false))
                        ? 'var(--bg-selected)' : 'transparent',
                      color: (v === 'Sim' ? (srv.optionals?.[opt.key] === true) : (srv.optionals?.[opt.key] === false))
                        ? 'var(--text-accent)' : 'var(--text-secondary)',
                      transition: 'all 0.15s',
                    }}>{v}</button>
                  ))}
                </div>
              )}
            </div>

            {opt.type === 'select' && srv.optionals?.[opt.key] !== false && (
              <>
                <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                  {['Sim', 'Não'].map(v => (
                    <button key={v} onClick={() => {
                      if (v === 'Não') setOptional(opt.key, false)
                      else if (srv.optionals?.[opt.key] === false || srv.optionals?.[opt.key] === undefined)
                        setOptional(opt.key, null)
                    }} style={{
                      padding: '6px 18px', borderRadius: 6, fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                      border: (v === 'Não' ? (srv.optionals?.[opt.key] === false) : (srv.optionals?.[opt.key] !== false && srv.optionals?.[opt.key] !== undefined))
                        ? '1.5px solid var(--accent)' : '1px solid var(--border)',
                      background: (v === 'Não' ? (srv.optionals?.[opt.key] === false) : (srv.optionals?.[opt.key] !== false && srv.optionals?.[opt.key] !== undefined))
                        ? 'var(--bg-selected)' : 'transparent',
                      color: (v === 'Não' ? (srv.optionals?.[opt.key] === false) : (srv.optionals?.[opt.key] !== false && srv.optionals?.[opt.key] !== undefined))
                        ? 'var(--text-accent)' : 'var(--text-secondary)',
                      transition: 'all 0.15s',
                    }}>{v}</button>
                  ))}
                </div>
                {srv.optionals?.[opt.key] !== false && srv.optionals?.[opt.key] !== undefined && (
                  <div className="animate-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: 8, marginTop: 12 }}>
                    {LOGGING_OPTIONS.map(lo => (
                      <div key={lo.id} onClick={() => setLogging(lo.id)} style={{
                        padding: '10px 12px', borderRadius: 7, cursor: 'pointer', textAlign: 'center',
                        border: srv.optionals?.logging === lo.id ? '1.5px solid var(--border-selected)' : '1px solid var(--border)',
                        background: srv.optionals?.logging === lo.id ? 'var(--bg-selected)' : 'var(--bg-input)',
                        fontSize: '13px', fontWeight: 600,
                        color: srv.optionals?.logging === lo.id ? 'var(--text-accent)' : 'var(--text-secondary)',
                        transition: 'all 0.15s',
                      }}>
                        {lo.label}
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>

      <div style={{ marginTop: '2rem', display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <SecondaryButton onClick={onBack}>← Voltar</SecondaryButton>
        <PrimaryButton onClick={() => { updateSrv({ clients, unlimitedClients: unlimited }); onNext() }} disabled={!canProceed}>
          {serverIndex + 1 < total ? `Próximo: ${isRedundant ? 'Par' : 'Servidor'} ${serverIndex + 2} →` : 'Ver especificação →'}
        </PrimaryButton>
      </div>
    </div>
  )
}

function Section({ label, tooltip, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
        <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.07em' }}>{label}</span>
        {tooltip && <Tooltip text={tooltip} />}
      </div>
      {children}
    </div>
  )
}

const btnStyle = {
  width: 46, height: 46, borderRadius: 8,
  border: '1px solid var(--border)', background: 'var(--bg-card)',
  color: 'var(--text-primary)', fontSize: '22px', cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.15s',
}
