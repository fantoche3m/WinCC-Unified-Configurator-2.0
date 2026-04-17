// ─── ENGINEERING LICENSES ────────────────────────────────────────────────────
export const ES_LICENSES = {
  basic: {
    name: 'WinCC Unified Basic ES V21',
    osd: '6AV2151-0XA02-5LA5',
    pen: '6AV2151-0XA02-5AA5',
  },
  comfort: {
    name: 'WinCC Unified Comfort ES V21',
    osd: '6AV2151-0XB02-5LA5',
    pen: '6AV2151-0XB02-5AA5',
  },
  scada_10k: {
    name: 'WinCC Unified PC (10k) ES V21',
    osd: '6AV2153-2FB02-5LA5',
    pen: '6AV2153-2FB02-5AA5',
  },
  scada_100k: {
    name: 'WinCC Unified PC (100k) ES V21',
    osd: '6AV2153-2GB02-5LA5',
    pen: '6AV2153-2GB02-5AA5',
  },
  scada_max: {
    name: 'WinCC Unified PC (max.) ES V21',
    osd: '6AV2153-0XB02-5LA5',
    pen: '6AV2153-0XB02-5AA5',
  },
}

export const ES_DEVICE_OPTIONS = [
  {
    id: 'basic',
    label: 'WinCC Unified Basic ES',
    description: 'Programa IHMs da linha Unified Basic e IHMs da linha Basic',
    tooltip: 'Licença de entrada. Indicada para projetos com painéis de operação de menor porte.',
    licenseKey: 'basic',
    scadaSize: null,
  },
  {
    id: 'comfort',
    label: 'WinCC Unified Comfort ES',
    description: 'Programa IHMs Unified Comfort, Comfort, Unified Basic e Basic',
    tooltip: 'Licença intermediária. Cobre toda a linha de painéis Comfort e Basic da Siemens.',
    licenseKey: 'comfort',
    scadaSize: null,
  },
  {
    id: 'scada',
    label: 'WinCC Unified PC ES V21',
    description: 'Programa todos os painéis acima + sistemas de supervisão PC-based (SCADA)',
    tooltip: 'Licença para sistemas SCADA. Permite programar todos os tipos de IHM e também supervisórios rodando em PC.',
    licenseKey: null,
    scadaSize: true,
  },
]

export const SCADA_SIZES = [
  {
    id: 'scada_10k',
    label: 'Pequeno',
    sublabel: 'até 10.000 Power Tags',
    tooltip: 'Power Tags são as variáveis de processo conectadas ao runtime — cada ponto de dado (temperatura, pressão, status de motor etc.) conta como um tag. Esta licença suporta até 10.000 simultaneamente.',
  },
  {
    id: 'scada_100k',
    label: 'Médio',
    sublabel: 'até 100.000 Power Tags',
    tooltip: 'Indicado para plantas industriais com múltiplos controladores e áreas de processo. Suporta até 100.000 tags simultâneos.',
  },
  {
    id: 'scada_max',
    label: 'Grande',
    sublabel: 'Ilimitado',
    tooltip: 'Para grandes instalações industriais ou infraestrutura crítica sem limite definido de pontos de dados.',
  },
]

// ─── RUNTIME LICENSES ────────────────────────────────────────────────────────
export const RT_LICENSES = [
  { id: 'rt_150',  label: 'WinCC Unified PC (150) RT',   sublabel: '150 Power Tags',    osd: '6AV2154-3DB02-5LA0', pen: '6AV2154-3DB02-5AA0' },
  { id: 'rt_500',  label: 'WinCC Unified PC (500) RT',   sublabel: '500 Power Tags',    osd: '6AV2154-1EB02-5LA0', pen: '6AV2154-1EB02-5AA0' },
  { id: 'rt_1k',   label: 'WinCC Unified PC (1k) RT',    sublabel: '1.000 Power Tags',  osd: '6AV2154-2EB02-5LA0', pen: '6AV2154-2EB02-5AA0' },
  { id: 'rt_2k5',  label: 'WinCC Unified PC (2,5k) RT',  sublabel: '2.500 Power Tags',  osd: '6AV2154-2MB02-5LA0', pen: '6AV2154-2MB02-5AA0' },
  { id: 'rt_5k',   label: 'WinCC Unified PC (5k) RT',    sublabel: '5.000 Power Tags',  osd: '6AV2154-1FB02-5LA0', pen: '6AV2154-1FB02-5AA0' },
  { id: 'rt_10k',  label: 'WinCC Unified PC (10k) RT',   sublabel: '10.000 Power Tags', osd: '6AV2154-2FB02-5LA0', pen: '6AV2154-2FB02-5AA0' },
  { id: 'rt_50k',  label: 'WinCC Unified PC (50k) RT',   sublabel: '50.000 Power Tags', osd: '6AV2154-1GB02-5LA0', pen: '6AV2154-1GB02-5AA0' },
  { id: 'rt_100k', label: 'WinCC Unified PC (100k) RT',  sublabel: '100.000 Power Tags',osd: '6AV2154-2GB02-5LA0', pen: '6AV2154-2GB02-5AA0' },
  { id: 'rt_max',  label: 'WinCC Unified PC (max.) RT',  sublabel: 'Ilimitado',         osd: '6AV2154-0XB02-5LA0', pen: '6AV2154-0XB02-5AA0' },
]

