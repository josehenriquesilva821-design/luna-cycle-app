"use client"

import { useState } from 'react'
import { Sparkles, Dumbbell, Utensils, Moon, Droplets, Flower, Play, Pause } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface WellnessHubProps {
  currentPhase: string
}

export function WellnessHub({ currentPhase }: WellnessHubProps) {
  const [waterIntake, setWaterIntake] = useState(6)
  const [meditationTimer, setMeditationTimer] = useState(0)
  const [isTimerRunning, setIsTimerRunning] = useState(false)

  const phaseWellness = {
    menstrual: {
      exercises: [
        { name: 'Yoga Restaurativo', duration: '20 min', intensity: 'Baixa', icon: '🧘‍♀️' },
        { name: 'Caminhada Leve', duration: '30 min', intensity: 'Baixa', icon: '🚶‍♀️' },
        { name: 'Alongamento', duration: '15 min', intensity: 'Baixa', icon: '🤸‍♀️' }
      ],
      nutrition: [
        { food: 'Chocolate Amargo', benefit: 'Reduz cólicas', icon: '🍫' },
        { food: 'Chá de Camomila', benefit: 'Relaxante', icon: '🍵' },
        { food: 'Espinafre', benefit: 'Rico em ferro', icon: '🥬' },
        { food: 'Banana', benefit: 'Potássio e magnésio', icon: '🍌' }
      ],
      selfCare: [
        'Banho quente relaxante',
        'Compressa morna na barriga',
        'Massagem abdominal suave',
        'Dormir 8+ horas'
      ]
    },
    follicular: {
      exercises: [
        { name: 'Cardio Intenso', duration: '45 min', intensity: 'Alta', icon: '🏃‍♀️' },
        { name: 'Musculação', duration: '60 min', intensity: 'Alta', icon: '🏋️‍♀️' },
        { name: 'Dança', duration: '30 min', intensity: 'Média', icon: '💃' }
      ],
      nutrition: [
        { food: 'Proteínas Magras', benefit: 'Construção muscular', icon: '🐟' },
        { food: 'Frutas Vermelhas', benefit: 'Antioxidantes', icon: '🫐' },
        { food: 'Quinoa', benefit: 'Energia sustentada', icon: '🌾' },
        { food: 'Abacate', benefit: 'Gorduras boas', icon: '🥑' }
      ],
      selfCare: [
        'Planeje novos projetos',
        'Socialize mais',
        'Experimente atividades novas',
        'Cuide da pele'
      ]
    },
    ovulation: {
      exercises: [
        { name: 'HIIT', duration: '30 min', intensity: 'Alta', icon: '⚡' },
        { name: 'Pilates', duration: '45 min', intensity: 'Média', icon: '🤸‍♀️' },
        { name: 'Natação', duration: '40 min', intensity: 'Média', icon: '🏊‍♀️' }
      ],
      nutrition: [
        { food: 'Folhas Verdes', benefit: 'Ácido fólico', icon: '🥗' },
        { food: 'Nozes', benefit: 'Vitamina E', icon: '🥜' },
        { food: 'Ovos', benefit: 'Proteína completa', icon: '🥚' },
        { food: 'Salmão', benefit: 'Ômega-3', icon: '🐟' }
      ],
      selfCare: [
        'Monitore sinais de fertilidade',
        'Mantenha-se hidratada',
        'Pratique mindfulness',
        'Conecte-se com parceiro'
      ]
    },
    luteal: {
      exercises: [
        { name: 'Yoga Suave', duration: '30 min', intensity: 'Baixa', icon: '🧘‍♀️' },
        { name: 'Caminhada', duration: '35 min', intensity: 'Baixa', icon: '🚶‍♀️' },
        { name: 'Tai Chi', duration: '25 min', intensity: 'Baixa', icon: '🕯️' }
      ],
      nutrition: [
        { food: 'Chocolate 70%', benefit: 'Melhora humor', icon: '🍫' },
        { food: 'Chá Verde', benefit: 'Antioxidante', icon: '🍵' },
        { food: 'Sementes de Abóbora', benefit: 'Magnésio', icon: '🎃' },
        { food: 'Iogurte Natural', benefit: 'Probióticos', icon: '🥛' }
      ],
      selfCare: [
        'Pratique respiração profunda',
        'Journaling',
        'Reduza cafeína',
        'Priorize descanso'
      ]
    }
  }

  const currentWellness = phaseWellness[currentPhase as keyof typeof phaseWellness]

  const startMeditationTimer = () => {
    setIsTimerRunning(true)
    const interval = setInterval(() => {
      setMeditationTimer(prev => {
        if (prev >= 1200) { // 20 minutos
          setIsTimerRunning(false)
          clearInterval(interval)
          return 0
        }
        return prev + 1
      })
    }, 1000)
  }

  const stopMeditationTimer = () => {
    setIsTimerRunning(false)
    setMeditationTimer(0)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="space-y-6">
      {/* Dashboard de Bem-estar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Hidratação */}
        <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-blue-700">
              <Droplets className="w-5 h-5" />
              Hidratação
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Meta: 8 copos</span>
                <span>{waterIntake}/8</span>
              </div>
              <Progress value={(waterIntake / 8) * 100} className="h-2" />
              <Button 
                onClick={() => setWaterIntake(prev => Math.min(8, prev + 1))}
                size="sm" 
                className="w-full bg-blue-500 hover:bg-blue-600"
              >
                + 1 copo
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Meditação */}
        <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-purple-700">
              <Moon className="w-5 h-5" />
              Meditação
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-center">
              <div className="text-2xl font-bold text-purple-700">
                {formatTime(meditationTimer)}
              </div>
              <Button 
                onClick={isTimerRunning ? stopMeditationTimer : startMeditationTimer}
                size="sm" 
                className="w-full bg-purple-500 hover:bg-purple-600"
              >
                {isTimerRunning ? (
                  <>
                    <Pause className="w-4 h-4 mr-2" />
                    Parar
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Iniciar
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Humor */}
        <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-yellow-700">
              <Sparkles className="w-5 h-5" />
              Humor Hoje
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" className="h-auto py-2 flex-col gap-1">
                <span className="text-lg">😊</span>
                <span className="text-xs">Ótimo</span>
              </Button>
              <Button variant="outline" size="sm" className="h-auto py-2 flex-col gap-1">
                <span className="text-lg">😌</span>
                <span className="text-xs">Bem</span>
              </Button>
              <Button variant="outline" size="sm" className="h-auto py-2 flex-col gap-1">
                <span className="text-lg">😐</span>
                <span className="text-xs">Ok</span>
              </Button>
              <Button variant="outline" size="sm" className="h-auto py-2 flex-col gap-1">
                <span className="text-lg">😔</span>
                <span className="text-xs">Baixo</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recomendações por Fase */}
      <Tabs defaultValue="exercises" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 bg-white/80 backdrop-blur-sm border border-pink-100">
          <TabsTrigger value="exercises" className="flex items-center gap-2 data-[state=active]:bg-green-100 data-[state=active]:text-green-700">
            <Dumbbell className="w-4 h-4" />
            Exercícios
          </TabsTrigger>
          <TabsTrigger value="nutrition" className="flex items-center gap-2 data-[state=active]:bg-orange-100 data-[state=active]:text-orange-700">
            <Utensils className="w-4 h-4" />
            Nutrição
          </TabsTrigger>
          <TabsTrigger value="selfcare" className="flex items-center gap-2 data-[state=active]:bg-pink-100 data-[state=active]:text-pink-700">
            <Flower className="w-4 h-4" />
            Autocuidado
          </TabsTrigger>
        </TabsList>

        <TabsContent value="exercises" className="space-y-4">
          <Card className="bg-white/80 backdrop-blur-sm border-green-100">
            <CardHeader>
              <CardTitle className="text-green-700">Exercícios Recomendados</CardTitle>
              <CardDescription>
                Atividades ideais para sua fase atual
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {currentWellness.exercises.map((exercise, index) => (
                  <div key={index} className="bg-green-50 rounded-lg p-4 text-center space-y-2">
                    <div className="text-3xl">{exercise.icon}</div>
                    <h3 className="font-semibold text-green-800">{exercise.name}</h3>
                    <div className="space-y-1">
                      <Badge variant="outline" className="text-xs">
                        {exercise.duration}
                      </Badge>
                      <Badge 
                        variant={exercise.intensity === 'Alta' ? 'destructive' : exercise.intensity === 'Média' ? 'default' : 'secondary'}
                        className="text-xs ml-2"
                      >
                        {exercise.intensity}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="nutrition" className="space-y-4">
          <Card className="bg-white/80 backdrop-blur-sm border-orange-100">
            <CardHeader>
              <CardTitle className="text-orange-700">Nutrição Inteligente</CardTitle>
              <CardDescription>
                Alimentos que apoiam seu bem-estar nesta fase
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentWellness.nutrition.map((item, index) => (
                  <div key={index} className="bg-orange-50 rounded-lg p-4 flex items-center gap-4">
                    <div className="text-3xl">{item.icon}</div>
                    <div>
                      <h3 className="font-semibold text-orange-800">{item.food}</h3>
                      <p className="text-sm text-orange-600">{item.benefit}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="selfcare" className="space-y-4">
          <Card className="bg-white/80 backdrop-blur-sm border-pink-100">
            <CardHeader>
              <CardTitle className="text-pink-700">Rituais de Autocuidado</CardTitle>
              <CardDescription>
                Práticas para nutrir seu bem-estar emocional
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentWellness.selfCare.map((care, index) => (
                  <div key={index} className="bg-pink-50 rounded-lg p-4 flex items-center gap-3">
                    <div className="w-8 h-8 bg-pink-200 rounded-full flex items-center justify-center">
                      <Flower className="w-4 h-4 text-pink-600" />
                    </div>
                    <span className="text-pink-800 font-medium">{care}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}