import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        { error: 'userId é obrigatório' },
        { status: 400 }
      )
    }

    // Buscar frases já mostradas para este usuário nos últimos 50 dias
    const { data: history } = await supabase
      .from('quote_history')
      .select('quote_id')
      .eq('user_id', userId)
      .gte('shown_at', new Date(Date.now() - 50 * 24 * 60 * 60 * 1000).toISOString())

    const shownQuoteIds = history?.map(h => h.quote_id) || []

    // Buscar uma frase que não foi mostrada recentemente
    let { data: quotes, error } = await supabase
      .from('motivational_quotes')
      .select('*')
      .eq('is_active', true)
      .not('id', 'in', `(${shownQuoteIds.join(',')})`)
      .limit(10)

    // Se todas as frases foram mostradas, resetar e buscar qualquer uma
    if (!quotes || quotes.length === 0) {
      const result = await supabase
        .from('motivational_quotes')
        .select('*')
        .eq('is_active', true)
        .limit(10)
      
      quotes = result.data
      error = result.error
    }

    if (error) {
      console.error('Erro ao buscar frases:', error)
      return NextResponse.json(
        { error: 'Erro ao buscar frase do dia' },
        { status: 500 }
      )
    }

    if (!quotes || quotes.length === 0) {
      return NextResponse.json(
        { error: 'Nenhuma frase disponível' },
        { status: 404 }
      )
    }

    // Selecionar uma frase aleatória
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)]

    // Registrar no histórico
    await supabase.from('quote_history').insert({
      user_id: userId,
      quote_id: randomQuote.id,
      shown_at: new Date().toISOString(),
      was_shared: false
    })

    return NextResponse.json({
      quote: randomQuote,
      success: true
    })
  } catch (error) {
    console.error('Erro na API:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
