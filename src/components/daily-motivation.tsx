"use client"

import { useState, useEffect } from 'react'
import { Share2, Bell, BellOff, Clock, X, Sparkles, Loader2 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface MotivationSettings {
  enabled: boolean
  notificationTime: string
  lastShownDate: string
}

interface Quote {
  id: string
  text: string
  author: string
  category: string
}

export function DailyMotivation() {
  const [settings, setSettings] = useState<MotivationSettings>({
    enabled: false,
    notificationTime: '08:00',
    lastShownDate: ''
  })
  const [todayQuote, setTodayQuote] = useState<Quote | null>(null)
  const [showSettings, setShowSettings] = useState(false)
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default')
  const [loading, setLoading] = useState(false)
  const [userId, setUserId] = useState<string>('')

  useEffect(() => {
    // Obter ou criar userId
    let storedUserId = localStorage.getItem('lunaUserId')
    if (!storedUserId) {
      storedUserId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      localStorage.setItem('lunaUserId', storedUserId)
    }
    setUserId(storedUserId)

    // Registrar Service Worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').then(
        (registration) => {
          console.log('Service Worker registrado:', registration)
        },
        (error) => {
          console.error('Erro ao registrar Service Worker:', error)
        }
      )
    }

    // Carregar configurações
    loadSettings(storedUserId)

    // Verificar permissão de notificação
    if ('Notification' in window) {
      setNotificationPermission(Notification.permission)
    }

    // Verificar horário para notificação
    const interval = setInterval(() => checkNotificationTime(), 60000)
    return () => clearInterval(interval)
  }, [])

  const loadSettings = async (uid: string) => {
    try {
      // Tentar carregar do servidor
      const response = await fetch(`/api/motivation/settings?userId=${uid}`)
      if (response.ok) {
        const data = await response.json()
        if (data.success && data.settings) {
          setSettings(data.settings)
          
          // Verificar se deve mostrar frase de hoje
          const today = new Date().toDateString()
          if (data.settings.enabled && data.settings.last_shown_date !== today) {
            await loadTodayQuote(uid)
          }
        }
      } else {
        // Fallback para localStorage
        loadSettingsFromLocalStorage()
      }
    } catch (error) {
      console.error('Erro ao carregar configurações:', error)
      loadSettingsFromLocalStorage()
    }
  }

  const loadSettingsFromLocalStorage = () => {
    const savedSettings = localStorage.getItem('lunaMotivationSettings')
    if (savedSettings) {
      const parsed = JSON.parse(savedSettings)
      setSettings(parsed)
      
      const today = new Date().toDateString()
      if (parsed.enabled && parsed.lastShownDate !== today) {
        loadTodayQuoteFromLocalStorage()
      } else if (parsed.lastShownDate === today) {
        const savedQuote = localStorage.getItem('lunaTodayQuote')
        if (savedQuote) {
          setTodayQuote(JSON.parse(savedQuote))
        }
      }
    }
  }

  const loadTodayQuote = async (uid: string) => {
    try {
      setLoading(true)
      const response = await fetch(`/api/motivation/daily-quote?userId=${uid}`)
      
      if (response.ok) {
        const data = await response.json()
        if (data.success && data.quote) {
          setTodayQuote(data.quote)
          localStorage.setItem('lunaTodayQuote', JSON.stringify(data.quote))
          
          // Atualizar última data mostrada
          await updateLastShownDate(uid)
        }
      } else {
        // Fallback para frases locais
        loadTodayQuoteFromLocalStorage()
      }
    } catch (error) {
      console.error('Erro ao carregar frase:', error)
      loadTodayQuoteFromLocalStorage()
    } finally {
      setLoading(false)
    }
  }

  const loadTodayQuoteFromLocalStorage = () => {
    const localQuotes = [
      { id: '1', text: 'Você é mais forte do que imagina. Cada desafio superado é prova disso.', author: 'Anônimo', category: 'força' },
      { id: '2', text: 'Seu corpo é sábio. Ouça-o, respeite-o, ame-o.', author: 'Anônimo', category: 'autocuidado' },
      { id: '3', text: 'Mulheres fortes não nascem prontas. Elas se constroem a cada dia.', author: 'Anônimo', category: 'empoderamento' },
      { id: '4', text: 'Você não precisa ser perfeita para ser incrível.', author: 'Anônimo', category: 'autoestima' },
      { id: '5', text: 'Seu ciclo não te define. Você é muito mais do que seus hormônios.', author: 'Anônimo', category: 'ciclo' }
    ]
    
    const daysSinceEpoch = Math.floor(new Date().getTime() / (1000 * 60 * 60 * 24))
    const quoteIndex = daysSinceEpoch % localQuotes.length
    const quote = localQuotes[quoteIndex]
    
    setTodayQuote(quote)
    localStorage.setItem('lunaTodayQuote', JSON.stringify(quote))
    
    const today = new Date().toDateString()
    const newSettings = { ...settings, lastShownDate: today }
    setSettings(newSettings)
    localStorage.setItem('lunaMotivationSettings', JSON.stringify(newSettings))
  }

  const updateLastShownDate = async (uid: string) => {
    const today = new Date().toDateString()
    const newSettings = { ...settings, lastShownDate: today }
    setSettings(newSettings)
    
    try {
      await fetch('/api/motivation/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: uid,
          enabled: newSettings.enabled,
          notificationTime: newSettings.notificationTime,
          lastShownDate: today
        })
      })
    } catch (error) {
      console.error('Erro ao atualizar data:', error)
    }
    
    localStorage.setItem('lunaMotivationSettings', JSON.stringify(newSettings))
  }

  const checkNotificationTime = () => {
    if (!settings.enabled || !userId) return

    const now = new Date()
    const [hours, minutes] = settings.notificationTime.split(':').map(Number)
    const today = new Date().toDateString()

    if (
      now.getHours() === hours &&
      now.getMinutes() === minutes &&
      settings.lastShownDate !== today &&
      notificationPermission === 'granted'
    ) {
      sendNotification()
      loadTodayQuote(userId)
    }
  }

  const requestNotificationPermission = async () => {
    if (!('Notification' in window)) {
      alert('Seu navegador não suporta notificações')
      return
    }

    const permission = await Notification.requestPermission()
    setNotificationPermission(permission)

    if (permission === 'granted') {
      const newSettings = { ...settings, enabled: true }
      await saveSettings(newSettings)
      await loadTodayQuote(userId)
    }
  }

  const sendNotification = () => {
    if (notificationPermission === 'granted' && todayQuote) {
      new Notification('Florar - Frase do Dia 🌸', {
        body: todayQuote.text,
        icon: '/icon.svg',
        badge: '/icon.svg',
        tag: 'daily-motivation',
        requireInteraction: false
      })
    }
  }

  const toggleMotivation = async (enabled: boolean) => {
    if (enabled && notificationPermission !== 'granted') {
      await requestNotificationPermission()
    } else {
      const newSettings = { ...settings, enabled }
      await saveSettings(newSettings)
      
      if (enabled) {
        await loadTodayQuote(userId)
      }
    }
  }

  const updateNotificationTime = async (time: string) => {
    const newSettings = { ...settings, notificationTime: time }
    await saveSettings(newSettings)
  }

  const saveSettings = async (newSettings: MotivationSettings) => {
    setSettings(newSettings)
    localStorage.setItem('lunaMotivationSettings', JSON.stringify(newSettings))
    
    try {
      await fetch('/api/motivation/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          enabled: newSettings.enabled,
          notificationTime: newSettings.notificationTime,
          lastShownDate: newSettings.lastShownDate
        })
      })
    } catch (error) {
      console.error('Erro ao salvar configurações:', error)
    }
  }

  const shareQuote = async () => {
    if (!todayQuote) return

    const shareText = `"${todayQuote.text}"\n\n✨ Frase do dia - Florar`

    // Registrar compartilhamento
    try {
      await fetch('/api/motivation/share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          quoteId: todayQuote.id
        })
      })
    } catch (error) {
      console.error('Erro ao registrar compartilhamento:', error)
    }

    if (navigator.share) {
      try {
        await navigator.share({ text: shareText })
      } catch (err) {
        copyToClipboard(shareText)
      }
    } else {
      copyToClipboard(shareText)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      alert('Frase copiada para a área de transferência!')
    })
  }

  if (loading) {
    return (
      <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
        <CardContent className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
        </CardContent>
      </Card>
    )
  }

  if (!todayQuote && !showSettings) {
    return (
      <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-purple-700">
            <Sparkles className="w-5 h-5" />
            Frase Motivacional Diária
          </CardTitle>
          <CardDescription>
            Receba uma frase inspiradora todos os dias
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
              🌸
            </div>
            <p className="text-gray-600 mb-4">
              Ative as notificações para receber frases motivacionais todos os dias
            </p>
            <Button
              onClick={() => toggleMotivation(true)}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
            >
              <Bell className="w-4 h-4 mr-2" />
              Ativar Frases Diárias
            </Button>
          </div>
          
          <div className="text-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowSettings(true)}
              className="text-purple-600"
            >
              <Clock className="w-4 h-4 mr-2" />
              Configurar horário
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (showSettings) {
    return (
      <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-purple-700">
              <Clock className="w-5 h-5" />
              Configurações de Notificação
            </CardTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowSettings(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Toggle de Ativação */}
          <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-purple-200">
            <div className="flex items-center gap-3">
              {settings.enabled ? (
                <Bell className="w-5 h-5 text-purple-600" />
              ) : (
                <BellOff className="w-5 h-5 text-gray-400" />
              )}
              <div>
                <Label htmlFor="enable-motivation" className="text-base font-medium">
                  Frases Motivacionais
                </Label>
                <p className="text-sm text-gray-600">
                  {settings.enabled ? 'Ativado' : 'Desativado'}
                </p>
              </div>
            </div>
            <Switch
              id="enable-motivation"
              checked={settings.enabled}
              onCheckedChange={toggleMotivation}
            />
          </div>

          {/* Seleção de Horário */}
          {settings.enabled && (
            <div className="space-y-3">
              <Label htmlFor="notification-time" className="text-base font-medium">
                Horário da Notificação
              </Label>
              <Select
                value={settings.notificationTime}
                onValueChange={updateNotificationTime}
              >
                <SelectTrigger id="notification-time" className="bg-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="06:00">06:00 - Bem cedo</SelectItem>
                  <SelectItem value="07:00">07:00 - Manhã cedo</SelectItem>
                  <SelectItem value="08:00">08:00 - Manhã</SelectItem>
                  <SelectItem value="09:00">09:00 - Meio da manhã</SelectItem>
                  <SelectItem value="10:00">10:00 - Meio da manhã</SelectItem>
                  <SelectItem value="11:00">11:00 - Final da manhã</SelectItem>
                  <SelectItem value="12:00">12:00 - Meio-dia</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-gray-600">
                Você receberá uma frase motivacional todos os dias às {settings.notificationTime}
              </p>
            </div>
          )}

          {/* Status da Permissão */}
          <div className="p-4 bg-white rounded-lg border border-purple-200">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant={notificationPermission === 'granted' ? 'default' : 'secondary'}>
                {notificationPermission === 'granted' ? '✓ Permitido' : 
                 notificationPermission === 'denied' ? '✗ Negado' : '? Pendente'}
              </Badge>
            </div>
            <p className="text-sm text-gray-600">
              {notificationPermission === 'granted' 
                ? 'Notificações ativadas com sucesso!'
                : notificationPermission === 'denied'
                ? 'Você negou as notificações. Ative nas configurações do navegador.'
                : 'Clique em "Ativar" para permitir notificações.'}
            </p>
          </div>

          {/* Botão Ver Frase de Hoje */}
          {settings.enabled && (
            <Button
              onClick={async () => {
                await loadTodayQuote(userId)
                setShowSettings(false)
              }}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Ver Frase de Hoje
            </Button>
          )}
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-gradient-to-br from-purple-500 via-pink-500 to-rose-500 text-white border-0 shadow-2xl relative overflow-hidden">
      {/* Efeitos de fundo */}
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>

      <CardHeader className="relative z-10">
        <div className="flex items-center justify-between mb-2">
          <Badge className="bg-white/20 text-white border-white/40">
            <Sparkles className="w-3 h-3 mr-1" />
            Frase do Dia
          </Badge>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowSettings(true)}
            className="text-white hover:bg-white/20 rounded-full"
          >
            <Clock className="w-4 h-4" />
          </Button>
        </div>
        <CardTitle className="text-2xl text-white">
          Mensagem Especial para Você
        </CardTitle>
      </CardHeader>

      <CardContent className="relative z-10 space-y-6">
        {/* Frase Principal */}
        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 bg-white/30 rounded-full flex items-center justify-center flex-shrink-0 text-2xl">
              🌸
            </div>
            <blockquote className="text-lg leading-relaxed text-white font-medium">
              "{todayQuote?.text}"
            </blockquote>
          </div>
          
          {todayQuote?.author && (
            <p className="text-right text-white/80 text-sm italic">
              — {todayQuote.author}
            </p>
          )}
        </div>

        {/* Botões de Ação */}
        <div className="flex gap-3">
          <Button
            onClick={shareQuote}
            className="flex-1 bg-white/20 hover:bg-white/30 text-white border border-white/40 backdrop-blur-sm"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Compartilhar
          </Button>
          <Button
            onClick={() => setShowSettings(true)}
            variant="ghost"
            className="text-white hover:bg-white/20"
          >
            <Clock className="w-4 h-4" />
          </Button>
        </div>

        {/* Marca d'água discreta */}
        <div className="text-center pt-4 border-t border-white/20">
          <p className="text-xs text-white/60">
            Florar • Cuidando de você todos os dias
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
