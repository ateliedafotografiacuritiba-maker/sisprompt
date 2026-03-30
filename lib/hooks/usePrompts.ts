'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Prompt, CreatePromptData, UpdatePromptData } from '@/lib/types'

export function usePrompts(search?: string, agentFilter?: string) {
  const [prompts, setPrompts] = useState<Prompt[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const supabase = useMemo(() => createClient(), [])

  const fetchPrompts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      let query = supabase
        .from('prompts')
        .select('*')
        .order('created_at', { ascending: false })

      if (search && search.trim()) {
        query = query.or(
          `name.ilike.%${search}%,description.ilike.%${search}%,functionality.ilike.%${search}%`
        )
      }

      if (agentFilter && agentFilter !== 'all') {
        query = query.eq('agent', agentFilter)
      }

      const { data, error: err } = await query
      if (err) throw err
      setPrompts(data ?? [])
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar prompts')
    } finally {
      setLoading(false)
    }
  }, [search, agentFilter])

  useEffect(() => {
    fetchPrompts()
  }, [fetchPrompts])

  const createPrompt = async (data: CreatePromptData) => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('Não autenticado')

    const { error } = await supabase
      .from('prompts')
      .insert({ ...data, user_id: user.id })

    if (error) throw error
    await fetchPrompts()
  }

  const updatePrompt = async (id: string, data: UpdatePromptData) => {
    const { error } = await supabase
      .from('prompts')
      .update(data)
      .eq('id', id)

    if (error) throw error
    await fetchPrompts()
  }

  const deletePrompt = async (id: string) => {
    const { error } = await supabase
      .from('prompts')
      .delete()
      .eq('id', id)

    if (error) throw error
    await fetchPrompts()
  }

  const getPrompt = async (id: string): Promise<Prompt | null> => {
    const { data, error } = await supabase
      .from('prompts')
      .select('*')
      .eq('id', id)
      .single()

    if (error) return null
    return data
  }

  return { prompts, loading, error, createPrompt, updatePrompt, deletePrompt, getPrompt, refetch: fetchPrompts }
}
