export type Prompt = {
  id: string
  user_id: string
  name: string
  description: string | null
  functionality: string | null
  tags: string[]
  agent: string | null
  prompt_text: string
  is_public: boolean
  created_at: string
  updated_at: string
}

export type CreatePromptData = Omit<Prompt, 'id' | 'user_id' | 'created_at' | 'updated_at'>
export type UpdatePromptData = Partial<CreatePromptData>

export const AGENT_OPTIONS = [
  { value: 'ChatGPT', label: 'ChatGPT', color: '#10A37F', bg: 'rgba(16,163,127,0.15)' },
  { value: 'Gemini', label: 'Gemini', color: '#4285F4', bg: 'rgba(66,133,244,0.15)' },
  { value: 'Claude', label: 'Claude', color: '#D97757', bg: 'rgba(217,119,87,0.15)' },
  { value: 'Midjourney', label: 'Midjourney', color: '#9B59B6', bg: 'rgba(155,89,182,0.15)' },
  { value: 'Ollama', label: 'Ollama', color: '#94A3B8', bg: 'rgba(148,163,184,0.15)' },
  { value: 'Cursor', label: 'Cursor', color: '#F59E0B', bg: 'rgba(245,158,11,0.15)' },
  { value: 'Copilot', label: 'GitHub Copilot', color: '#6366F1', bg: 'rgba(99,102,241,0.15)' },
  { value: 'Perplexity', label: 'Perplexity', color: '#20B2AA', bg: 'rgba(32,178,170,0.15)' },
  { value: 'Grok', label: 'Grok', color: '#1DA1F2', bg: 'rgba(29,161,242,0.15)' },
  { value: 'Outro', label: 'Outro', color: '#64748B', bg: 'rgba(100,116,139,0.15)' },
]

export const FUNCTIONALITY_OPTIONS = [
  'Refatoração',
  'Geração de Testes',
  'Code Review',
  'Documentação',
  'Análise de Dados',
  'Criação de Conteúdo',
  'Design de UI',
  'Geração de Imagens',
  'Tradução',
  'Sumarização',
  'Debugging',
  'Planejamento',
  'Ensino / Tutoria',
  'Outro',
]

export function getAgentOption(agent: string | null) {
  return AGENT_OPTIONS.find(a => a.value === agent) ?? AGENT_OPTIONS[AGENT_OPTIONS.length - 1]
}
