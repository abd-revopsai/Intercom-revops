"use client"

import { useState, useEffect } from 'react'
import { supabase, DEMO_TEAM_ID } from '@/lib/supabase'
import type { Contact } from '@/lib/database.types'

export interface ContactDisplay {
  id: string
  name: string
  initials: string
  avatarColor: string
  email: string | null
  phone: string
  type: 'lead' | 'user'
  lastSeen: string
  firstSeen: string
  city: string
  status: string | null
}

// Generate consistent avatar colors based on name
function getAvatarColor(name: string): string {
  const colors = [
    '#3b82f6', // blue
    '#22c55e', // green
    '#ef4444', // red
    '#f59e0b', // amber
    '#8b5cf6', // purple
    '#f97316', // orange
    '#14b8a6', // teal
    '#ec4899', // pink
    '#6366f1', // indigo
    '#84cc16', // lime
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
  const diffMinutes = Math.floor(diffMs / (1000 * 60))
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffMinutes < 1) return 'now'
  if (diffMinutes < 60) return `${diffMinutes} minutes ago`
  if (diffHours < 24) return `${diffHours} hours ago`
  if (diffDays < 7) return `${diffDays} days ago`
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`
  return `${Math.floor(diffDays / 30)} months ago`
}

// Extract city from custom_fields or return Unknown
function extractCity(customFields: any): string {
  if (!customFields) return 'Unknown'
  if (typeof customFields === 'object' && customFields.city) {
    return customFields.city
  }
  return 'Unknown'
}

export function useContacts(teamId: string = DEMO_TEAM_ID) {
  const [contacts, setContacts] = useState<ContactDisplay[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const [counts, setCounts] = useState({
    allUsers: 0,
    allLeads: 0,
    active: 0,
    new: 0,
  })

  useEffect(() => {
    async function fetchContacts() {
      try {
        setLoading(true)

        const { data, error: fetchError } = await supabase
          .from('contacts')
          .select('*')
          .eq('team_id', teamId)
          .order('moved_at', { ascending: false, nullsFirst: false })

        if (fetchError) throw fetchError

        // Transform the data into display format
        const displayContacts: ContactDisplay[] = (data || []).map(contact => {
          const fullName = [contact.first_name, contact.last_name].filter(Boolean).join(' ') || contact.email || contact.phone

          return {
            id: contact.id,
            name: fullName,
            initials: getInitials(contact.first_name, contact.last_name),
            avatarColor: getAvatarColor(fullName),
            email: contact.email,
            phone: contact.phone,
            type: 'lead', // Default to lead for now
            lastSeen: formatRelativeTime(contact.moved_at),
            firstSeen: formatRelativeTime(contact.moved_at),
            city: extractCity(contact.custom_fields),
            status: contact.contact_status,
          }
        })

        // Calculate counts - for now all contacts are leads
        setCounts({
          allUsers: 0,
          allLeads: displayContacts.length,
          active: 0,
          new: 0,
        })

        setContacts(displayContacts)
        setError(null)
      } catch (err) {
        console.error('Error fetching contacts:', err)
        setError(err instanceof Error ? err : new Error('Failed to fetch contacts'))
      } finally {
        setLoading(false)
      }
    }

    fetchContacts()
  }, [teamId])

  return { contacts, loading, error, counts, refetch: () => {} }
}
