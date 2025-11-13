"use client"

import { useState } from 'react'
import { Calendar, ChevronLeft, ChevronRight, Plus, Minus } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface CycleTrackerProps {
  currentPhase: string
  cycleDay: number
  onPhaseChange: (phase: string) => void
  onDayChange: (day: number) => void
}

export function CycleTracker({ currentPhase, cycleDay, onPhaseChange, onDayChange }: CycleTrackerProps) {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [cycleLength, setCycleLength] = useState(28)
  const [periodLength, setPeriodLength] = useState(5)

  const phases = [
    { 
      name: 'menstrual', 
      label: 'Menstruação', 
      days: '1-5', 
      color: 'bg-red-100 border-red-200 text-red-800',
      description: 'Período menstrual ativo'
    },
    { 
      name: 'follicular', 
      label: 'Folicular', 
      days: '1-13', 
      color: 'bg-green-100 border-green-200 text-green-800',
      description: 'Preparação para ovulação'
    },
    { 
      name: 'ovulation', 
      label: 'Ovulação', 
      days: '14', 
      color: 'bg-yellow-100 border-yellow-200 text-yellow-800',
      description: 'Período fértil'
    },
    { 
      name: 'luteal', 
      label: 'Lútea', 
      days: '15-28', 
      color: 'bg-purple-100 border-purple-200 text-purple-800',
      description: 'Preparação para próximo ciclo'
    }
  ]

  const generateCalendarDays = () => {
    const today = new Date()
    const currentMonth = today.getMonth()
    const currentYear = today.getFullYear()
    const firstDay = new Date(currentYear, currentMonth, 1)
    const lastDay = new Date(currentYear, currentMonth + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []
    
    // Dias vazios do início do mês
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    
    // Dias do mês
    for (let day = 1; day <= daysInMonth; day++) {
      const dayPhase = getDayPhase(day)
      days.push({
        day,
        phase: dayPhase,
        isToday: day === today.getDate(),
        isPeriod: dayPhase === 'menstrual',
        isOvulation: dayPhase === 'ovulation',
        isFertile: dayPhase === 'ovulation' || (day >= 12 && day <= 16)
      })
    }
    
    return days
  }

  const getDayPhase = (day: number) => {
    if (day <= periodLength) return 'menstrual'
    if (day <= 13) return 'follicular'
    if (day === 14) return 'ovulation'
    return 'luteal'
  }

  const getDayColor = (dayInfo: any) => {
    if (!dayInfo) return ''
    if (dayInfo.isPeriod) return 'bg-red-200 text-red-800'
    if (dayInfo.isOvulation) return 'bg-yellow-200 text-yellow-800'
    if (dayInfo.isFertile) return 'bg-green-200 text-green-800'
    return 'bg-purple-100 text-purple-800'
  }

  const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
  const calendarDays = generateCalendarDays()

  return (
    <div className="space-y-6">
      {/* Controles do Ciclo */}
      <Card className="bg-gradient-to-r from-white to-pink-50/30 border-pink-100">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-pink-600" />
            Controle do Ciclo
          </CardTitle>
          <CardDescription>
            Ajuste os dados do seu ciclo atual
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Dia do Ciclo</Label>
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={() => onDayChange(Math.max(1, cycleDay - 1))}
                  className="h-8 w-8"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <div className="flex-1 text-center font-bold text-lg bg-white rounded border px-3 py-1">
                  {cycleDay}
                </div>
                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={() => onDayChange(Math.min(35, cycleDay + 1))}
                  className="h-8 w-8"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>Duração do Ciclo</Label>
              <Input 
                type="number" 
                value={cycleLength} 
                onChange={(e) => setCycleLength(Number(e.target.value))}
                className="text-center"
                min="21"
                max="35"
              />
            </div>
            
            <div className="space-y-2">
              <Label>Duração da Menstruação</Label>
              <Input 
                type="number" 
                value={periodLength} 
                onChange={(e) => setPeriodLength(Number(e.target.value))}
                className="text-center"
                min="3"
                max="8"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Fases do Ciclo */}
      <Card className="bg-white/80 backdrop-blur-sm border-pink-100">
        <CardHeader>
          <CardTitle>Fases do Ciclo Menstrual</CardTitle>
          <CardDescription>
            Entenda cada fase do seu ciclo
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {phases.map((phase) => (
              <div
                key={phase.name}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all hover:scale-105 ${
                  currentPhase === phase.name 
                    ? phase.color + ' ring-2 ring-offset-2 ring-pink-300' 
                    : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                }`}
                onClick={() => onPhaseChange(phase.name)}
              >
                <div className="text-center space-y-2">
                  <h3 className="font-semibold">{phase.label}</h3>
                  <Badge variant="outline" className="text-xs">
                    Dias {phase.days}
                  </Badge>
                  <p className="text-xs text-gray-600">{phase.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Calendário Visual */}
      <Card className="bg-white/80 backdrop-blur-sm border-pink-100">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Calendário do Ciclo</CardTitle>
              <CardDescription>
                Visualização mensal do seu ciclo
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon">
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <span className="font-medium px-4">
                {selectedDate.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
              </span>
              <Button variant="outline" size="icon">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2 mb-4">
            {weekDays.map((day) => (
              <div key={day} className="text-center text-sm font-medium text-gray-600 py-2">
                {day}
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-2">
            {calendarDays.map((dayInfo, index) => (
              <div
                key={index}
                className={`
                  aspect-square flex items-center justify-center text-sm rounded-lg border cursor-pointer
                  transition-all hover:scale-105
                  ${dayInfo ? getDayColor(dayInfo) : 'invisible'}
                  ${dayInfo?.isToday ? 'ring-2 ring-pink-400 font-bold' : ''}
                `}
              >
                {dayInfo?.day}
              </div>
            ))}
          </div>
          
          {/* Legenda */}
          <div className="mt-6 flex flex-wrap gap-4 justify-center">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-200 rounded"></div>
              <span className="text-sm">Menstruação</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-200 rounded"></div>
              <span className="text-sm">Período Fértil</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-200 rounded"></div>
              <span className="text-sm">Ovulação</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-purple-100 rounded"></div>
              <span className="text-sm">Fase Lútea</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}