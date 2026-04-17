import * as XLSX from 'xlsx'
import { ES_LICENSES, ES_DEVICE_OPTIONS, SCADA_SIZES, RT_LICENSES, CLIENT_LICENSES, LOGGING_OPTIONS, OPTIONAL_LICENSES, REDUNDANCY_LICENSE, calcClientLicenses } from '../data/licenses'
import { PrimaryButton, SecondaryButton } from '../components/Button'

function getESLicense(state) {
  if (state.esDevice === 'scada') return ES_LICENSES[state.scadaSize]
  const opt = ES_DEVICE_OPTIONS.find(o => o.id === state.esDevice)
  return opt ? ES_LICENSES[opt.licenseKey] : null
}

function getRTLicense(rtId) {
  return RT_LICENSES.find(r => r.id === rtId)
}

function buildServerLicenses(srv, delivery, multiplier = 1, isRedundant = false) {
  const lines = []
  const m = delivery === 'osd' ? 'osd' : 'pen'

  // RT
  const rt = getRTLicense(srv.rtId)
  if (rt) lines.push({ name: rt.label, mlfb: rt[m], qty: 1 * multiplier, section: 'Runtime' })

  // Clients
  if (srv.unlimitedClients) {
    const cl = CLIENT_LICENSES.cmax
    lines.push({ name: cl.name, mlfb: cl[m], qty: 1 * multiplier, section: 'Clientes' })
  } else {
    const extras = (srv.clients || 1) - 1
    const combos = calcClientLicenses(extras, false)
    combos.forEach(({ key, qty }) => {
      const cl = CLIENT_LICENSES[key]
      lines.push({ name: cl.name, mlfb: cl[m], qty: qty * multiplier, section: 'Clientes' })
    })
  }

  // Optionals
  const opts = srv.optionals || {}

  if (opts.logging && opts.logging !== false) {
    const lo = LOGGING_OPTIONS.find(l => l.id === opts.logging)
    if (lo) lines.push({ name: lo.name, mlfb: lo[m], qty: 1 * multiplier, section: 'Opcionais' })
  }
  if (isRedundant || opts.database === true) {
    const lic = OPTIONAL_LICENSES.database
    lines.push({ name: lic.name, mlfb: lic[m], qty: 1 * multiplier, section: 'Opcionais' })
  }
  if (opts.reporting === true) {
    const lic = OPTIONAL_LICENSES.reporting
    lines.push({ name: lic.name, mlfb: lic[m], qty: 1 * multiplier, section: 'Opcionais' })
  }
  if (opts.paco === true) {
    const lic = OPTIONAL_LICENSES.paco
    lines.push({ name: lic.name, mlfb: lic[m], qty: 1 * multiplier, section: 'Opcionais' })
  }
  if (opts.prodiag === true) {
    const lic = OPTIONAL_LICENSES.prodiag
    lines.push({ name: lic.name, mlfb: lic[m], qty: 1 * multiplier, section: 'Opcionais' })
  }
  if (opts.graphql === true) {
    const lic = OPTIONAL_LICENSES.graphql
    lines.push({ name: lic.name, mlfb: lic[m], qty: 1 * multiplier, section: 'Opcionais' })
  }

  return lines
}

function buildAllLicenses(state) {
  const lines = []
  const m = state.delivery === 'osd' ? 'osd' : 'pen'
  const deliveryLabel = state.delivery === 'osd' ? 'OSD — Download' : 'Pen Drive'

  // ES
  const esLic = getESLicense(state)
  if (esLic) {
    lines.push({
      section: 'Engenharia',
      name: esLic.name,
      mlfb: esLic[m],
      qty: state.esQty || 1,
      delivery: deliveryLabel,
    })
  }

  // Runtime servers
  if (state.configType === 'eng_rt') {
    const servers = state.servers || []
    const isRedundant = state.redundant

    servers.forEach((srv, i) => {
      const label = isRedundant ? `Par ${i + 1}` : `Servidor ${i + 1}`
      const multiplier = isRedundant ? 2 : 1
      const srvLines = buildServerLicenses(srv, state.delivery, multiplier, isRedundant)
      srvLines.forEach(l => lines.push({ ...l, serverLabel: label, delivery: multiplier === 2 ? `${deliveryLabel} (×2)` : deliveryLabel }))

      // Redundancy license — always OSD, always 1 per pair
      if (isRedundant) {
        lines.push({
          section: 'Redundância',
          serverLabel: label,
          name: REDUNDANCY_LICENSE.name,
          mlfb: REDUNDANCY_LICENSE.mlfb,
          qty: 1,
          delivery: 'OSD — Download',
        })
      }
    })
  }

  return lines
}

function MlfbTag({ mlfb }) {
  return (
    <span style={{
      fontFamily: 'monospace', fontSize: '13px',
      background: 'rgba(0,153,153,0.10)',
      border: '1px solid rgba(0,153,153,0.25)',
      color: '#00cccc', padding: '3px 10px', borderRadius: 5,
      letterSpacing: '0.04em', whiteSpace: 'nowrap',
    }}>{mlfb}</span>
  )
}

const SECTION_COLORS = {
  'Engenharia': '#4a9eff',
  'Runtime': '#00cccc',
  'Clientes': '#a78bfa',
  'Opcionais': '#f59e0b',
  'Redundância': '#f87171',
}

