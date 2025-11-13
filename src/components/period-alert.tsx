"use client"

import { useState, useEffect } from 'react'
import { AlertTriangle, Calendar, TrendingUp, X, Bell } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'

interface PeriodAlertProps {
  cycleDay: number
  cycleLength: number
  periodLength: number
  lastPeriodDate?: Date
  cycleHistory?: Array<{
    startDate: Date
    endDate: Date
    cycleLength: number
  }>
}

interface PredictionData {
  predictedDate: Date
  daysUntil: number
  confidence: 'high' | 'medium' | 'low'
  confidencePercentage: number
  fertileWindowStart: Date
  fertileWindowEnd: Date
  ovulationDate: Date
  symptoms: string[]
  recommendations: string[]
}

export function PeriodAlert({ 
  cycleDay, 
  cycleLength = 28, 
  periodLength = 5,
  lastPeriodDate,
  cycleHistory = []
}: PeriodAlertProps) {
  const [showAlert, setShowAlert] = useState(true)
  const [prediction, setPrediction] = useState<PredictionData | null>(null)

  useEffect(() => {
    calculatePrediction()
  }, [cycleDay, cycleLength, cycleHistory])

  const calculatePrediction = () => {
    // Análise avançada do ciclo
    const avgCycleLength = cycleHistory.length > 0
      ? cycleHistory.reduce((sum, cycle) => sum + cycle.cycleLength, 0) / cycleHistory.length
      : cycleLength

    const cycleVariation = cycleHistory.length > 1
      ? Math.sqrt(
          cycleHistory.reduce((sum, cycle) => {
            const diff = cycle.cycleLength - avgCycleLength
            return sum + diff * diff
          }, 0) / cycleHistory.length
        )
      : 0

    // Calcular confiança baseada na regularidade
    let confidence: 'high' | 'medium' | 'low' = 'high'
    let confidencePercentage = 95

    if (cycleVariation > 3) {
      confidence = 'low'
      confidencePercentage = 70
    } else if (cycleVariation > 1.5) {
      confidence = 'medium'
      confidencePercentage = 85
    }

    // Calcular data prevista
    const daysUntilPeriod = avgCycleLength - cycleDay
    const predictedDate = new Date()
    predictedDate.setDate(predictedDate.getDate() + Math.round(daysUntilPeriod))

    // Janela fértil (aproximadamente 5 dias antes da ovulação + dia da ovulação)
    const ovulationDay = Math.round(avgCycleLength / 2)
    const daysUntilOvulation = ovulationDay - cycleDay
    
    const ovulationDate = new Date()
    ovulationDate.setDate(ovulationDate.getDate() + daysUntilOvulation)

    const fertileWindowStart = new Date(ovulationDate)
    fertileWindowStart.setDate(fertileWindowStart.getDate() - 5)

    const fertileWindowEnd = new Date(ovulationDate)
    fertileWindowEnd.setDate(fertileWindowEnd.getDate() + 1)

    // Sintomas esperados baseados na fase do ciclo
    const symptoms: string[] = []
    const recommendations: string[] = []

    if (daysUntilPeriod <= 7) {
      symptoms.push('Possível TPM', 'Sensibilidade nos seios', 'Mudanças de humor', 'Inchaço')
      recommendations.push(
        'Reduza consumo de sal e cafeína',
        'Mantenha-se hidratada',
        'Pratique exercícios leves',
        'Tenha absorventes disponíveis'
      )
    } else if (daysUntilOvulation >= -1 && daysUntilOvulation <= 1) {
      symptoms.push('Aumento de energia', 'Muco cervical mais fluido', 'Leve dor abdominal')
      recommendations.push(
        'Período fértil - use proteção se necessário',
        'Ótimo momento para atividades físicas',
        'Aproveite o pico de energia'
      )
    } else if (cycleDay < 7) {
      symptoms.push('Cólicas', 'Fadiga', 'Dor lombar')
      recommendations.push(
        'Descanse quando necessário',
        'Use bolsa térmica para cólicas',
        'Mantenha alimentação leve'
      )
    }

    setPrediction({
      predictedDate,
      daysUntil: Math.round(daysUntilPeriod),
      confidence,
      confidencePercentage,
      fertileWindowStart,
      fertileWindowEnd,
      ovulationDate,
      symptoms,
      recommendations
    })
  }

  if (!showAlert || !prediction) return null

  const isNearPeriod = prediction.daysUntil <= 7
  const isInFertileWindow = 
    new Date() >= prediction.fertileWindowStart && 
    new Date() <= prediction.fertileWindowEnd

  const getAlertColor = () => {
    if (prediction.daysUntil <= 3) return 'from-red-500 to-pink-600'
    if (prediction.daysUntil <= 7) return 'from-orange-500 to-red-500'
    if (isInFertileWindow) return 'from-green-500 to-emerald-600'
    return 'from-purple-500 to-pink-600'
  }

  const getAlertIcon = () => {
    if (prediction.daysUntil <= 3) return '🚨'
    if (prediction.daysUntil <= 7) return '⚠️'
    if (isInFertileWindow) return '🌸'
    return '📅'
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('pt-BR', { 
      day: '2-digit', 
      month: 'long',
      year: 'numeric'
    })
  }

  return (
    <Card className={`border-2 bg-gradient-to-r ${getAlertColor()} text-white shadow-xl relative overflow-hidden`}>
      <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]"></div>
      
      <CardHeader className="relative z-10">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-2xl">
              {getAlertIcon()}
            </div>
            <div>
              <CardTitle className="text-white text-xl flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Alerta de Ciclo
              </CardTitle>
              <CardDescription className="text-white/90 text-base mt-1">
                Análise precisa baseada no seu histórico
              </CardDescription>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowAlert(false)}
            className="text-white hover:bg-white/20 rounded-full"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="relative z-10 space-y-6">
        {/* Previsão Principal */}
        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white">
                {prediction.daysUntil} dias
              </h3>
              <p className="text-white/90 text-sm">até sua próxima menstruação</p>
            </div>
            <div className="text-right">
              <p className="text-white/90 text-sm">Data prevista</p>
              <p className="text-lg font-semibold text-white">
                {formatDate(prediction.predictedDate)}
              </p>
            </div>
          </div>

          {/* Barra de Progresso */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-white/90">
              <span>Progresso até próxima menstruação</span>
              <span>{Math.round((cycleDay / cycleLength) * 100)}%</span>
            </div>
            <Progress 
              value={(cycleDay / cycleLength) * 100} 
              className="h-3 bg-white/30"
            />
          </div>

          {/* Confiança da Previsão */}
          <div className="flex items-center justify-between pt-2 border-t border-white/20">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-white" />
              <span className="text-sm text-white/90">Precisão da previsão</span>
            </div>
            <Badge className="bg-white/30 text-white border-white/40">
              {prediction.confidencePercentage}% - {
                prediction.confidence === 'high' ? 'Alta' :
                prediction.confidence === 'medium' ? 'Média' : 'Baixa'
              }
            </Badge>
          </div>
        </div>

        {/* Janela Fértil */}
        {isInFertileWindow && (
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border-2 border-white/40">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">🌸</span>
              <h4 className="font-semibold text-white">Você está na janela fértil!</h4>
            </div>
            <p className="text-sm text-white/90">
              Período de maior fertilidade. Use proteção se não estiver planejando gravidez.
            </p>
          </div>
        )}

        {/* Sintomas Esperados */}
        {prediction.symptoms.length > 0 && (
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Sintomas Esperados
            </h4>
            <div className="flex flex-wrap gap-2">
              {prediction.symptoms.map((symptom, index) => (
                <Badge 
                  key={index} 
                  variant="secondary" 
                  className="bg-white/30 text-white border-white/40"
                >
                  {symptom}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Recomendações */}
        {prediction.recommendations.length > 0 && (
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Recomendações
            </h4>
            <ul className="space-y-2">
              {prediction.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-white/90">
                  <span className="text-white mt-0.5">•</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Informações Adicionais */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 text-center">
            <p className="text-xs text-white/80 mb-1">Ovulação prevista</p>
            <p className="text-sm font-semibold text-white">
              {formatDate(prediction.ovulationDate)}
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 text-center">
            <p className="text-xs text-white/80 mb-1">Duração do ciclo</p>
            <p className="text-sm font-semibold text-white">
              {cycleLength} dias
            </p>
          </div>
        </div>

        {/* Nota de Precisão */}
        <div className="text-xs text-white/80 text-center pt-2 border-t border-white/20">
          💡 Esta previsão é baseada no seu histórico de ciclos. A precisão aumenta com mais dados registrados.
        </div>
      </CardContent>
    </Card>
  )
}
