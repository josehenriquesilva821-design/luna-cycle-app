"use client"

import { useState, useEffect } from 'react'
import { Heart, Share2, Bell, BellOff, Clock, X, Sparkles } from 'lucide-react'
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

const motivationalQuotes = [
  {
    text: "Você é mais forte do que imagina. Cada desafio superado é prova disso.",
    author: "Anônimo"
  },
  {
    text: "Seu corpo é sábio. Ouça-o, respeite-o, ame-o.",
    author: "Anônimo"
  },
  {
    text: "Mulheres fortes não nascem prontas. Elas se constroem a cada dia.",
    author: "Anônimo"
  },
  {
    text: "Você não precisa ser perfeita para ser incrível.",
    author: "Anônimo"
  },
  {
    text: "Seu ciclo não te define. Você é muito mais do que seus hormônios.",
    author: "Anônimo"
  },
  {
    text: "Cuidar de si mesma não é egoísmo, é necessidade.",
    author: "Anônimo"
  },
  {
    text: "Cada fase do seu ciclo traz um presente único. Descubra-o.",
    author: "Anônimo"
  },
  {
    text: "Você merece amor, respeito e compreensão - especialmente de si mesma.",
    author: "Anônimo"
  },
  {
    text: "Sua feminilidade é poder. Nunca duvide disso.",
    author: "Anônimo"
  },
  {
    text: "Não existe 'corpo perfeito'. Existe o SEU corpo, que merece ser celebrado.",
    author: "Anônimo"
  },
  {
    text: "Você está fazendo o melhor que pode, e isso é suficiente.",
    author: "Anônimo"
  },
  {
    text: "Suas emoções são válidas. Todas elas.",
    author: "Anônimo"
  },
  {
    text: "Ser vulnerável não é fraqueza. É coragem.",
    author: "Anônimo"
  },
  {
    text: "Você não precisa provar nada para ninguém. Apenas seja você.",
    author: "Anônimo"
  },
  {
    text: "Seu valor não diminui nos dias difíceis.",
    author: "Anônimo"
  },
  {
    text: "Confie no processo. Seu corpo sabe o que está fazendo.",
    author: "Anônimo"
  },
  {
    text: "Você é capaz de coisas extraordinárias, mesmo quando não se sente assim.",
    author: "Anônimo"
  },
  {
    text: "Respeite seus limites. Eles existem para te proteger.",
    author: "Anônimo"
  },
  {
    text: "Cada mulher tem sua própria jornada. A sua é única e valiosa.",
    author: "Anônimo"
  },
  {
    text: "Você não está sozinha. Milhões de mulheres compartilham suas experiências.",
    author: "Anônimo"
  },
  {
    text: "Seu ciclo menstrual é um superpoder, não uma maldição.",
    author: "Anônimo"
  },
  {
    text: "Aceite-se em todas as suas fases. Você é completa.",
    author: "Anônimo"
  },
  {
    text: "Não há vergonha em menstruar. É natural, é vida.",
    author: "Anônimo"
  },
  {
    text: "Você tem o direito de descansar sem culpa.",
    author: "Anônimo"
  },
  {
    text: "Sua intuição é poderosa. Confie nela.",
    author: "Anônimo"
  },
  {
    text: "Cada ciclo é uma oportunidade de recomeçar.",
    author: "Anônimo"
  },
  {
    text: "Você é resiliente. Olhe tudo que já superou.",
    author: "Anônimo"
  },
  {
    text: "Seu corpo merece gentileza, não críticas.",
    author: "Anônimo"
  },
  {
    text: "Você está exatamente onde precisa estar.",
    author: "Anônimo"
  },
  {
    text: "Celebre suas conquistas, por menores que pareçam.",
    author: "Anônimo"
  },
  {
    text: "Você é suficiente. Sempre foi, sempre será.",
    author: "Anônimo"
  },
  {
    text: "Sua saúde mental importa tanto quanto a física.",
    author: "Anônimo"
  },
  {
    text: "Não compare seu ciclo com o de outras. Cada corpo é único.",
    author: "Anônimo"
  },
  {
    text: "Você tem permissão para mudar de ideia, de humor, de planos.",
    author: "Anônimo"
  },
  {
    text: "Seu bem-estar vem primeiro. Sempre.",
    author: "Anônimo"
  },
  {
    text: "Você é uma obra em progresso, e isso é lindo.",
    author: "Anônimo"
  },
  {
    text: "Não há problema em pedir ajuda. É sinal de força.",
    author: "Anônimo"
  },
  {
    text: "Você merece relacionamentos que te respeitam em todas as fases.",
    author: "Anônimo"
  },
  {
    text: "Sua dor é real e merece ser levada a sério.",
    author: "Anônimo"
  },
  {
    text: "Você está criando a vida que merece, um dia de cada vez.",
    author: "Anônimo"
  },
  {
    text: "Seu corpo não é um problema a ser resolvido.",
    author: "Anônimo"
  },
  {
    text: "Você tem o direito de estabelecer limites.",
    author: "Anônimo"
  },
  {
    text: "Cada dia é uma nova chance de se amar mais.",
    author: "Anônimo"
  },
  {
    text: "Você não precisa esconder quem você é.",
    author: "Anônimo"
  },
  {
    text: "Sua jornada de autoconhecimento é sagrada.",
    author: "Anônimo"
  },
  {
    text: "Você merece ser tratada com carinho, especialmente por você mesma.",
    author: "Anônimo"
  },
  {
    text: "Não há vergonha em ter TPM. É biologia, não fraqueza.",
    author: "Anônimo"
  },
  {
    text: "Você está fazendo um trabalho incrível, mesmo quando não parece.",
    author: "Anônimo"
  },
  {
    text: "Seu ciclo te conecta com a natureza e com todas as mulheres.",
    author: "Anônimo"
  },
  {
    text: "Você tem o poder de transformar sua relação com seu corpo.",
    author: "Anônimo"
  }
]