export default function StepFinal({ state, onBack, onReset }) {
  const lines = buildAllLicenses(state)
  const deliveryLabel = state.delivery === 'osd' ? 'OSD — Download' : 'Pen Drive'

  // Group by server for display
  const groups = {}
  lines.forEach(l => {
    const key = l.serverLabel || 'Engenharia'
    if (!groups[key]) groups[key] = []
    groups[key].push(l)
  })

  function exportExcel() {
    const wb = XLSX.utils.book_new()
    const rows = [['Grupo', 'Item / Descrição', 'MLFB', 'Quantidade', 'Método de Entrega']]
    lines.forEach(l => rows.push([l.serverLabel || 'Engenharia', l.name, l.mlfb, l.qty, l.delivery]))
    const ws = XLSX.utils.aoa_to_sheet(rows)
    ws['!cols'] = [{ wch: 16 }, { wch: 50 }, { wch: 26 }, { wch: 12 }, { wch: 26 }]
    // Header style
    XLSX.utils.book_append_sheet(wb, ws, 'Licenças WinCC V21')
    XLSX.writeFile(wb, 'WinCC_Unified_V21_Licencas.xlsx')
  }

  const esLic = getESLicense(state)
  const esDevLabel = (() => {
    if (state.esDevice === 'scada') {
      const sz = SCADA_SIZES.find(s => s.id === state.scadaSize)
      return `WinCC Unified PC ES V21 — ${sz?.label}`
    }
    return ES_DEVICE_OPTIONS.find(o => o.id === state.esDevice)?.label || ''
  })()

  return (
    <div className="animate-in">
      {/* Summary header */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
        gap: 10, marginBottom: 24,
        padding: '16px 18px',
        background: 'rgba(0,153,153,0.05)',
        border: '1px solid var(--accent-border)',
        borderRadius: 10,
      }}>
        {[
          { label: 'Tipo', value: state.configType === 'eng' ? 'Engenharia' : 'Engenharia + Runtime' },
          { label: 'Licença ES', value: esDevLabel },
          { label: 'Entrega', value: deliveryLabel },
          { label: 'Qtd. ES', value: `${state.esQty || 1} unidade${(state.esQty || 1) > 1 ? 's' : ''}` },
          ...(state.configType === 'eng_rt' ? [
            { label: 'Arquitetura', value: state.redundant ? 'Redundante' : 'Simples' },
            { label: state.redundant ? 'Pares' : 'Servidores', value: `${state.serverCount || 1}` },
          ] : []),
        ].map(item => (
          <div key={item.label}>
            <div style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.08em' }}>{item.label.toUpperCase()}</div>
            <div style={{ fontSize: '14px', color: 'var(--text-primary)', marginTop: 3, fontWeight: 500 }}>{item.value}</div>
          </div>
        ))}
      </div>

      {/* License table per group */}
      {Object.entries(groups).map(([groupName, groupLines]) => (
        <div key={groupName} style={{ marginBottom: 20 }}>
          {Object.keys(groups).length > 1 && (
            <div style={{
              fontSize: '12px', fontWeight: 700, color: 'var(--text-accent)',
              letterSpacing: '0.08em', marginBottom: 8, paddingLeft: 2,
            }}>
              {groupName.toUpperCase()}
            </div>
          )}
          <div style={{ border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-body)' }}>
              <thead>
                <tr>
                  {['Item / Descrição', 'Categoria', 'MLFB', 'Qtd'].map((h, i) => (
                    <th key={h} style={{
                      padding: '11px 14px',
                      textAlign: i === 3 ? 'center' : 'left',
                      fontSize: '11px', fontWeight: 700,
                      letterSpacing: '0.07em', color: 'var(--text-muted)',
                      background: 'rgba(255,255,255,0.03)',
                      borderBottom: '1px solid var(--border)',
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {groupLines.map((l, i) => (
                  <tr key={i} style={{ borderBottom: i < groupLines.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                    <td style={{ padding: '13px 14px', fontSize: '14px', color: 'var(--text-primary)', fontWeight: 500 }}>
                      {l.name}
                    </td>
                    <td style={{ padding: '13px 14px' }}>
                      <span style={{
                        fontSize: '11px', fontWeight: 600, padding: '2px 8px', borderRadius: 4,
                        background: `${SECTION_COLORS[l.section]}18`,
                        color: SECTION_COLORS[l.section] || 'var(--text-muted)',
                        letterSpacing: '0.04em',
                      }}>{l.section}</span>
                    </td>
                    <td style={{ padding: '13px 14px' }}><MlfbTag mlfb={l.mlfb} /></td>
                    <td style={{ padding: '13px 14px', textAlign: 'center', fontSize: '17px', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {l.qty}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      {/* Total */}
      <div style={{
        textAlign: 'right', fontSize: '13px', color: 'var(--text-muted)', marginBottom: 24,
      }}>
        Total de itens: <strong style={{ color: 'var(--text-primary)' }}>{lines.reduce((a, l) => a + l.qty, 0)}</strong> licenças
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <SecondaryButton onClick={onBack}>← Voltar</SecondaryButton>
        <PrimaryButton onClick={exportExcel}>
          ↓ Exportar para Excel
        </PrimaryButton>
        <SecondaryButton onClick={onReset}>
          ↺ Nova configuração
        </SecondaryButton>
      </div>
    </div>
  )
}
