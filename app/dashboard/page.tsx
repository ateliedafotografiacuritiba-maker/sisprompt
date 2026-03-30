'use client'

import { useState, useCallback, useRef } from 'react'
import { usePrompts } from '@/lib/hooks/usePrompts'
import PromptCard from '@/components/prompts/PromptCard'
import PromptForm from '@/components/prompts/PromptForm'
import PromptDetail from '@/components/prompts/PromptDetail'
import type { Prompt, CreatePromptData } from '@/lib/types'
import { AGENT_OPTIONS } from '@/lib/types'
import { toast } from 'sonner'

export default function DashboardPage() {
  const [search, setSearch] = useState('')
  const [agentFilter, setAgentFilter] = useState('all')
  const [debouncedSearch, setDebouncedSearch] = useState('')

  const { prompts, loading, error, createPrompt, updatePrompt, deletePrompt, refetch } =
    usePrompts(debouncedSearch, agentFilter)

  // Modal state
  const [showForm, setShowForm] = useState(false)
  const [editingPrompt, setEditingPrompt] = useState<Prompt | null>(null)
  const [viewingPrompt, setViewingPrompt] = useState<Prompt | null>(null)

  // Debounce de busca
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  function handleSearchChange(value: string) {
    setSearch(value)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => setDebouncedSearch(value), 350)
  }

  function openCreate() {
    setEditingPrompt(null)
    setShowForm(true)
  }

  function openEdit(prompt: Prompt) {
    setViewingPrompt(null)
    setEditingPrompt(prompt)
    setShowForm(true)
  }

  function openView(prompt: Prompt) {
    setViewingPrompt(prompt)
  }

  function closeForm() {
    setShowForm(false)
    setEditingPrompt(null)
  }

  const handleSave = useCallback(async (data: CreatePromptData) => {
    if (editingPrompt) {
      await updatePrompt(editingPrompt.id, data)
    } else {
      await createPrompt(data)
    }
  }, [editingPrompt, createPrompt, updatePrompt])

  async function handleDelete(id: string) {
    try {
      await deletePrompt(id)
      toast.success('Prompt deletado.')
    } catch {
      toast.error('Erro ao deletar prompt.')
    }
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-bg)' }}>

      {/* Top bar */}
      <div
        className="sticky top-0 z-10 px-8 py-4 flex items-center justify-between gap-4"
        style={{
          background: 'rgba(8,8,15,0.85)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div>
          <h1 className="text-xl font-bold" style={{ color: 'var(--color-text)' }}>
            Meus Prompts
          </h1>
          <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
            {loading ? '...' : `${prompts.length} prompt${prompts.length !== 1 ? 's' : ''}`}
          </p>
        </div>

        <button onClick={openCreate} className="btn-accent flex items-center gap-2 text-sm">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Novo Prompt
        </button>
      </div>

      {/* Filtros */}
      <div className="px-8 py-4 flex items-center gap-3 flex-wrap">
        {/* Search */}
        <div className="relative flex-1 min-w-52 max-w-md">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="var(--color-text-subtle)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            className="input-dark pl-9"
            placeholder="Buscar por nome, descrição ou tag..."
            value={search}
            onChange={e => handleSearchChange(e.target.value)}
          />
        </div>

        {/* Agent filter */}
        <select
          className="input-dark"
          style={{ width: 'auto', minWidth: '160px' }}
          value={agentFilter}
          onChange={e => setAgentFilter(e.target.value)}
        >
          <option value="all">Todos os agentes</option>
          {AGENT_OPTIONS.map(a => (
            <option key={a.value} value={a.value}>{a.label}</option>
          ))}
        </select>

        {/* Clear filters */}
        {(search || agentFilter !== 'all') && (
          <button
            onClick={() => { setSearch(''); setDebouncedSearch(''); setAgentFilter('all') }}
            className="px-3 py-2 rounded-lg text-xs font-medium transition-colors"
            style={{
              background: 'var(--color-surface)',
              color: 'var(--color-text-muted)',
              border: '1px solid var(--color-border)',
            }}
          >
            Limpar filtros
          </button>
        )}
      </div>

      {/* Content */}
      <div className="px-8 pb-8">
        {error && (
          <div className="text-center py-16" style={{ color: 'var(--color-danger)' }}>
            <p>Erro ao carregar prompts: {error}</p>
            <button onClick={refetch} className="btn-accent mt-4 text-sm">Tentar novamente</button>
          </div>
        )}

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 card-grid">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="rounded-2xl animate-pulse"
                style={{
                  height: '240px',
                  background: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                }}
              />
            ))}
          </div>
        )}

        {!loading && !error && prompts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
              style={{ background: 'var(--color-accent-muted)', border: '1px solid rgba(124,106,255,0.2)' }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-hover)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="M2 17l10 5 10-5"/>
                <path d="M2 12l10 5 10-5"/>
              </svg>
            </div>
            <h3 className="font-semibold text-lg mb-2" style={{ color: 'var(--color-text)' }}>
              {debouncedSearch || agentFilter !== 'all' ? 'Nenhum resultado' : 'Nenhum prompt ainda'}
            </h3>
            <p className="text-sm mb-6 max-w-xs" style={{ color: 'var(--color-text-muted)' }}>
              {debouncedSearch || agentFilter !== 'all'
                ? 'Tente outros termos ou limpe os filtros.'
                : 'Comece criando seu primeiro prompt para centralizar sua biblioteca de IA.'}
            </p>
            {!debouncedSearch && agentFilter === 'all' && (
              <button onClick={openCreate} className="btn-accent text-sm">
                Criar primeiro prompt
              </button>
            )}
          </div>
        )}

        {!loading && !error && prompts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 card-grid">
            {prompts.map(prompt => (
              <PromptCard
                key={prompt.id}
                prompt={prompt}
                onEdit={openEdit}
                onDelete={handleDelete}
                onView={openView}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      {showForm && (
        <PromptForm
          prompt={editingPrompt}
          onSave={handleSave}
          onClose={closeForm}
        />
      )}

      {viewingPrompt && !showForm && (
        <PromptDetail
          prompt={viewingPrompt}
          onEdit={() => openEdit(viewingPrompt)}
          onClose={() => setViewingPrompt(null)}
        />
      )}
    </div>
  )
}
