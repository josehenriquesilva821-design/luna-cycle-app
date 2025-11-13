"use client"

import { useState, useRef, useEffect } from 'react'
import { MessageCircle, Send, Bot, User, Sparkles, Heart, AlertTriangle, Crown } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'

interface AIChatProps {
  currentPhase: string
  cycleDay: number
  userProfile?: {
    name: string
    age: number
    bodyKnowledge: 'beginner' | 'intermediate' | 'advanced'
    healthConcerns: string[]
    lifestyle: string
  }
  isPremium?: boolean
}

interface Message {
  id: string
  content: string
  sender: 'user' | 'ai'
  timestamp: Date
  isRiskAlert?: boolean
}

export function AIChat({ currentPhase, cycleDay, userProfile, isPremium = false }: AIChatProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [dailyQuestions, setDailyQuestions] = useState(0)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const maxDailyQuestions = isPremium ? Infinity : 5

  // Inicializar conversa personalizada
  useEffect(() => {
    const welcomeMessage = generateWelcomeMessage()
    setMessages([{
      id: '1',
      content: welcomeMessage,
      sender: 'ai',
      timestamp: new Date()
    }])
  }, [userProfile, currentPhase, cycleDay])

  const generateWelcomeMessage = () => {
    const name = userProfile?.name || 'querida'
    const age = userProfile?.age
    const phase = currentPhase === 'menstrual' ? 'menstrual' : 
                  currentPhase === 'follicular' ? 'folicular' : 
                  currentPhase === 'ovulation' ? 'de ovulação' : 'lútea'

    let message = `Olá ${name}! Sou Luna, sua assistente especializada em saúde menstrual. `
    
    if (age) {
      if (age < 25) {
        message += `Vejo que você tem ${age} anos - é uma fase importante para conhecer bem seu corpo. `
      } else if (age > 40) {
        message += `Aos ${age} anos, seu corpo pode estar passando por mudanças naturais. `
      }
    }

    message += `Você está no dia ${cycleDay} do seu ciclo, na fase ${phase}. `

    if (userProfile?.healthConcerns && userProfile.healthConcerns.length > 0) {
      message += `Vejo que você tem algumas preocupações de saúde registradas. Estou aqui para ajudar! `
    }

    message += `Como posso ajudá-la hoje?`

    return message
  }

  const quickQuestions = generateQuickQuestions()

  function generateQuickQuestions() {
    const baseQuestions = [
      'Como aliviar cólicas naturalmente?',
      'Que exercícios posso fazer hoje?',
      'Alimentos recomendados para minha fase',
      'Sintomas normais da minha fase atual'
    ]

    const personalizedQuestions = []

    if (userProfile?.age && userProfile.age > 35) {
      personalizedQuestions.push('Mudanças do ciclo após os 35')
    }

    if (userProfile?.healthConcerns?.includes('Cólicas intensas')) {
      personalizedQuestions.push('Tratamentos para cólicas intensas')
    }

    if (userProfile?.bodyKnowledge === 'beginner') {
      personalizedQuestions.push('Básico sobre fases do ciclo')
    }

    return [...baseQuestions, ...personalizedQuestions].slice(0, 6)
  }

  const knowledgeBase = {
    // Conhecimento básico sobre menstruação
    menstruation: {
      basic: "A menstruação é o descamamento do endométrio quando não há gravidez. Dura normalmente 3-7 dias.",
      intermediate: "Durante a menstruação, os níveis de estrogênio e progesterona estão baixos, causando o descamamento endometrial. O fluxo varia entre 30-40ml total.",
      advanced: "A menstruação resulta da queda abrupta dos hormônios ovarianos. Prostaglandinas causam contrações uterinas (cólicas). Variações no fluxo podem indicar desequilíbrios hormonais."
    },

    // Fases do ciclo
    phases: {
      menstrual: {
        description: "Fase menstrual (dias 1-5): descamamento do endométrio",
        symptoms: "Cólicas, fadiga, mudanças de humor, sensibilidade",
        care: "Descanso, calor local, hidratação, exercícios leves",
        nutrition: "Ferro, magnésio, anti-inflamatórios naturais"
      },
      follicular: {
        description: "Fase folicular (dias 1-13): crescimento dos folículos",
        symptoms: "Energia crescente, humor positivo, pele melhor",
        care: "Exercícios intensos, novos projetos, socialização",
        nutrition: "Proteínas, frutas, vegetais frescos"
      },
      ovulation: {
        description: "Ovulação (dia 14): liberação do óvulo",
        symptoms: "Pico de energia, libido alta, muco cervical",
        care: "Atividades intensas, conexões sociais",
        nutrition: "Antioxidantes, hidratação extra"
      },
      luteal: {
        description: "Fase lútea (dias 15-28): preparação para menstruação",
        symptoms: "TPM, inchaço, mudanças de humor, fadiga",
        care: "Autocuidado, relaxamento, exercícios suaves",
        nutrition: "Magnésio, cálcio, carboidratos complexos"
      }
    },

    // Cuidados por idade
    ageSpecific: {
      teens: "Ciclos irregulares são normais nos primeiros anos. Foque em educação e autocuidado básico.",
      twenties: "Período ideal para estabelecer rotinas saudáveis e conhecer seu padrão natural.",
      thirties: "Possíveis mudanças sutis. Atenção a sinais de desequilíbrios hormonais.",
      forties: "Transição para perimenopausa pode começar. Ciclos podem se tornar irregulares."
    },

    // Alertas de risco
    riskSigns: [
      "Dor pélvica extrema que interfere nas atividades",
      "Sangramento muito intenso (mais de 80ml por ciclo)",
      "Períodos que duram mais de 7 dias",
      "Ausência de menstruação por mais de 3 meses",
      "Sangramento entre períodos",
      "Dor durante relações sexuais",
      "Corrimento com odor forte ou cor anormal"
    ]
  }

  const generateAIResponse = (userMessage: string): { content: string; isRiskAlert?: boolean } => {
    const message = userMessage.toLowerCase()
    const userAge = userProfile?.age || 25
    const knowledge = userProfile?.bodyKnowledge || 'intermediate'
    
    // Detectar sinais de risco
    const riskKeywords = [
      'dor extrema', 'sangramento excessivo', 'dor insuportável', 
      'sangue muito', 'não consigo', 'dor terrível', 'emergência',
      'desmaio', 'vômito', 'febre alta'
    ]
    
    const hasRiskSign = riskKeywords.some(keyword => message.includes(keyword))
    
    if (hasRiskSign) {
      return {
        content: `⚠️ **ALERTA DE SAÚDE** ⚠️\n\nOs sintomas que você descreveu podem indicar uma condição que requer atenção médica imediata. Recomendo fortemente que você:\n\n• Consulte um ginecologista o mais rápido possível\n• Se a dor for extrema, considere buscar atendimento de emergência\n• Mantenha um registro detalhado dos sintomas\n\nLembre-se: dor extrema não é normal e você merece cuidado adequado. Não hesite em buscar ajuda médica.`,
        isRiskAlert: true
      }
    }

    // Respostas personalizadas por idade
    let ageContext = ""
    if (userAge < 20) ageContext = knowledgeBase.ageSpecific.teens
    else if (userAge < 30) ageContext = knowledgeBase.ageSpecific.twenties
    else if (userAge < 40) ageContext = knowledgeBase.ageSpecific.thirties
    else ageContext = knowledgeBase.ageSpecific.forties

    // Respostas sobre cólicas
    if (message.includes('cólica') || message.includes('dor')) {
      let response = "Para aliviar cólicas, recomendo:\n\n"
      response += "• **Calor local**: bolsa de água quente ou banho morno\n"
      response += "• **Massagem**: movimentos circulares suaves no abdômen\n"
      response += "• **Chás**: camomila, gengibre ou canela\n"
      response += "• **Exercícios**: yoga suave ou caminhada leve\n"
      response += "• **Posição**: joelhos no peito ou posição fetal\n\n"
      
      if (userAge > 35) {
        response += "Aos " + userAge + " anos, se as cólicas pioraram recentemente, vale investigar com um médico.\n\n"
      }
      
      if (userProfile?.healthConcerns?.includes('Cólicas intensas')) {
        response += "Vejo que você tem histórico de cólicas intensas. Se nada funciona, considere avaliar com ginecologista sobre endometriose ou outras causas."
      }
      
      return { content: response }
    }

    // Respostas sobre exercícios
    if (message.includes('exercício') || message.includes('atividade')) {
      const currentPhaseInfo = knowledgeBase.phases[currentPhase as keyof typeof knowledgeBase.phases]
      let response = `Para a fase ${currentPhase === 'menstrual' ? 'menstrual' : currentPhase}, recomendo:\n\n`
      
      if (currentPhase === 'menstrual') {
        response += "• **Yoga restaurativo**: poses suaves e relaxantes\n"
        response += "• **Caminhada leve**: ao ar livre se possível\n"
        response += "• **Alongamento**: foco na região pélvica e lombar\n"
        response += "• **Natação suave**: se você se sentir confortável\n\n"
        response += "Ouça seu corpo - se estiver muito fatigada, priorize o descanso."
      } else if (currentPhase === 'follicular' || currentPhase === 'ovulation') {
        response += "• **Cardio intenso**: corrida, dança, HIIT\n"
        response += "• **Musculação**: seu corpo está forte agora\n"
        response += "• **Esportes**: momento ideal para desafios\n"
        response += "• **Atividades sociais**: aulas em grupo\n\n"
        response += "Aproveite sua energia natural nesta fase!"
      } else {
        response += "• **Yoga suave**: foco no relaxamento\n"
        response += "• **Pilates**: fortalecimento sem impacto\n"
        response += "• **Caminhada**: ritmo moderado\n"
        response += "• **Tai chi**: movimento consciente\n\n"
        response += "Seja gentil consigo mesma - TPM é real e válida."
      }
      
      return { content: response }
    }

    // Respostas sobre alimentação
    if (message.includes('comida') || message.includes('alimentação') || message.includes('comer')) {
      const currentPhaseInfo = knowledgeBase.phases[currentPhase as keyof typeof knowledgeBase.phases]
      let response = `Para a fase ${currentPhase}, foque em:\n\n`
      
      if (currentPhase === 'menstrual') {
        response += "• **Ferro**: espinafre, feijão, carne vermelha magra\n"
        response += "• **Magnésio**: chocolate amargo, banana, sementes\n"
        response += "• **Anti-inflamatórios**: gengibre, cúrcuma, peixes\n"
        response += "• **Hidratação**: água, chás mornos\n\n"
        response += "Evite excesso de cafeína e açúcar que podem piorar cólicas."
      } else if (currentPhase === 'luteal') {
        response += "• **Magnésio**: sementes de abóbora, chocolate amargo\n"
        response += "• **Cálcio**: iogurte, folhas verdes, sardinha\n"
        response += "• **Triptofano**: peru, banana, aveia\n"
        response += "• **Carboidratos complexos**: quinoa, batata doce\n\n"
        response += "Esses nutrientes ajudam a estabilizar o humor e reduzir a TPM."
      } else {
        response += "• **Proteínas magras**: frango, peixe, leguminosas\n"
        response += "• **Frutas frescas**: ricas em antioxidantes\n"
        response += "• **Vegetais verdes**: folato e ferro\n"
        response += "• **Grãos integrais**: energia sustentada\n\n"
        response += "Seu metabolismo está acelerado - aproveite!"
      }
      
      return { content: response }
    }

    // Respostas sobre sintomas
    if (message.includes('sintoma') || message.includes('normal')) {
      const currentPhaseInfo = knowledgeBase.phases[currentPhase as keyof typeof knowledgeBase.phases]
      let response = `Sintomas normais da fase ${currentPhase}:\n\n`
      response += currentPhaseInfo?.symptoms + "\n\n"
      
      response += "**Quando se preocupar:**\n"
      response += "• Dor que impede atividades normais\n"
      response += "• Sangramento excessivo (mais que 80ml)\n"
      response += "• Sintomas que pioram progressivamente\n\n"
      
      if (userAge > 35) {
        response += "Aos " + userAge + " anos, mudanças no padrão podem ser normais, mas vale acompanhar."
      }
      
      return { content: response }
    }

    // Respostas sobre TPM/humor
    if (message.includes('tpm') || message.includes('humor') || message.includes('irritada') || message.includes('triste')) {
      let response = "A TPM é real e válida! Estratégias que ajudam:\n\n"
      response += "• **Mindfulness**: 10 minutos de meditação diária\n"
      response += "• **Journaling**: escreva seus sentimentos\n"
      response += "• **Exercício suave**: libera endorfinas\n"
      response += "• **Sono regular**: 7-9 horas por noite\n"
      response += "• **Limite cafeína**: pode aumentar ansiedade\n"
      response += "• **Magnésio**: suplemento pode ajudar\n\n"
      
      if (userProfile?.bodyKnowledge === 'advanced') {
        response += "A TPM resulta da flutuação hormonal na fase lútea. Progesterona baixa pode afetar neurotransmissores como serotonina."
      }
      
      response += "\n\nLembre-se: você não está 'louca' - são mudanças hormonais reais."
      
      return { content: response }
    }

    // Respostas sobre conhecimento básico
    if (message.includes('fase') || message.includes('ciclo') || message.includes('básico')) {
      const level = userProfile?.bodyKnowledge || 'intermediate'
      let response = ""
      
      if (level === 'beginner') {
        response = "**Ciclo Menstrual Básico:**\n\n"
        response += "• **Menstruação** (dias 1-5): período menstrual\n"
        response += "• **Folicular** (dias 1-13): corpo se prepara para ovular\n"
        response += "• **Ovulação** (dia 14): liberação do óvulo\n"
        response += "• **Lútea** (dias 15-28): espera por gravidez ou menstruação\n\n"
        response += "Cada fase tem características únicas de energia, humor e sintomas."
      } else {
        response = knowledgeBase.menstruation[level] + "\n\n"
        response += "Gostaria de saber mais sobre alguma fase específica?"
      }
      
      return { content: response }
    }

    // Resposta padrão personalizada
    const defaultResponses = {
      menstrual: `Durante a menstruação, priorize o autocuidado e seja gentil consigo mesma. ${ageContext}`,
      follicular: `Que ótimo momento para novos começos! Sua energia está em alta. ${ageContext}`,
      ovulation: `Você está no seu período mais fértil e energético! ${ageContext}`,
      luteal: `Esta fase pode trazer desafios, mas é também um momento de introspecção. ${ageContext}`
    }

    return { 
      content: defaultResponses[currentPhase as keyof typeof defaultResponses] || 
               'Estou aqui para ajudá-la com qualquer dúvida sobre seu ciclo menstrual e bem-estar!' 
    }
  }

  const sendMessage = async () => {
    if (!inputMessage.trim()) return
    
    if (!isPremium && dailyQuestions >= maxDailyQuestions) {
      const limitMessage: Message = {
        id: Date.now().toString(),
        content: "Você atingiu o limite de 5 perguntas diárias do plano gratuito. Faça upgrade para Premium e tenha acesso ilimitado ao chat especializado! 💎",
        sender: 'ai',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, limitMessage])
      return
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)
    setDailyQuestions(prev => prev + 1)

    // Simular delay da IA
    setTimeout(() => {
      const aiResponseData = generateAIResponse(inputMessage)
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: aiResponseData.content,
        sender: 'ai',
        timestamp: new Date(),
        isRiskAlert: aiResponseData.isRiskAlert
      }
      
      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 1500)
  }

  const sendQuickQuestion = (question: string) => {
    setInputMessage(question)
    setTimeout(() => sendMessage(), 100)
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className="space-y-6">
      {/* Header do Chat */}
      <Card className="bg-gradient-to-r from-white to-blue-50/30 border-blue-100">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              Luna - Sua Assistente IA
              {isPremium && (
                <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white">
                  <Crown className="w-3 h-3 mr-1" />
                  Premium
                </Badge>
              )}
            </div>
            {!isPremium && (
              <div className="text-right">
                <div className="text-sm text-gray-600">
                  {dailyQuestions}/{maxDailyQuestions} perguntas hoje
                </div>
                <Badge variant="outline" className="text-xs">
                  Plano Gratuito
                </Badge>
              </div>
            )}
          </CardTitle>
          <CardDescription>
            Especializada em saúde menstrual e bem-estar feminino
            {userProfile && ` • Personalizada para ${userProfile.name}, ${userProfile.age} anos`}
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Perguntas Rápidas */}
      <Card className="bg-white/80 backdrop-blur-sm border-purple-100">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-purple-700">
            <Sparkles className="w-5 h-5" />
            Perguntas Personalizadas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {quickQuestions.map((question, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => sendQuickQuestion(question)}
                disabled={!isPremium && dailyQuestions >= maxDailyQuestions}
                className="text-left justify-start h-auto py-3 px-4 border-purple-200 hover:bg-purple-50"
              >
                {question}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Chat Interface */}
      <Card className="bg-white/80 backdrop-blur-sm border-pink-100">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-pink-600" />
            Conversa
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-96 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.sender === 'ai' && (
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                  )}
                  
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      message.sender === 'user'
                        ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                        : message.isRiskAlert
                          ? 'bg-red-50 border-2 border-red-200 text-red-800'
                          : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {message.isRiskAlert && (
                      <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle className="w-4 h-4 text-red-600" />
                        <span className="font-semibold text-red-600">Alerta de Saúde</span>
                      </div>
                    )}
                    <div className="text-sm leading-relaxed whitespace-pre-line">
                      {message.content}
                    </div>
                    <span className={`text-xs mt-2 block ${
                      message.sender === 'user' ? 'text-pink-100' : 
                      message.isRiskAlert ? 'text-red-600' : 'text-gray-500'
                    }`}>
                      {message.timestamp.toLocaleTimeString('pt-BR', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </span>
                  </div>
                  
                  {message.sender === 'user' && (
                    <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              ))}
              
              {isTyping && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-gray-100 rounded-2xl px-4 py-3">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>
          
          {/* Input de Mensagem */}
          <div className="border-t border-pink-100 p-4">
            <div className="flex gap-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder={
                  !isPremium && dailyQuestions >= maxDailyQuestions 
                    ? "Limite diário atingido - Faça upgrade para Premium"
                    : "Digite sua pergunta..."
                }
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                disabled={!isPremium && dailyQuestions >= maxDailyQuestions}
                className="flex-1 border-pink-200 focus:border-pink-400"
              />
              <Button 
                onClick={sendMessage}
                disabled={!inputMessage.trim() || isTyping || (!isPremium && dailyQuestions >= maxDailyQuestions)}
                className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            
            {!isPremium && dailyQuestions >= maxDailyQuestions && (
              <div className="mt-2 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                <div className="flex items-center gap-2 text-sm">
                  <Crown className="w-4 h-4 text-purple-600" />
                  <span className="text-purple-700">
                    Faça upgrade para Premium e tenha acesso ilimitado ao chat especializado!
                  </span>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}