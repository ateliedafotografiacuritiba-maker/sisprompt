'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import type { Prompt } from '@/lib/types'
import { getAgentOption } from '@/lib/types'

interface PromptCardProps {
  prompt: Prompt
  onEdit: (prompt: Prompt) => void
  onDelete: (id: string) => void
  onView: (prompt: Prompt) => void
}

export default function PromptCard({ prompt, onEdit, onDelete, onView }: PromptCardProps) {
  const [copied, setCopied] = useState(false)
  const agentOpt = getAgentOption(prompt.agent)

  async function handleCopy(e: React.MouseEvent) {
    e.stopPropagation()
    await navigator.clipboard.writeText(prompt.prompt_text)
    setCopied(true)
    toast.success('Prompt copiado!')
    setTimeout(() => setCopied(false), 2000)
  }

  function handleEdit(e: React.MouseEvent) {
    e.stopPropagation()
    onEdit(prompt)
  }

  function handleDelete(e: React.MouseEvent) {
    e.stopPropagation()
    if (confirm(`Deletar "${prompt.name}"?`)) {
      onDelete(prompt.id)
    }
  }

  return (
    <div
      className="glass-card animate-fadein cursor-pointer flex flex-col"
      style={{ padding: '20px' }}
      onClick={() => onView(prompt)}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className="font-semibold text-sm leading-snug line-clamp-2" style={{ color: 'var(--color-text)' }}>
          {prompt.name}
        </h3>
        {prompt.agent && (
          <span
            className="shrink-0 text-xs font-semibold px-2 py-0.5 rounded-md"
            style={{
              background: agentOpt.bg,
              color: agentOpt.color,
              border: `1px solid ${agentOpt.color}33`,
              fontSize: '11px',
            }}
          >
            {agentOpt.label}
          </span>
        )}
      </div>

      {/* Description */}
      {prompt.description && (
        <p className="text-xs line-clamp-2 mb-3" style={{ color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
          {prompt.description}
        </p>
      )}

      {/* Prompt preview */}
      <div
        className="rounded-lg px-3 py-2 mb-3 text-xs line-clamp-3 flex-1"
        style={{
          background: '#0a0a14',
          border: '1px solid var(--color-border)',
          fontFamily: 'var(--font-mono)',
          color: '#94a3b8',
          lineHeight: 1.6,
        }}
      >
        {prompt.prompt_text}
      </div>

      {/* Tags */}
      {prompt.tags && prompt.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {prompt.tags.slice(0, 4).map(tag => (
            <span key={tag} className="tag-chip">#{tag}</span>
          ))}
          {prompt.tags.length > 4 && (
            <span className="tag-chip" style={{ opacity: 0.6 }}>+{prompt.tags.length - 4}</span>
          )}
        </div>
      )}

      {/* Footer */}
      <div
        className="flex items-center justify-between pt-3"
        style={{ borderTop: '1px solid var(--color-border)' }}
      >
        <span className="text-xs" style={{ color: 'var(--color-text-subtle)' }}>
          {prompt.functionality ?? '—'}
        </span>

        <div className="flex items-center gap-1">
          {/* Copy */}
          <button
            onClick={handleCopy}
            title="Copiar prompt"
            className="p-1.5 rounded-lg transition-colors"
            style={{
              color: copied ? 'var(--color-success)' : 'var(--color-text-muted)',
              background: 'transparent',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-surface)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
          >
            {copied ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
              </svg>
            )}
          </button>

          {/* Edit */}
          <button
            onClick={handleEdit}
            title="Editar"
            className="p-1.5 rounded-lg transition-colors"
            style={{ color: 'var(--color-text-muted)', background: 'transparent' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-surface)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </button>

          {/* Delete */}
          <button
            onClick={handleDelete}
            title="Deletar"
            className="p-1.5 rounded-lg transition-colors"
            style={{ color: 'var(--color-text-muted)', background: 'transparent' }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(239,68,68,0.1)'
              e.currentTarget.style.color = 'var(--color-danger)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.color = 'var(--color-text-muted)'
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6"/><path d="M14 11v6"/>
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
