import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, quoteId } = body

    if (!userId || !quoteId) {
      return NextResponse.json(
        { error: 'userId e quoteId são obrigatórios' },
        { status: 400 }
      )
    }

    // Atualizar o histórico marcando que foi compartilhado
    const { error } = await supabase
      .from('quote_history')
      .update({ was_shared: true })
      .eq('user_id', userId)
      .eq('quote_id', quoteId)
      .gte('shown_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()) // Últimas 24h

    if (error) {
      console.error('Erro ao registrar compartilhamento:', error)
      return NextResponse.json(
        { error: 'Erro ao registrar compartilhamento' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Compartilhamento registrado'
    })
  } catch (error) {
    console.error('Erro na API:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
