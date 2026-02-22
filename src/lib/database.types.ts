export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      conversations: {
        Row: {
          ai_enabled: boolean
          campaign_id: string
          channel: string | null
          contact_id: string
          created_at: string
          id: string
          last_message_at: string | null
          last_message_content: string | null
          last_message_direction: string | null
          phone_number: string
          short_id: string | null
          status: string
          unread_count: number
          updated_at: string
          whatsapp_session_expires_at: string | null
        }
        Insert: {
          ai_enabled?: boolean
          campaign_id: string
          channel?: string | null
          contact_id: string
          created_at?: string
          id?: string
          last_message_at?: string | null
          last_message_content?: string | null
          last_message_direction?: string | null
          phone_number: string
          short_id?: string | null
          status?: string
          unread_count?: number
          updated_at?: string
          whatsapp_session_expires_at?: string | null
        }
        Update: {
          ai_enabled?: boolean
          campaign_id?: string
          channel?: string | null
          contact_id?: string
          created_at?: string
          id?: string
          last_message_at?: string | null
          last_message_content?: string | null
          last_message_direction?: string | null
          phone_number?: string
          short_id?: string | null
          status?: string
          unread_count?: number
          updated_at?: string
          whatsapp_session_expires_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversations_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      contacts: {
        Row: {
          campaign_id: string | null
          contact_list_id: string | null
          contact_status: string | null
          currency: string | null
          custom_fields: Json | null
          email: string | null
          first_name: string | null
          ghl_contact_id: string | null
          ghl_location_id: string | null
          ghl_synced_at: string | null
          id: string
          last_name: string | null
          moved_at: string | null
          opportunity_cost: number | null
          phone: string
          pipeline_stage_id: string | null
          preferred_channel: string | null
          team_id: string | null
        }
        Insert: {
          campaign_id?: string | null
          contact_list_id?: string | null
          contact_status?: string | null
          currency?: string | null
          custom_fields?: Json | null
          email?: string | null
          first_name?: string | null
          ghl_contact_id?: string | null
          ghl_location_id?: string | null
          ghl_synced_at?: string | null
          id?: string
          last_name?: string | null
          moved_at?: string | null
          opportunity_cost?: number | null
          phone: string
          pipeline_stage_id?: string | null
          preferred_channel?: string | null
          team_id?: string | null
        }
        Update: {
          campaign_id?: string | null
          contact_list_id?: string | null
          contact_status?: string | null
          currency?: string | null
          custom_fields?: Json | null
          email?: string | null
          first_name?: string | null
          ghl_contact_id?: string | null
          ghl_location_id?: string | null
          ghl_synced_at?: string | null
          id?: string
          last_name?: string | null
          moved_at?: string | null
          opportunity_cost?: number | null
          phone?: string
          pipeline_stage_id?: string | null
          preferred_channel?: string | null
          team_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contacts_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contacts_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          direction: string
          failure_reason: string | null
          id: string
          media_filename: string | null
          media_type: string | null
          media_url: string | null
          metadata: Json | null
          provider_message_id: string | null
          sent_by: string | null
          status: string
        }
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          direction: string
          failure_reason?: string | null
          id?: string
          media_filename?: string | null
          media_type?: string | null
          media_url?: string | null
          metadata?: Json | null
          provider_message_id?: string | null
          sent_by?: string | null
          status?: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          direction?: string
          failure_reason?: string | null
          id?: string
          media_filename?: string | null
          media_type?: string | null
          media_url?: string | null
          metadata?: Json | null
          provider_message_id?: string | null
          sent_by?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      campaigns: {
        Row: {
          agent_id: string | null
          channel: string | null
          created_at: string
          description: string | null
          id: string
          name: string
          slug: string
          status: string
          team_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          agent_id?: string | null
          channel?: string | null
          created_at?: string
          description?: string | null
          id?: string
          name: string
          slug: string
          status?: string
          team_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          agent_id?: string | null
          channel?: string | null
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          slug?: string
          status?: string
          team_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaigns_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      teams: {
        Row: {
          created_at: string | null
          id: string
          name: string
          slug: string
          tenant_id: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          name: string
          slug: string
          tenant_id?: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          name?: string
          slug?: string
          tenant_id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row']
export type InsertTables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Insert']
export type UpdateTables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Update']

// Convenience types
export type Conversation = Tables<'conversations'>
export type Contact = Tables<'contacts'>
export type Message = Tables<'messages'>
export type Campaign = Tables<'campaigns'>
export type Team = Tables<'teams'>

// Joined types for queries
export type ConversationWithContact = Conversation & {
  contacts: Contact | null
}
