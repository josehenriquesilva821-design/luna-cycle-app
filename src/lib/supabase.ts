import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Tipos para o banco de dados
export interface PaymentMethod {
  id: string
  user_id: string
  type: 'credit_card' | 'apple_pay' | 'google_pay' | 'pix'
  card_last_four?: string
  card_brand?: string
  is_default: boolean
  created_at: string
}

export interface Subscription {
  id: string
  user_id: string
  plan_type: 'monthly' | 'annual'
  status: 'active' | 'cancelled' | 'expired'
  payment_method_id: string
  amount: number
  currency: string
  next_billing_date: string
  created_at: string
  updated_at: string
}

export interface Payment {
  id: string
  user_id: string
  subscription_id: string
  amount: number
  currency: string
  status: 'pending' | 'completed' | 'failed'
  payment_method: string
  created_at: string
}
