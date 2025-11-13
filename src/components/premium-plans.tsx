"use client"

import { Crown, Check, Sparkles, Heart, Shield, TrendingUp, Star } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

interface PremiumPlansProps {
  onPlanSelect: (plan: 'free' | 'monthly' | 'annual') => void
  currentPlan: 'free' | 'monthly' | 'annual'
}

export function PremiumPlans({ onPlanSelect, currentPlan }: PremiumPlansProps) {
  const plans = [
    {
      id: 'free',
      name: 'Plano Gratuito',
      price: 0,
      period: 'Sempre grátis',
      description: 'Perfeito para começar sua jornada',
      icon: Heart,
      color: 'from-pink-400 to-rose-500',
      features: [
        'Rastreamento básico do ciclo',
        'Calendário menstrual',
        'Registro de sintomas',
        'Previsões simples',
        'Conteúdo educacional básico'
      ],
      limitations: [
        'Chat IA limitado (5 mensagens/dia)',
        'Análises básicas',
        'Sem exportação de dados'
      ]
    },
    {
      id: 'monthly',
      name: 'Plano Mensal',
      price: 29.90,
      period: 'por mês',
      description: 'Acesso completo mês a mês',
      icon: Sparkles,
      color: 'from-purple-400 to-pink-500',
      popular: false,
      features: [
        'Tudo do plano gratuito',
        'Chat IA ilimitado com assistente especializada',
        'Análises avançadas e insights personalizados',
        'Previsões precisas com IA',
        'Recomendações personalizadas de bem-estar',
        'Exportação de dados e relatórios',
        'Suporte prioritário',
        'Sem anúncios'
      ]
    },
    {
      id: 'annual',
      name: 'Plano Anual',
      price: 299.90,
      originalPrice: 358.80,
      period: 'por ano',
      description: 'Melhor custo-benefício',
      icon: Crown,
      color: 'from-yellow-400 to-orange-500',
      popular: true,
      savings: 'Economize R$ 58,90',
      features: [
        'Tudo do plano mensal',
        '2 meses grátis',
        'Acesso antecipado a novos recursos',
        'Consultoria personalizada mensal',
        'Análises preditivas avançadas',
        'Integração com wearables',
        'Comunidade exclusiva',
        'Garantia de satisfação'
      ]
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full">
          <Crown className="w-5 h-5 text-purple-600" />
          <span className="text-sm font-medium text-purple-700">Planos Premium</span>
        </div>
        <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Escolha o plano ideal para você
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Desbloqueie todo o potencial do Luna Cycle com recursos avançados de IA e análises personalizadas
        </p>
      </div>

      {/* Comparação de Planos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const Icon = plan.icon
          const isCurrentPlan = currentPlan === plan.id
          const isFree = plan.id === 'free'

          return (
            <Card
              key={plan.id}
              className={`relative overflow-hidden transition-all duration-300 ${
                plan.popular
                  ? 'border-2 border-purple-500 shadow-2xl scale-105'
                  : 'border-gray-200 hover:shadow-lg hover:scale-102'
              } ${isCurrentPlan ? 'ring-2 ring-green-500' : ''}`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-1 text-sm font-medium rounded-bl-lg">
                  Mais Popular
                </div>
              )}

              {isCurrentPlan && (
                <div className="absolute top-0 left-0 bg-green-500 text-white px-4 py-1 text-sm font-medium rounded-br-lg flex items-center gap-1">
                  <Check className="w-4 h-4" />
                  Plano Atual
                </div>
              )}

              <CardHeader className="text-center pb-8 pt-12">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${plan.color} flex items-center justify-center`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <CardDescription className="text-base">{plan.description}</CardDescription>
                
                <div className="mt-6">
                  {plan.originalPrice && (
                    <div className="text-sm text-gray-500 line-through">
                      R$ {plan.originalPrice.toFixed(2)}
                    </div>
                  )}
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-4xl font-bold text-gray-900">
                      R$ {plan.price.toFixed(2)}
                    </span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>
                  {plan.savings && (
                    <Badge className="mt-2 bg-green-100 text-green-700">
                      {plan.savings}
                    </Badge>
                  )}
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                {plan.limitations && (
                  <div className="pt-4 border-t border-gray-200 space-y-2">
                    <p className="text-xs font-medium text-gray-500 uppercase">Limitações</p>
                    {plan.limitations.map((limitation, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <span className="text-gray-400 text-sm">•</span>
                        <span className="text-sm text-gray-600">{limitation}</span>
                      </div>
                    ))}
                  </div>
                )}

                <Button
                  onClick={() => !isFree && onPlanSelect(plan.id as 'monthly' | 'annual')}
                  disabled={isCurrentPlan || isFree}
                  className={`w-full py-6 text-base font-semibold ${
                    plan.popular
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                      : isFree
                      ? 'bg-gray-300 cursor-not-allowed'
                      : 'bg-gray-900 hover:bg-gray-800'
                  }`}
                >
                  {isCurrentPlan ? (
                    <>
                      <Check className="w-5 h-5 mr-2" />
                      Plano Atual
                    </>
                  ) : isFree ? (
                    'Plano Gratuito'
                  ) : (
                    <>
                      <Crown className="w-5 h-5 mr-2" />
                      Selecionar Plano
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Benefícios Premium */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <CardHeader>
          <CardTitle className="text-center text-2xl">Por que escolher Premium?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 mx-auto bg-purple-100 rounded-full flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold">IA Avançada</h3>
              <p className="text-sm text-gray-600">
                Chat ilimitado com assistente especializada em saúde feminina
              </p>
            </div>

            <div className="text-center space-y-2">
              <div className="w-12 h-12 mx-auto bg-pink-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-pink-600" />
              </div>
              <h3 className="font-semibold">Análises Precisas</h3>
              <p className="text-sm text-gray-600">
                Insights personalizados baseados no seu histórico
              </p>
            </div>

            <div className="text-center space-y-2">
              <div className="w-12 h-12 mx-auto bg-blue-100 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold">Privacidade Total</h3>
              <p className="text-sm text-gray-600">
                Seus dados são criptografados e 100% privados
              </p>
            </div>

            <div className="text-center space-y-2">
              <div className="w-12 h-12 mx-auto bg-orange-100 rounded-full flex items-center justify-center">
                <Star className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-semibold">Suporte Premium</h3>
              <p className="text-sm text-gray-600">
                Atendimento prioritário e consultoria especializada
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* FAQ Rápido */}
      <Card className="bg-white/80 backdrop-blur-sm border-gray-200">
        <CardHeader>
          <CardTitle className="text-center">Perguntas Frequentes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <h4 className="font-semibold text-gray-900">Posso cancelar a qualquer momento?</h4>
            <p className="text-sm text-gray-600">
              Sim! Você pode cancelar sua assinatura a qualquer momento sem taxas adicionais.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-gray-900">Como funciona a cobrança recorrente?</h4>
            <p className="text-sm text-gray-600">
              Salvamos seu método de pagamento de forma segura e cobramos automaticamente no vencimento.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-gray-900">Posso mudar de plano depois?</h4>
            <p className="text-sm text-gray-600">
              Sim! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-gray-900">Há garantia de reembolso?</h4>
            <p className="text-sm text-gray-600">
              Oferecemos 7 dias de garantia de satisfação. Se não gostar, devolvemos seu dinheiro.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
