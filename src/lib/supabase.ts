import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types para o banco de dados
export interface MotivationalQuote {
  id: string
  text: string
  author: string
  category: string
  created_at: string
  is_active: boolean
}

export interface UserMotivationSettings {
  id: string
  user_id: string
  enabled: boolean
  notification_time: string
  last_shown_date: string | null
  created_at: string
  updated_at: string
}

export interface QuoteHistory {
  id: string
  user_id: string
  quote_id: string
  shown_at: string
  was_shared: boolean
}
