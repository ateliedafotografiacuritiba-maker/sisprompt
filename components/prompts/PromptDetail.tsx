'use client'

import { useState, useRef } from 'react'
import { toast } from 'sonner'
import type { Prompt } from '@/lib/types'
import { getAgentOption } from '@/lib/types'

interface PromptDetailProps {
  prompt: Prompt
  onEdit: () => void
  onClose: () => void
}

export default function PromptDetail({ prompt, onEdit, onClose }: PromptDetailProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const [copied, setCopied] = useState(false)
  const agentOpt = getAgentOption(prompt.agent)

  async function handleCopy() {
    await navigator.clipboard.writeText(prompt.prompt_text)
    setCopied(true)
    toast.success('Prompt copiado para a área de transferência!')
    setTimeout(() => setCopied(false), 2500)
  }

  function handleOverlayClick(e: React.MouseEvent) {
    if (e.target === overlayRef.current) onClose()
  }

  const createdAt = new Date(prompt.created_at).toLocaleDateString('pt-BR', {
    day: '2-digit', month: 'short', year: 'numeric',
  })

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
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
          className="flex items-start justify-between gap-4 px-6 py-5"
          style={{ borderBottom: '1px solid var(--color-border)' }}
        >
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h2 className="font-bold text-lg" style={{ color: 'var(--color-text)' }}>
                {prompt.name}
              </h2>
              {prompt.agent && (
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-md"
                  style={{
                    background: agentOpt.bg,
                    color: agentOpt.color,
                    border: `1px solid ${agentOpt.color}33`,
                  }}
                >
                  {agentOpt.label}
                </span>
              )}
            </div>
            {prompt.description && (
              <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                {prompt.description}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg shrink-0 transition-colors"
            style={{ color: 'var(--color-text-muted)' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-surface)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Meta */}
        {(prompt.functionality || prompt.tags?.length > 0) && (
          <div
            className="flex items-center flex-wrap gap-3 px-6 py-3"
            style={{ borderBottom: '1px solid var(--color-border)' }}
          >
            {prompt.functionality && (
              <span className="text-xs px-2.5 py-1 rounded-md" style={{
                background: 'var(--color-surface)',
                color: 'var(--color-text-muted)',
                border: '1px solid var(--color-border)',
              }}>
                {prompt.functionality}
              </span>
            )}
            {prompt.tags?.map(tag => (
              <span key={tag} className="tag-chip">#{tag}</span>
            ))}
          </div>
        )}

        {/* Prompt Text */}
        <div className="px-6 py-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--color-text-subtle)' }}>
              Texto do Prompt
            </span>
            <div className="flex items-center gap-2">
              <span className="text-xs" style={{ color: 'var(--color-text-subtle)' }}>
                {prompt.prompt_text.length} chars
              </span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                style={{
                  background: copied ? 'rgba(16,185,129,0.15)' : 'var(--color-accent-muted)',
                  color: copied ? 'var(--color-success)' : 'var(--color-accent-hover)',
                  border: copied ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(124,106,255,0.25)',
                }}
              >
                {copied ? (
                  <>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Copiado!
                  </>
                ) : (
                  <>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                    </svg>
                    Copiar
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="prompt-block">
            {prompt.prompt_text}
          </div>
        </div>

        {/* Footer */}
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{ borderTop: '1px solid var(--color-border)' }}
        >
          <span className="text-xs" style={{ color: 'var(--color-text-subtle)' }}>
            Criado em {createdAt}
          </span>
          <button
            onClick={onEdit}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            style={{
              background: 'var(--color-surface)',
              color: 'var(--color-text-muted)',
              border: '1px solid var(--color-border)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'var(--color-border-hover)'
              e.currentTarget.style.color = 'var(--color-text)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--color-border)'
              e.currentTarget.style.color = 'var(--color-text-muted)'
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
            Editar
          </button>
        </div>
      </div>
    </div>
  )
}