// ─── CLIENT OPERATE LICENSES ──────────────────────────────────────────────────
export const CLIENT_LICENSES = {
  c1:  { name: 'WinCC Unified Client Operate (1)',               osd: '6AV2157-1JW00-0LB0', pen: '6AV2157-1JW00-0AB0' },
  c3:  { name: 'WinCC Unified Client Operate (3)',               osd: '6AV2157-3JW00-0LB0', pen: '6AV2157-3JW00-0AB0' },
  c10: { name: 'WinCC Unified Client Operate (10)',              osd: '6AV2157-2CW00-0LB0', pen: '6AV2157-2CW00-0AB0' },
  cmax:{ name: 'WinCC Unified Client Operate (max pro RT server)',osd: '6AV2157-0XW00-0LB0', pen: '6AV2157-0XW00-0AB0' },
}

// Greedy algorithm: given extras (total - 1), returns array of {key, qty}
export function calcClientLicenses(extras, unlimited) {
  if (unlimited) return [{ key: 'cmax', qty: 1 }]
  if (extras <= 0) return []
  const result = []
  let rem = extras
  const denoms = [
    { key: 'c10', val: 10 },
    { key: 'c3',  val: 3  },
    { key: 'c1',  val: 1  },
  ]
  for (const { key, val } of denoms) {
    const qty = Math.floor(rem / val)
    if (qty > 0) { result.push({ key, qty }); rem -= qty * val }
  }
  return result
}

// ─── OPTIONAL LICENSES ───────────────────────────────────────────────────────
export const LOGGING_OPTIONS = [
  { id: 'log_100',   label: '100 tags',    name: 'WinCC Unified Logging Tags (100)',   osd: '6AV2157-2DA00-0LB0', pen: '6AV2157-2DA00-0AB0' },
  { id: 'log_500',   label: '500 tags',    name: 'WinCC Unified Logging Tags (500)',   osd: '6AV2157-1EA00-0LB0', pen: '6AV2157-1EA00-0AB0' },
  { id: 'log_1k',    label: '1.000 tags',  name: 'WinCC Unified Logging Tags (1000)',  osd: '6AV2157-2EA00-0LB0', pen: '6AV2157-2EA00-0AB0' },
  { id: 'log_5k',    label: '5.000 tags',  name: 'WinCC Unified Logging Tags (5000)',  osd: '6AV2157-1FA00-0LB0', pen: '6AV2157-1FA00-0AB0' },
  { id: 'log_10k',   label: '10.000 tags', name: 'WinCC Unified Logging Tags (10000)', osd: '6AV2157-2FA00-0LB0', pen: '6AV2157-2FA00-0AB0' },
  { id: 'log_30k',   label: '30.000 tags', name: 'WinCC Unified Logging Tags (30000)', osd: '6AV2157-6FA00-0LB0', pen: '6AV2157-6FA00-0AB0' },
]

export const OPTIONAL_LICENSES = {
  database: { name: 'WinCC Unified Database Storage V21',           osd: '6AV2154-0BS02-5LA0', pen: '6AV2154-0BS02-5AA0' },
  reporting:{ name: 'WinCC Unified Report Execution',               osd: '6AV2157-0BQ02-5LB0', pen: '6AV2157-0BQ02-5AB0' },
  paco:     { name: 'WinCC Unified PaCo',                           osd: '6AV2154-0BP02-5LB0', pen: '6AV2154-0BP02-5AB0' },
  prodiag:  { name: 'WinCC Unified ProDiag',                        osd: '6AV2157-0BD02-5LB0', pen: '6AV2157-0BD02-5AB0' },
  graphql:  { name: 'WinCC Unified Connectivity GraphQL Logged Data',osd: '6AV2157-1GK02-5LB0', pen: '6AV2157-1GK02-5AB0' },
}

export const REDUNDANCY_LICENSE = {
  name: 'WinCC Unified Redundancy',
  mlfb: '6AV2157-0BR02-5LB0', // always OSD, no pen drive version
}
