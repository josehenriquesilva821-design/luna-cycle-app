"use client"

import { useState, useEffect } from 'react'
import { Calendar, Heart, MessageCircle, BookOpen, Settings, User, Crown, BarChart3, Star, LogOut, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CycleTracker } from '@/components/cycle-tracker'
import { EducationalContent } from '@/components/educational-content'
import { AIChat } from '@/components/ai-chat'
import { WellnessHub } from '@/components/wellness-hub'
import { UserProfile } from '@/components/user-profile'
import { PremiumPlans } from '@/components/premium-plans'
import { AuthSystem } from '@/components/auth-system'
import { ReviewSystem } from '@/components/review-system'
import { MonthlyForms } from '@/components/monthly-forms'
import { PeriodAlert } from '@/components/period-alert'
import { DailyMotivation } from '@/components/daily-motivation'

interface UserData {
  id: number
  name: string
  nickname?: string
  preferredName?: 'name' | 'nickname'
  email: string
  age?: number
  location?: string
  plan: 'free' | 'monthly' | 'annual'
  profile?: {
    cycleLength: number
    periodLength: number
    bodyKnowledge: 'beginner' | 'intermediate' | 'advanced'
    healthConcerns: string[]
    lifestyle: string
  }
  cycleHistory?: Array<{
    startDate: Date
    endDate: Date
    cycleLength: number
  }>
  lastPeriodDate?: Date
}

