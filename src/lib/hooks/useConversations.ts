"use client"

import { useState, useEffect } from 'react'
import { supabase, DEMO_TEAM_ID } from '@/lib/supabase'
import type { ConversationWithContact } from '@/lib/database.types'

export interface ConversationDisplay {
  id: string
  name: string
  initials: string
  avatarColor: string
  avatarImage?: string
  preview: string
  time: string
  hasReplyIcon?: boolean
  channel: string | null
  unreadCount: number
  status: string
  contactId: string
  contactEmail: string | null
  contactPhone: string
  pipelineStageId: string | null
}

// Generate consistent avatar colors based on name
function getAvatarColor(name: string): string {
  const colors = [
    '#93c5fd', // blue
    '#86efac', // green
    '#fca5a5', // red
    '#fcd34d', // yellow
    '#c4b5fd', // purple
    '#fdba74', // orange
    '#5eead4', // teal
    '#f9a8d4', // pink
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
  if (!dateString) return ''

  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMinutes = Math.floor(diffMs / (1000 * 60))
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffMinutes < 1) return 'now'
  if (diffMinutes < 60) return `${diffMinutes}m`
  if (diffHours < 24) return `${diffHours}h`
  if (diffDays < 7) return `${diffDays}d`
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w`
  return `${Math.floor(diffDays / 30)}mo`
}

// Truncate preview text
function truncatePreview(text: string | null, maxLength: number = 30): string {
  if (!text) return 'No messages yet'
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

export function useConversations(teamId: string = DEMO_TEAM_ID) {
  const [conversations, setConversations] = useState<ConversationDisplay[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    async function fetchConversations() {
      try {
        setLoading(true)

        // Fetch conversations with contact data joined
        // Use inner join syntax with !inner to filter by team_id on the contacts table
        const { data, error: fetchError } = await supabase
          .from('conversations')
          .select(`
            *,
            contacts!inner (
              id,
              first_name,
              last_name,
              email,
              phone,
              pipeline_stage_id,
              team_id
            )
          `)
          .eq('contacts.team_id', teamId)
          .order('last_message_at', { ascending: false, nullsFirst: false })
          .limit(50)

        if (fetchError) throw fetchError

        // Transform the data into display format
        const displayConversations: ConversationDisplay[] = (data || [])
          .filter(conv => conv.contacts) // Only include conversations with valid contacts
          .map(conv => {
            const contact = conv.contacts as any
            const fullName = [contact.first_name, contact.last_name].filter(Boolean).join(' ') || 'Unknown'

            return {
              id: conv.id,
              name: fullName,
              initials: getInitials(contact.first_name, contact.last_name),
              avatarColor: getAvatarColor(fullName),
              preview: truncatePreview(conv.last_message_content),
              time: formatRelativeTime(conv.last_message_at),
              hasReplyIcon: conv.last_message_direction === 'outbound',
              channel: conv.channel,
              unreadCount: conv.unread_count,
              status: conv.status,
              contactId: contact.id,
              contactEmail: contact.email,
              contactPhone: contact.phone,
              pipelineStageId: contact.pipeline_stage_id,
            }
          })

        setConversations(displayConversations)
        setError(null)
      } catch (err) {
        console.error('Error fetching conversations:', err)
        setError(err instanceof Error ? err : new Error('Failed to fetch conversations'))
      } finally {
        setLoading(false)
      }
    }

    fetchConversations()
  }, [teamId])

  return { conversations, loading, error, refetch: () => {} }
}

export interface MessageDisplay {
  id: string
  type: "admin" | "user" | "bot"
  content: string
  timestamp: string
  sender?: string
  seen?: boolean
  avatar?: string
  channel?: string
}

// Format relative time for messages
function formatMessageTime(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMinutes = Math.floor(diffMs / (1000 * 60))
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffMinutes < 1) return 'now'
  if (diffMinutes < 60) return `${diffMinutes}m`
  if (diffHours < 24) return `${diffHours}h`
  if (diffDays < 7) return `${diffDays}d`
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w`
  return `${Math.floor(diffDays / 30)}mo`
}

export function useMessages(conversationId: string | null, conversationChannel?: string | null) {
  const [messages, setMessages] = useState<MessageDisplay[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    async function fetchMessages() {
      if (!conversationId) {
        setMessages([])
        setLoading(false)
        return
      }

      try {
        setLoading(true)

        const { data, error: fetchError } = await supabase
          .from('messages')
          .select('*')
          .eq('conversation_id', conversationId)
          .order('created_at', { ascending: true })

        if (fetchError) throw fetchError

        // Transform messages to display format
        const displayMessages: MessageDisplay[] = (data || []).map(msg => {
          // Determine message type based on direction and sent_by
          let type: "admin" | "user" | "bot" = "user"
          if (msg.direction === 'outbound') {
            type = msg.sent_by === 'ai' ? 'bot' : 'admin'
          }

          // Get channel from message metadata or fall back to conversation channel
          const messageChannel = ((msg.metadata as Record<string, unknown>)?.source as string) || conversationChannel || undefined

          return {
            id: msg.id,
            type,
            content: msg.content,
            timestamp: formatMessageTime(msg.created_at),
            sender: msg.sent_by === 'ai' ? 'AI Agent' : msg.sent_by || undefined,
            seen: msg.status === 'read',
            channel: messageChannel,
          }
        })

        setMessages(displayMessages)
        setError(null)
      } catch (err) {
        console.error('Error fetching messages:', err)
        setError(err instanceof Error ? err : new Error('Failed to fetch messages'))
      } finally {
        setLoading(false)
      }
    }

    fetchMessages()
  }, [conversationId, conversationChannel])

  return { messages, loading, error }
}

export function useConversation(conversationId: string | null) {
  const [conversation, setConversation] = useState<ConversationDisplay | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    async function fetchConversation() {
      if (!conversationId) {
        setConversation(null)
        setLoading(false)
        return
      }

      try {
        setLoading(true)

        const { data, error: fetchError } = await supabase
          .from('conversations')
          .select(`
            *,
            contacts (
              id,
              first_name,
              last_name,
              email,
              phone,
              pipeline_stage_id,
              team_id
            )
          `)
          .eq('id', conversationId)
          .single()

        if (fetchError) throw fetchError

        if (data && data.contacts) {
          const contact = data.contacts as any
          const fullName = [contact.first_name, contact.last_name].filter(Boolean).join(' ') || 'Unknown'

          setConversation({
            id: data.id,
            name: fullName,
            initials: getInitials(contact.first_name, contact.last_name),
            avatarColor: getAvatarColor(fullName),
            preview: truncatePreview(data.last_message_content),
            time: formatRelativeTime(data.last_message_at),
            hasReplyIcon: data.last_message_direction === 'outbound',
            channel: data.channel,
            unreadCount: data.unread_count,
            status: data.status,
            contactId: contact.id,
            contactEmail: contact.email,
            contactPhone: contact.phone,
            pipelineStageId: contact.pipeline_stage_id,
          })
        }

        setError(null)
      } catch (err) {
        console.error('Error fetching conversation:', err)
        setError(err instanceof Error ? err : new Error('Failed to fetch conversation'))
      } finally {
        setLoading(false)
      }
    }

    fetchConversation()
  }, [conversationId])

  return { conversation, loading, error }
}
