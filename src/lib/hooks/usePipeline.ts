"use client"

import { useState, useEffect } from 'react'
import { supabase, DEMO_TEAM_ID } from '@/lib/supabase'
import type { Contact } from '@/lib/database.types'

// Pipeline stage definition
export interface PipelineStage {
  id: string
  name: string
  color: string
  order: number
}

// Contact card for pipeline
export interface PipelineContact {
  id: string
  name: string
  initials: string
  avatarColor: string
  email: string | null
  phone: string
  stageId: string
  value: number
  movedAt: string
  currency: string
}

// Default pipeline stages
const DEFAULT_STAGES: PipelineStage[] = [
  { id: 'new', name: 'New Lead', color: '#3b82f6', order: 0 },
  { id: 'contacted', name: 'Contacted', color: '#f59e0b', order: 1 },
  { id: 'qualified', name: 'Qualified', color: '#8b5cf6', order: 2 },
  { id: 'proposal', name: 'Proposal Sent', color: '#ec4899', order: 3 },
  { id: 'negotiation', name: 'Negotiation', color: '#f97316', order: 4 },
  { id: 'won', name: 'Won', color: '#22c55e', order: 5 },
  { id: 'lost', name: 'Lost', color: '#ef4444', order: 6 },
]

// Generate consistent avatar colors based on name
function getAvatarColor(name: string): string {
  const colors = [
    '#3b82f6', '#22c55e', '#ef4444', '#f59e0b', '#8b5cf6',
    '#f97316', '#14b8a6', '#ec4899', '#6366f1', '#84cc16',
  ]
  const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  return colors[hash % colors.length]
}

// Get initials from name
function getInitials(firstName: string | null, lastName: string | null): string {
  const first = firstName?.charAt(0)?.toUpperCase() || ''
  const last = lastName?.charAt(0)?.toUpperCase() || ''
  return first + last || '??'
}

// Format relative time
function formatRelativeTime(dateString: string | null): string {
  if (!dateString) return 'Unknown'

  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays < 1) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays} days ago`
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`
  return `${Math.floor(diffDays / 30)} months ago`
}

// Assign contacts to stages based on their data
function assignStage(contact: Contact): string {
  // If contact has a pipeline_stage_id, use it
  if (contact.pipeline_stage_id) {
    return contact.pipeline_stage_id
  }

  // Otherwise, distribute based on contact status or other criteria
  const status = contact.contact_status?.toLowerCase() || ''

  if (status.includes('won') || status.includes('closed')) return 'won'
  if (status.includes('lost')) return 'lost'
  if (status.includes('negotiat')) return 'negotiation'
  if (status.includes('proposal')) return 'proposal'
  if (status.includes('qualified')) return 'qualified'
  if (status.includes('contact')) return 'contacted'

  // Default: distribute contacts across stages for demo purposes
  const hash = contact.id.charCodeAt(0) % 5
  return ['new', 'contacted', 'qualified', 'proposal', 'negotiation'][hash]
}

export function usePipeline(teamId: string = DEMO_TEAM_ID) {
  const [contacts, setContacts] = useState<PipelineContact[]>([])
  const [stages, setStages] = useState<PipelineStage[]>(DEFAULT_STAGES)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    async function fetchPipelineData() {
      try {
        setLoading(true)

        const { data, error: fetchError } = await supabase
          .from('contacts')
          .select('*')
          .eq('team_id', teamId)
          .order('moved_at', { ascending: false, nullsFirst: false })

        if (fetchError) throw fetchError

        // Transform contacts into pipeline format
        const pipelineContacts: PipelineContact[] = (data || []).map(contact => {
          const fullName = [contact.first_name, contact.last_name].filter(Boolean).join(' ') ||
                          contact.email ||
                          contact.phone

          return {
            id: contact.id,
            name: fullName,
            initials: getInitials(contact.first_name, contact.last_name),
            avatarColor: getAvatarColor(fullName),
            email: contact.email,
            phone: contact.phone,
            stageId: assignStage(contact),
            value: contact.opportunity_cost || Math.floor(Math.random() * 10000) + 1000,
            movedAt: formatRelativeTime(contact.moved_at),
            currency: contact.currency || 'USD',
          }
        })

        setContacts(pipelineContacts)
        setError(null)
      } catch (err) {
        console.error('Error fetching pipeline data:', err)
        setError(err instanceof Error ? err : new Error('Failed to fetch pipeline data'))
      } finally {
        setLoading(false)
      }
    }

    fetchPipelineData()
  }, [teamId])

  // Move contact to a different stage
  const moveContact = async (contactId: string, newStageId: string) => {
    // Optimistically update the UI
    setContacts(prev =>
      prev.map(contact =>
        contact.id === contactId
          ? { ...contact, stageId: newStageId, movedAt: 'Just now' }
          : contact
      )
    )

    // Update in database (optional - would need pipeline_stage_id column)
    try {
      await supabase
        .from('contacts')
        .update({ pipeline_stage_id: newStageId, moved_at: new Date().toISOString() })
        .eq('id', contactId)
    } catch (err) {
      console.error('Error updating contact stage:', err)
      // Could revert the optimistic update here if needed
    }
  }

  // Get contacts grouped by stage
  const getContactsByStage = () => {
    const grouped: Record<string, PipelineContact[]> = {}
    stages.forEach(stage => {
      grouped[stage.id] = contacts.filter(c => c.stageId === stage.id)
    })
    return grouped
  }

  // Get stage totals
  const getStageTotals = () => {
    const totals: Record<string, { count: number; value: number }> = {}
    stages.forEach(stage => {
      const stageContacts = contacts.filter(c => c.stageId === stage.id)
      totals[stage.id] = {
        count: stageContacts.length,
        value: stageContacts.reduce((sum, c) => sum + c.value, 0),
      }
    })
    return totals
  }

  return {
    contacts,
    stages,
    loading,
    error,
    moveContact,
    getContactsByStage,
    getStageTotals,
    totalValue: contacts.reduce((sum, c) => sum + c.value, 0),
    totalContacts: contacts.length,
  }
}
