'use client'

import { useState, useEffect, useRef } from 'react'
import { toast } from 'sonner'
import type { Prompt, CreatePromptData } from '@/lib/types'
import { AGENT_OPTIONS, FUNCTIONALITY_OPTIONS } from '@/lib/types'

interface PromptFormProps {
  prompt?: Prompt | null
  onSave: (data: CreatePromptData) => Promise<void>
  onClose: () => void
}

export default function PromptForm({ prompt, onSave, onClose }: PromptFormProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const [loading, setLoading] = useState(false)
  const [tagInput, setTagInput] = useState('')

  const [form, setForm] = useState<CreatePromptData>({
    name: '',
    description: '',
    functionality: '',
    tags: [],
    agent: '',
    prompt_text: '',
    is_public: false,
  })

  useEffect(() => {
    if (prompt) {
      setForm({
        name: prompt.name,
        description: prompt.description ?? '',
        functionality: prompt.functionality ?? '',
        tags: prompt.tags ?? [],
        agent: prompt.agent ?? '',
        prompt_text: prompt.prompt_text,
        is_public: prompt.is_public,
      })
    }
  }, [prompt])

  function addTag() {
    const t = tagInput.trim().toLowerCase().replace(/\s+/g, '-')
    if (t && !form.tags.includes(t)) {
      setForm(f => ({ ...f, tags: [...f.tags, t] }))
    }
    setTagInput('')
  }

  function removeTag(tag: string) {
    setForm(f => ({ ...f, tags: f.tags.filter(t => t !== tag) }))
  }

  function handleTagKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      addTag()
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name.trim()) { toast.error('Nome é obrigatório.'); return }
    if (!form.prompt_text.trim()) { toast.error('O texto do prompt é obrigatório.'); return }
    setLoading(true)
    try {
      await onSave(form)
      toast.success(prompt ? 'Prompt atualizado!' : 'Prompt criado!')
      onClose()
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Erro ao salvar.')
    } finally {
      setLoading(false)
    }
  }

  function handleOverlayClick(e: React.MouseEvent) {
    if (e.target === overlayRef.current) onClose()
  }

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-fadein"
        style={{
          background: 'var(--color-card)',
          border: '1px solid var(--color-border)',
          borderRadius: '16px',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-5"
          style={{ borderBottom: '1px solid var(--color-border)' }}
        >
          <h2 className="font-bold text-lg" style={{ color: 'var(--color-text)' }}>
            {prompt ? 'Editar Prompt' : 'Novo Prompt'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg transition-colors"
            style={{ color: 'var(--color-text-muted)' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-surface)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5">

          {/* Nome */}
          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
              Nome do Prompt / Agente *
            </label>
            <input
              className="input-dark"
              placeholder="Ex: Code Reviewer Senior"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              required
            />
          </div>

          {/* Descrição */}
          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
              Descrição
            </label>
            <input
              className="input-dark"
              placeholder="O que esse prompt faz em poucas palavras"
              value={form.description ?? ''}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
            />
          </div>

          {/* Funcionalidade + Agente */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
                Funcionalidade
              </label>
              <select
                className="input-dark"
                value={form.functionality ?? ''}
                onChange={e => setForm(f => ({ ...f, functionality: e.target.value }))}
              >
                <option value="">Selecione...</option>
                {FUNCTIONALITY_OPTIONS.map(f => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
                Agente Alvo
              </label>
              <select
                className="input-dark"
                value={form.agent ?? ''}
                onChange={e => setForm(f => ({ ...f, agent: e.target.value }))}
              >
                <option value="">Selecione...</option>
                {AGENT_OPTIONS.map(a => (
                  <option key={a.value} value={a.value}>{a.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
              Tags
            </label>
            <div className="flex gap-2 mb-2">
              <input
                className="input-dark flex-1"
                placeholder="Ex: python, frontend, debug — pressione Enter"
                value={tagInput}
                onChange={e => setTagInput(e.target.value)}
                onKeyDown={handleTagKeyDown}
              />
              <button
                type="button"
                onClick={addTag}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                style={{
                  background: 'var(--color-accent-muted)',
                  color: 'var(--color-accent-hover)',
                  border: '1px solid rgba(124,106,255,0.25)',
                }}
              >
                Adicionar
              </button>
            </div>
            {form.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {form.tags.map(tag => (
                  <span key={tag} className="tag-chip" style={{ cursor: 'pointer' }} onClick={() => removeTag(tag)}>
                    #{tag}
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Texto do Prompt */}
          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
              Texto do Prompt *
            </label>
            <textarea
              className="input-dark resize-none"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '13px',
                lineHeight: 1.7,
                minHeight: '180px',
              }}
              placeholder="Cole ou escreva o seu prompt aqui..."
              value={form.prompt_text}
              onChange={e => setForm(f => ({ ...f, prompt_text: e.target.value }))}
              required
            />
          </div>

          {/* Ações */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              style={{
                background: 'var(--color-surface)',
                color: 'var(--color-text-muted)',
                border: '1px solid var(--color-border)',
              }}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn-accent px-6 py-2.5 text-sm"
              disabled={loading}
              style={{ opacity: loading ? 0.7 : 1 }}
            >
              {loading ? 'Salvando...' : (prompt ? 'Salvar alterações' : 'Criar Prompt')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