export function DailyMotivation() {
  const [settings, setSettings] = useState<MotivationSettings>({
    enabled: false,
    notificationTime: '08:00',
    lastShownDate: ''
  })
  const [todayQuote, setTodayQuote] = useState<typeof motivationalQuotes[0] | null>(null)
  const [showSettings, setShowSettings] = useState(false)
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default')

  useEffect(() => {
    // Carregar configurações salvas
    const savedSettings = localStorage.getItem('lunaMotivationSettings')
    if (savedSettings) {
      const parsed = JSON.parse(savedSettings)
      setSettings(parsed)
      
      // Verificar se deve mostrar frase de hoje
      const today = new Date().toDateString()
      if (parsed.enabled && parsed.lastShownDate !== today) {
        showTodayQuote()
      } else if (parsed.lastShownDate === today) {
        // Carregar frase já mostrada hoje
        const savedQuote = localStorage.getItem('lunaTodayQuote')
        if (savedQuote) {
          setTodayQuote(JSON.parse(savedQuote))
        }
      }
    }

    // Verificar permissão de notificação
    if ('Notification' in window) {
      setNotificationPermission(Notification.permission)
    }

    // Verificar horário para notificação
    checkNotificationTime()
    const interval = setInterval(checkNotificationTime, 60000) // Verificar a cada minuto

    return () => clearInterval(interval)
  }, [])

  const showTodayQuote = () => {
    const today = new Date().toDateString()
    const daysSinceEpoch = Math.floor(new Date().getTime() / (1000 * 60 * 60 * 24))
    const quoteIndex = daysSinceEpoch % motivationalQuotes.length
    const quote = motivationalQuotes[quoteIndex]
    
    setTodayQuote(quote)
    localStorage.setItem('lunaTodayQuote', JSON.stringify(quote))
    
    // Atualizar última data mostrada
    const newSettings = { ...settings, lastShownDate: today }
    setSettings(newSettings)
    localStorage.setItem('lunaMotivationSettings', JSON.stringify(newSettings))
  }

  const checkNotificationTime = () => {
    if (!settings.enabled) return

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
      showTodayQuote()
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
      setSettings(newSettings)
      localStorage.setItem('lunaMotivationSettings', JSON.stringify(newSettings))
      showTodayQuote()
    }
  }

  const sendNotification = () => {
    if (notificationPermission === 'granted' && todayQuote) {
      new Notification('Luna Cycle - Frase do Dia 💜', {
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
      setSettings(newSettings)
      localStorage.setItem('lunaMotivationSettings', JSON.stringify(newSettings))
      
      if (enabled) {
        showTodayQuote()
      }
    }
  }

  const updateNotificationTime = (time: string) => {
    const newSettings = { ...settings, notificationTime: time }
    setSettings(newSettings)
    localStorage.setItem('lunaMotivationSettings', JSON.stringify(newSettings))
  }

  const shareQuote = async () => {
    if (!todayQuote) return

    const shareText = `"${todayQuote.text}"\n\n✨ Frase do dia - Luna Cycle`

    if (navigator.share) {
      try {
        await navigator.share({
          text: shareText
        })
      } catch (err) {
        // Usuário cancelou ou erro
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
            <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-white" />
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
              onClick={() => {
                showTodayQuote()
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
            <div className="w-10 h-10 bg-white/30 rounded-full flex items-center justify-center flex-shrink-0">
              <Heart className="w-5 h-5 text-white" />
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
            Luna Cycle • Cuidando de você todos os dias
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