export default function Home() {
  const [currentPhase, setCurrentPhase] = useState('menstrual')
  const [cycleDay, setCycleDay] = useState(5)
  const [nextPeriod, setNextPeriod] = useState(23)
  const [user, setUser] = useState<UserData | null>(null)
  const [showAuth, setShowAuth] = useState(false)

  // Simular usuário logado para demonstração
  useEffect(() => {
    // Verificar se há usuário salvo no localStorage
    const savedUser = localStorage.getItem('lunaUser')
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser)
      // Converter datas de string para Date se existirem
      if (parsedUser.lastPeriodDate) {
        parsedUser.lastPeriodDate = new Date(parsedUser.lastPeriodDate)
      }
      if (parsedUser.cycleHistory) {
        parsedUser.cycleHistory = parsedUser.cycleHistory.map((cycle: any) => ({
          ...cycle,
          startDate: new Date(cycle.startDate),
          endDate: new Date(cycle.endDate)
        }))
      }
      setUser(parsedUser)
    } else {
      setShowAuth(true)
    }
  }, [])

  const phases = {
    menstrual: { name: 'Menstruação', color: 'from-red-400 to-pink-500', icon: '🌙' },
    follicular: { name: 'Folicular', color: 'from-green-400 to-emerald-500', icon: '🌱' },
    ovulation: { name: 'Ovulação', color: 'from-yellow-400 to-orange-500', icon: '☀️' },
    luteal: { name: 'Lútea', color: 'from-purple-400 to-pink-500', icon: '🌸' }
  }

  const getCurrentPhaseInfo = () => {
    const phase = phases[currentPhase as keyof typeof phases]
    return phase
  }

  const getDisplayName = () => {
    if (!user) return ''
    
    // Se tem apelido e prefere usar apelido
    if (user.preferredName === 'nickname' && user.nickname) {
      return user.nickname
    }
    
    // Caso contrário, usa o primeiro nome
    return user.name.split(' ')[0]
  }

  const handleLogin = (userData: any) => {
    const newUser = { 
      ...userData, 
      plan: 'free',
      lastPeriodDate: new Date(),
      cycleHistory: []
    }
    setUser(newUser)
    localStorage.setItem('lunaUser', JSON.stringify(newUser))
    setShowAuth(false)
  }

  const handleRegister = (userData: any) => {
    const newUser = { 
      ...userData, 
      plan: 'free',
      lastPeriodDate: new Date(),
      cycleHistory: []
    }
    setUser(newUser)
    localStorage.setItem('lunaUser', JSON.stringify(newUser))
    setShowAuth(false)
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('lunaUser')
    localStorage.removeItem('lunaUserProfile')
    setShowAuth(true)
  }

  const handlePlanSelect = (plan: 'free' | 'monthly' | 'annual') => {
    if (user) {
      const updatedUser = { ...user, plan }
      setUser(updatedUser)
      localStorage.setItem('lunaUser', JSON.stringify(updatedUser))
    }
  }

  const handleProfileUpdate = (profile: any) => {
    if (user) {
      const updatedUser = { 
        ...user, 
        name: profile.name,
        nickname: profile.nickname,
        preferredName: profile.preferredName,
        age: profile.age,
        location: profile.location,
        profile: {
          cycleLength: profile.cycleLength,
          periodLength: profile.periodLength,
          bodyKnowledge: profile.bodyKnowledge,
          healthConcerns: profile.healthConcerns,
          lifestyle: profile.lifestyle
        }
      }
      setUser(updatedUser)
      localStorage.setItem('lunaUser', JSON.stringify(updatedUser))
    }
  }

  const handleReviewSubmit = (review: any) => {
    console.log('Review submitted:', review)
    // Aqui você salvaria a avaliação
  }

  const handleMonthlyDataSubmit = (data: any) => {
    console.log('Monthly data submitted:', data)
    // Aqui você salvaria os dados mensais
  }

  if (showAuth || !user) {
    return <AuthSystem onLogin={handleLogin} onRegister={handleRegister} />
  }

  const phaseInfo = getCurrentPhaseInfo()
  const isPremium = user.plan !== 'free'

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-pink-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                  Luna Cycle
                </h1>
                <p className="text-sm text-gray-600">
                  Olá, {getDisplayName()}! 
                  {isPremium && (
                    <Badge className="ml-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs">
                      <Crown className="w-3 h-3 mr-1" />
                      Premium
                    </Badge>
                  )}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="rounded-full">
                <Settings className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="rounded-full"
                onClick={handleLogout}
              >
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Frase Motivacional do Dia */}
        <div className="mb-6">
          <DailyMotivation />
        </div>

        {/* Alerta de Período - Componente Principal */}
        <div className="mb-6">
          <PeriodAlert
            cycleDay={cycleDay}
            cycleLength={user.profile?.cycleLength || 28}
            periodLength={user.profile?.periodLength || 5}
            lastPeriodDate={user.lastPeriodDate}
            cycleHistory={user.cycleHistory}
          />
        </div>

        {/* Dashboard Principal */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Card Principal do Ciclo */}
          <Card className="lg:col-span-2 bg-gradient-to-r from-white to-pink-50/50 border-pink-100">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl text-gray-800">
                    Fase {phaseInfo.name} {phaseInfo.icon}
                  </CardTitle>
                  <CardDescription className="text-lg">
                    Dia {cycleDay} do seu ciclo
                  </CardDescription>
                </div>
                <div className={`w-20 h-20 rounded-full bg-gradient-to-r ${phaseInfo.color} flex items-center justify-center text-white text-2xl font-bold shadow-lg`}>
                  {cycleDay}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Progresso do Ciclo</span>
                    <span>{Math.round((cycleDay / 28) * 100)}%</span>
                  </div>
                  <Progress value={(cycleDay / 28) * 100} className="h-3" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-white rounded-lg border border-pink-100">
                    <div className="text-2xl font-bold text-pink-600">{nextPeriod}</div>
                    <div className="text-sm text-gray-600">dias para próxima menstruação</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border border-pink-100">
                    <div className="text-2xl font-bold text-purple-600">
                      {user.profile?.cycleLength || 28}
                    </div>
                    <div className="text-sm text-gray-600">duração do seu ciclo</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Card de Humor e Sintomas */}
          <Card className="bg-gradient-to-b from-white to-purple-50/50 border-purple-100">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-pink-500" />
                Como você está?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm" className="h-auto py-3 flex-col gap-1 border-pink-200 hover:bg-pink-50">
                    <span className="text-lg">😊</span>
                    <span className="text-xs">Bem</span>
                  </Button>
                  <Button variant="outline" size="sm" className="h-auto py-3 flex-col gap-1 border-pink-200 hover:bg-pink-50">
                    <span className="text-lg">😴</span>
                    <span className="text-xs">Cansada</span>
                  </Button>
                  <Button variant="outline" size="sm" className="h-auto py-3 flex-col gap-1 border-pink-200 hover:bg-pink-50">
                    <span className="text-lg">😢</span>
                    <span className="text-xs">Triste</span>
                  </Button>
                  <Button variant="outline" size="sm" className="h-auto py-3 flex-col gap-1 border-pink-200 hover:bg-pink-50">
                    <span className="text-lg">😤</span>
                    <span className="text-xs">Irritada</span>
                  </Button>
                </div>
                
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-gray-700">Sintomas Comuns</h4>
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="secondary" className="text-xs bg-pink-100 text-pink-700">Cólicas</Badge>
                    <Badge variant="secondary" className="text-xs bg-purple-100 text-purple-700">Inchaço</Badge>
                    <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-700">Dor de cabeça</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Navegação Principal */}
        <Tabs defaultValue="tracker" className="space-y-6">
          <TabsList className="grid w-full grid-cols-7 bg-white/80 backdrop-blur-sm border border-pink-100">
            <TabsTrigger value="tracker" className="flex items-center gap-2 data-[state=active]:bg-pink-100 data-[state=active]:text-pink-700">
              <Calendar className="w-4 h-4" />
              <span className="hidden sm:inline">Ciclo</span>
            </TabsTrigger>
            <TabsTrigger value="education" className="flex items-center gap-2 data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">Aprenda</span>
            </TabsTrigger>
            <TabsTrigger value="wellness" className="flex items-center gap-2 data-[state=active]:bg-green-100 data-[state=active]:text-green-700">
              <Heart className="w-4 h-4" />
              <span className="hidden sm:inline">Bem-estar</span>
            </TabsTrigger>
            <TabsTrigger value="chat" className="flex items-center gap-2 data-[state=active]:bg-blue-100 data-[state=active]:text-blue-700">
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Chat IA</span>
            </TabsTrigger>
            <TabsTrigger value="profile" className="flex items-center gap-2 data-[state=active]:bg-indigo-100 data-[state=active]:text-indigo-700">
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Perfil</span>
            </TabsTrigger>
            <TabsTrigger value="premium" className="flex items-center gap-2 data-[state=active]:bg-yellow-100 data-[state=active]:text-yellow-700">
              <Crown className="w-4 h-4" />
              <span className="hidden sm:inline">Premium</span>
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2 data-[state=active]:bg-orange-100 data-[state=active]:text-orange-700">
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">Dados</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="tracker" className="space-y-6">
            <CycleTracker 
              currentPhase={currentPhase}
              cycleDay={cycleDay}
              onPhaseChange={setCurrentPhase}
              onDayChange={setCycleDay}
            />
          </TabsContent>

          <TabsContent value="education" className="space-y-6">
            <EducationalContent currentPhase={currentPhase} />
          </TabsContent>

          <TabsContent value="wellness" className="space-y-6">
            <WellnessHub currentPhase={currentPhase} />
          </TabsContent>

          <TabsContent value="chat" className="space-y-6">
            <AIChat 
              currentPhase={currentPhase} 
              cycleDay={cycleDay}
              userProfile={{
                name: getDisplayName(),
                age: user.age || 25,
                bodyKnowledge: user.profile?.bodyKnowledge || 'intermediate',
                healthConcerns: user.profile?.healthConcerns || [],
                lifestyle: user.profile?.lifestyle || ''
              }}
              isPremium={isPremium}
            />
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <UserProfile onProfileUpdate={handleProfileUpdate} />
          </TabsContent>

          <TabsContent value="premium" className="space-y-6">
            <PremiumPlans 
              onPlanSelect={handlePlanSelect}
              currentPlan={user.plan}
            />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              <MonthlyForms 
                onDataSubmit={handleMonthlyDataSubmit}
                previousData={[]} // Aqui você carregaria dados salvos
              />
              <ReviewSystem onReviewSubmit={handleReviewSubmit} />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
