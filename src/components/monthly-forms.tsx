"use client"

import { useState } from 'react'
import { Calendar, TrendingUp, BarChart3, AlertTriangle, CheckCircle, Activity, Heart } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Slider } from '@/components/ui/slider'

interface MonthlyData {
  month: string
  cycleLength: number
  periodLength: number
  symptoms: string[]
  mood: number // 1-10
  painLevel: number // 1-10
  flow: 'light' | 'normal' | 'heavy'
  notes: string
  irregularities: string[]
  healthConcerns: string[]
}

interface MonthlyFormsProps {
  onDataSubmit: (data: MonthlyData) => void
  previousData?: MonthlyData[]
}

export function MonthlyForms({ onDataSubmit, previousData = [] }: MonthlyFormsProps) {
  const [currentForm, setCurrentForm] = useState<Partial<MonthlyData>>({
    month: new Date().toISOString().slice(0, 7), // YYYY-MM
    symptoms: [],
    mood: 5,
    painLevel: 3,
    flow: 'normal',
    notes: '',
    irregularities: [],
    healthConcerns: []
  })

  const [showAnalytics, setShowAnalytics] = useState(false)

  const commonSymptoms = [
    'Cólicas', 'Dor de cabeça', 'Inchaço', 'Sensibilidade nos seios',
    'Mudanças de humor', 'Fadiga', 'Náusea', 'Dor nas costas',
    'Acne', 'Constipação', 'Diarreia', 'Insônia'
  ]

  const irregularities = [
    'Ciclo mais longo que o normal', 'Ciclo mais curto que o normal',
    'Sangramento entre períodos', 'Ausência de menstruação',
    'Fluxo muito intenso', 'Fluxo muito leve',
    'Dor extrema', 'Coágulos grandes'
  ]

  const healthConcerns = [
    'Dor pélvica intensa', 'Sangramento excessivo', 'Períodos irregulares',
    'Sintomas de endometriose', 'Sintomas de SOP', 'Infecções recorrentes',
    'Mudanças no corrimento', 'Dor durante relações'
  ]

  const handleSymptomToggle = (symptom: string) => {
    const current = currentForm.symptoms || []
    if (current.includes(symptom)) {
      setCurrentForm(prev => ({
        ...prev,
        symptoms: current.filter(s => s !== symptom)
      }))
    } else {
      setCurrentForm(prev => ({
        ...prev,
        symptoms: [...current, symptom]
      }))
    }
  }

  const handleIrregularityToggle = (irregularity: string) => {
    const current = currentForm.irregularities || []
    if (current.includes(irregularity)) {
      setCurrentForm(prev => ({
        ...prev,
        irregularities: current.filter(i => i !== irregularity)
      }))
    } else {
      setCurrentForm(prev => ({
        ...prev,
        irregularities: [...current, irregularity]
      }))
    }
  }

  const handleHealthConcernToggle = (concern: string) => {
    const current = currentForm.healthConcerns || []
    if (current.includes(concern)) {
      setCurrentForm(prev => ({
        ...prev,
        healthConcerns: current.filter(c => c !== concern)
      }))
    } else {
      setCurrentForm(prev => ({
        ...prev,
        healthConcerns: [...current, concern]
      }))
    }
  }

  const handleSubmit = () => {
    if (!currentForm.cycleLength || !currentForm.periodLength) return

    onDataSubmit(currentForm as MonthlyData)
    
    // Reset form for next month
    setCurrentForm({
      month: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 7),
      symptoms: [],
      mood: 5,
      painLevel: 3,
      flow: 'normal',
      notes: '',
      irregularities: [],
      healthConcerns: []
    })
  }

  const getAnalytics = () => {
    if (previousData.length === 0) return null

    const avgCycleLength = previousData.reduce((sum, data) => sum + data.cycleLength, 0) / previousData.length
    const avgPeriodLength = previousData.reduce((sum, data) => sum + data.periodLength, 0) / previousData.length
    const avgPainLevel = previousData.reduce((sum, data) => sum + data.painLevel, 0) / previousData.length
    const avgMood = previousData.reduce((sum, data) => sum + data.mood, 0) / previousData.length

    const mostCommonSymptoms = commonSymptoms
      .map(symptom => ({
        symptom,
        frequency: previousData.filter(data => data.symptoms.includes(symptom)).length
      }))
      .filter(item => item.frequency > 0)
      .sort((a, b) => b.frequency - a.frequency)
      .slice(0, 5)

    return {
      avgCycleLength: Math.round(avgCycleLength),
      avgPeriodLength: Math.round(avgPeriodLength),
      avgPainLevel: Math.round(avgPainLevel * 10) / 10,
      avgMood: Math.round(avgMood * 10) / 10,
      mostCommonSymptoms,
      totalMonths: previousData.length
    }
  }

  const analytics = getAnalytics()

  const getRiskAlerts = () => {
    const alerts = []
    
    if (currentForm.painLevel && currentForm.painLevel >= 8) {
      alerts.push({
        type: 'high',
        message: 'Nível de dor muito alto - considere consultar um ginecologista'
      })
    }

    if (currentForm.healthConcerns && currentForm.healthConcerns.length > 0) {
      alerts.push({
        type: 'medium',
        message: 'Preocupações de saúde identificadas - recomendamos acompanhamento médico'
      })
    }

    if (currentForm.irregularities && currentForm.irregularities.length >= 2) {
      alerts.push({
        type: 'medium',
        message: 'Múltiplas irregularidades detectadas - considere uma consulta'
      })
    }

    return alerts
  }

  const riskAlerts = getRiskAlerts()

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-white to-blue-50/30 border-blue-100">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-6 h-6 text-blue-600" />
                Formulário Mensal do Ciclo
              </CardTitle>
              <CardDescription>
                Registre informações detalhadas para melhorar suas previsões
              </CardDescription>
            </div>
            {analytics && (
              <Button
                variant="outline"
                onClick={() => setShowAnalytics(!showAnalytics)}
                className="border-blue-200 hover:bg-blue-50"
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                {showAnalytics ? 'Ocultar' : 'Ver'} Estatísticas
              </Button>
            )}
          </div>
        </CardHeader>
      </Card>

      {/* Analytics Dashboard */}
      {showAnalytics && analytics && (
        <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-600" />
              Suas Estatísticas ({analytics.totalMonths} meses)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="text-center p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{analytics.avgCycleLength}</div>
                <div className="text-sm text-gray-600">Duração média do ciclo</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-pink-600">{analytics.avgPeriodLength}</div>
                <div className="text-sm text-gray-600">Duração média da menstruação</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-orange-600">{analytics.avgPainLevel}/10</div>
                <div className="text-sm text-gray-600">Nível médio de dor</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-green-600">{analytics.avgMood}/10</div>
                <div className="text-sm text-gray-600">Humor médio</div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-gray-700 mb-3">Sintomas Mais Comuns:</h4>
              <div className="flex flex-wrap gap-2">
                {analytics.mostCommonSymptoms.map((item, index) => (
                  <Badge key={index} variant="secondary" className="bg-purple-100 text-purple-700">
                    {item.symptom} ({item.frequency}x)
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Risk Alerts */}
      {riskAlerts.length > 0 && (
        <Card className="border-orange-200 bg-orange-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-orange-700">
              <AlertTriangle className="w-5 h-5" />
              Alertas de Saúde
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {riskAlerts.map((alert, index) => (
                <div key={index} className={`p-3 rounded-lg ${
                  alert.type === 'high' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  <p className="text-sm">{alert.message}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Informações Básicas */}
        <Card className="bg-white/80 backdrop-blur-sm border-pink-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-pink-600" />
              Informações do Ciclo
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="cycleLength">Duração do Ciclo (dias)</Label>
                <Input
                  id="cycleLength"
                  type="number"
                  min="21"
                  max="45"
                  value={currentForm.cycleLength || ''}
                  onChange={(e) => setCurrentForm(prev => ({
                    ...prev,
                    cycleLength: parseInt(e.target.value)
                  }))}
                />
              </div>
              <div>
                <Label htmlFor="periodLength">Duração da Menstruação (dias)</Label>
                <Input
                  id="periodLength"
                  type="number"
                  min="1"
                  max="10"
                  value={currentForm.periodLength || ''}
                  onChange={(e) => setCurrentForm(prev => ({
                    ...prev,
                    periodLength: parseInt(e.target.value)
                  }))}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="flow">Intensidade do Fluxo</Label>
              <Select
                value={currentForm.flow}
                onValueChange={(value) => setCurrentForm(prev => ({
                  ...prev,
                  flow: value as 'light' | 'normal' | 'heavy'
                }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Leve</SelectItem>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="heavy">Intenso</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Nível de Dor: {currentForm.painLevel}/10</Label>
              <Slider
                value={[currentForm.painLevel || 3]}
                onValueChange={(value) => setCurrentForm(prev => ({
                  ...prev,
                  painLevel: value[0]
                }))}
                max={10}
                min={1}
                step={1}
                className="mt-2"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Sem dor</span>
                <span>Dor extrema</span>
              </div>
            </div>

            <div>
              <Label>Humor Geral: {currentForm.mood}/10</Label>
              <Slider
                value={[currentForm.mood || 5]}
                onValueChange={(value) => setCurrentForm(prev => ({
                  ...prev,
                  mood: value[0]
                }))}
                max={10}
                min={1}
                step={1}
                className="mt-2"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Muito baixo</span>
                <span>Excelente</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sintomas */}
        <Card className="bg-white/80 backdrop-blur-sm border-purple-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-purple-600" />
              Sintomas Experimentados
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2">
              {commonSymptoms.map((symptom) => (
                <Button
                  key={symptom}
                  variant={currentForm.symptoms?.includes(symptom) ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleSymptomToggle(symptom)}
                  className={`justify-start text-xs h-auto py-2 ${
                    currentForm.symptoms?.includes(symptom)
                      ? 'bg-purple-600 hover:bg-purple-700'
                      : 'border-purple-200 hover:bg-purple-50'
                  }`}
                >
                  {symptom}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Irregularidades */}
        <Card className="bg-white/80 backdrop-blur-sm border-orange-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
              Irregularidades Observadas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {irregularities.map((irregularity) => (
                <Button
                  key={irregularity}
                  variant={currentForm.irregularities?.includes(irregularity) ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleIrregularityToggle(irregularity)}
                  className={`w-full justify-start text-xs h-auto py-2 ${
                    currentForm.irregularities?.includes(irregularity)
                      ? 'bg-orange-600 hover:bg-orange-700'
                      : 'border-orange-200 hover:bg-orange-50'
                  }`}
                >
                  {irregularity}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Preocupações de Saúde */}
        <Card className="bg-white/80 backdrop-blur-sm border-red-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              Preocupações de Saúde
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {healthConcerns.map((concern) => (
                <Button
                  key={concern}
                  variant={currentForm.healthConcerns?.includes(concern) ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleHealthConcernToggle(concern)}
                  className={`w-full justify-start text-xs h-auto py-2 ${
                    currentForm.healthConcerns?.includes(concern)
                      ? 'bg-red-600 hover:bg-red-700'
                      : 'border-red-200 hover:bg-red-50'
                  }`}
                >
                  {concern}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notas Adicionais */}
      <Card className="bg-white/80 backdrop-blur-sm border-green-100">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            Notas Adicionais
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            value={currentForm.notes}
            onChange={(e) => setCurrentForm(prev => ({
              ...prev,
              notes: e.target.value
            }))}
            placeholder="Adicione qualquer observação adicional sobre este mês..."
            className="min-h-[100px] border-green-200 focus:border-green-400"
          />
        </CardContent>
      </Card>

      {/* Botão Submit */}
      <div className="flex justify-center">
        <Button
          onClick={handleSubmit}
          disabled={!currentForm.cycleLength || !currentForm.periodLength}
          className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-8 py-3"
        >
          <CheckCircle className="w-5 h-5 mr-2" />
          Salvar Dados do Mês
        </Button>
      </div>
    </div>
  )
}