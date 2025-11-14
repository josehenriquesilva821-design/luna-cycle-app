import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// GET - Buscar configurações do usuário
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

    const { data, error } = await supabase
      .from('user_motivation_settings')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (error && error.code !== 'PGRST116') { // PGRST116 = not found
      console.error('Erro ao buscar configurações:', error)
      return NextResponse.json(
        { error: 'Erro ao buscar configurações' },
        { status: 500 }
      )
    }

    // Se não existe, retornar configurações padrão
    if (!data) {
      return NextResponse.json({
        settings: {
          enabled: false,
          notification_time: '08:00',
          last_shown_date: null
        },
        success: true
      })
    }

    return NextResponse.json({
      settings: data,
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

// POST - Salvar/atualizar configurações
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, enabled, notificationTime, lastShownDate } = body

    if (!userId) {
      return NextResponse.json(
        { error: 'userId é obrigatório' },
        { status: 400 }
      )
    }

    // Verificar se já existe configuração
    const { data: existing } = await supabase
      .from('user_motivation_settings')
      .select('id')
      .eq('user_id', userId)
      .single()

    let result

    if (existing) {
      // Atualizar existente
      result = await supabase
        .from('user_motivation_settings')
        .update({
          enabled: enabled ?? false,
          notification_time: notificationTime ?? '08:00',
          last_shown_date: lastShownDate,
          updated_at: new Date().toISOString()
        })
        .eq('user_id', userId)
        .select()
        .single()
    } else {
      // Criar novo
      result = await supabase
        .from('user_motivation_settings')
        .insert({
          user_id: userId,
          enabled: enabled ?? false,
          notification_time: notificationTime ?? '08:00',
          last_shown_date: lastShownDate
        })
        .select()
        .single()
    }

    if (result.error) {
      console.error('Erro ao salvar configurações:', result.error)
      return NextResponse.json(
        { error: 'Erro ao salvar configurações' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      settings: result.data,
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
