export type ToolKind = 'internal' | 'external'

export type Tool = {
  id: string
  name: string
  description: string
  href: string
  shortLabel: string
  status: string
  accent: string
  category: string
  keywords: string[]
  kind: ToolKind
  pageSummary?: string
}

export const tools: Tool[] = [
  {
    id: 'central-ids',
    name: "Central das ID's",
    description: 'Consulta de identificadores e referencias utilizadas na rotina operacional.',
    href: 'https://sites.google.com/keepcontabil.com.br/centralid/p%C3%A1gina-inicial',
    shortLabel: 'ID',
    status: 'Acesso externo',
    accent: '#2f6df6',
    category: 'Operacao',
    keywords: ['ids', 'identificador', 'cadastro', 'consulta'],
    kind: 'external',
  },
  {
    id: 'report-builder',
    name: 'Gerador de relatorios',
    description: 'Acesso para elaboracao, revisao e acompanhamento de relatorios operacionais.',
    href: 'https://projeto-mu-beige.vercel.app/',
    shortLabel: 'RB',
    status: 'Acesso externo',
    accent: '#15a97a',
    category: 'Analise',
    keywords: ['relatorio', 'report', 'builder', 'dashboard'],
    kind: 'external',
  },
  {
    id: 'gmail',
    name: 'Gmail',
    description: 'Acesso ao correio eletronico para comunicacao interna e atendimento diario.',
    href: 'https://mail.google.com/',
    shortLabel: 'GM',
    status: 'Acesso externo',
    accent: '#d34b43',
    category: 'Comunicacao',
    keywords: ['email', 'mail', 'mensagem', 'google'],
    kind: 'external',
  },
  {
    id: 'google-drive',
    name: 'Google Drive',
    description: 'Repositorio de arquivos, documentos e materiais compartilhados da equipe.',
    href: 'https://drive.google.com/',
    shortLabel: 'GD',
    status: 'Acesso externo',
    accent: '#c58a16',
    category: 'Arquivos',
    keywords: ['drive', 'documentos', 'planilhas', 'arquivos'],
    kind: 'external',
  },
  {
    id: 'athenas-messenger',
    name: 'Athenas Messenger',
    description: 'Canal para comunicacoes operacionais e acompanhamento de demandas da equipe.',
    href: 'https://keep.athenas.me',
    shortLabel: 'AM',
    status: 'Acesso externo',
    accent: '#8356d8',
    category: 'Comunicacao',
    keywords: ['chat', 'mensagem', 'atendimento', 'athenas'],
    kind: 'external',
  },
  {
    id: 'athenas-online',
    name: 'Athenas Online',
    description: 'Acesso aos recursos centrais utilizados na operacao e no acompanhamento interno.',
    href: 'https://keep.athenas.online',
    shortLabel: 'AO',
    status: 'Acesso externo',
    accent: '#0b95a3',
    category: 'Operacao',
    keywords: ['portal', 'online', 'fluxo', 'operacao'],
    kind: 'external',
  },
  {
    id: 'google-agenda',
    name: 'Google Agenda',
    description: 'Acesso ao calendario oficial do Google para compromissos, prazos e organizacao da rotina.',
    href: 'https://calendar.google.com/',
    shortLabel: 'GA',
    status: 'Acesso externo',
    accent: '#4285f4',
    category: 'Produtividade',
    keywords: ['agenda', 'calendario', 'google', 'compromissos'],
    kind: 'external',
  },
]

export function findToolByHash(hash: string) {
  const slug = hash.replace('#/tool/', '')
  return tools.find((tool) => tool.id === slug)
}
