"use client"

import { useState } from 'react'
import { CreditCard, Smartphone, QrCode, Check, Lock, ArrowLeft, AlertCircle } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { supabase } from '@/lib/supabase'

interface CheckoutGatewayProps {
  planType: 'monthly' | 'annual'
  onBack: () => void
  onSuccess: () => void
  userId: string
}

export function CheckoutGateway({ planType, onBack, onSuccess, userId }: CheckoutGatewayProps) {
  const [paymentMethod, setPaymentMethod] = useState<'credit_card' | 'apple_pay' | 'google_pay' | 'pix'>('credit_card')
  const [savePaymentMethod, setSavePaymentMethod] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  // Dados do cartão
  const [cardNumber, setCardNumber] = useState('')
  const [cardName, setCardName] = useState('')
  const [cardExpiry, setCardExpiry] = useState('')
  const [cardCvv, setCardCvv] = useState('')
  
  // Dados PIX
  const [pixKey, setPixKey] = useState('')
  const [showPixQR, setShowPixQR] = useState(false)

  const planDetails = {
    monthly: {
      name: 'Plano Mensal',
      price: 29.90,
      billing: 'Cobrado mensalmente',
      features: ['Acesso completo', 'Chat IA ilimitado', 'Análises avançadas', 'Suporte prioritário']
    },
    annual: {
      name: 'Plano Anual',
      price: 299.90,
      originalPrice: 358.80,
      billing: 'Cobrado anualmente',
      savings: 'Economize R$ 58,90',
      features: ['Acesso completo', 'Chat IA ilimitado', 'Análises avançadas', 'Suporte prioritário', '2 meses grátis']
    }
  }

  const plan = planDetails[planType]

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '')
    const formatted = cleaned.match(/.{1,4}/g)?.join(' ') || cleaned
    return formatted.substring(0, 19) // 16 dígitos + 3 espaços
  }

  const formatExpiry = (value: string) => {
    const cleaned = value.replace(/\D/g, '')
    if (cleaned.length >= 2) {
      return cleaned.substring(0, 2) + '/' + cleaned.substring(2, 4)
    }
    return cleaned
  }

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value)
    setCardNumber(formatted)
  }

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiry(e.target.value)
    setCardExpiry(formatted)
  }

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').substring(0, 4)
    setCardCvv(value)
  }

  const processPayment = async () => {
    setIsProcessing(true)
    setError(null)

    try {
      // 1. Salvar método de pagamento se solicitado
      let paymentMethodId = null
      
      if (savePaymentMethod && paymentMethod === 'credit_card') {
        const { data: savedMethod, error: methodError } = await supabase
          .from('payment_methods')
          .insert({
            user_id: userId,
            type: paymentMethod,
            card_last_four: cardNumber.replace(/\s/g, '').slice(-4),
            card_brand: detectCardBrand(cardNumber),
            card_expiry: cardExpiry,
            is_default: true
          })
          .select()
          .single()

        if (methodError) throw methodError
        paymentMethodId = savedMethod.id
      }

      // 2. Criar assinatura
      const nextBillingDate = new Date()
      if (planType === 'monthly') {
        nextBillingDate.setMonth(nextBillingDate.getMonth() + 1)
      } else {
        nextBillingDate.setFullYear(nextBillingDate.getFullYear() + 1)
      }

      const { data: subscription, error: subError } = await supabase
        .from('subscriptions')
        .insert({
          user_id: userId,
          plan_type: planType,
          status: 'active',
          payment_method_id: paymentMethodId,
          amount: plan.price,
          currency: 'BRL',
          next_billing_date: nextBillingDate.toISOString()
        })
        .select()
        .single()

      if (subError) throw subError

      // 3. Registrar pagamento
      const { error: paymentError } = await supabase
        .from('payments')
        .insert({
          user_id: userId,
          subscription_id: subscription.id,
          amount: plan.price,
          currency: 'BRL',
          status: 'completed',
          payment_method: paymentMethod,
          transaction_id: `TXN-${Date.now()}`
        })

      if (paymentError) throw paymentError

      // Sucesso!
      setTimeout(() => {
        setIsProcessing(false)
        onSuccess()
      }, 2000)

    } catch (err: any) {
      setError(err.message || 'Erro ao processar pagamento')
      setIsProcessing(false)
    }
  }

  const detectCardBrand = (number: string): string => {
    const cleaned = number.replace(/\s/g, '')
    if (cleaned.startsWith('4')) return 'Visa'
    if (cleaned.startsWith('5')) return 'Mastercard'
    if (cleaned.startsWith('3')) return 'Amex'
    if (cleaned.startsWith('6')) return 'Elo'
    return 'Desconhecido'
  }

  const handlePixPayment = () => {
    setShowPixQR(true)
    // Simular geração de QR Code
    setTimeout(() => {
      processPayment()
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 p-4">
      <div className="max-w-4xl mx-auto">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Resumo do Pedido */}
          <Card className="lg:col-span-1 bg-white/80 backdrop-blur-sm border-purple-100 h-fit">
            <CardHeader>
              <CardTitle>Resumo do Pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg">{plan.name}</h3>
                <p className="text-sm text-gray-600">{plan.billing}</p>
              </div>

              <Separator />

              <div className="space-y-2">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="space-y-2">
                {planType === 'annual' && (
                  <>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Valor original</span>
                      <span className="line-through">R$ {planDetails.annual.originalPrice?.toFixed(2)}</span>
                    </div>
                    <Badge className="bg-green-100 text-green-700 w-full justify-center">
                      {planDetails.annual.savings}
                    </Badge>
                  </>
                )}
                <div className="flex justify-between items-center pt-2">
                  <span className="font-semibold">Total</span>
                  <span className="text-2xl font-bold text-purple-600">
                    R$ {plan.price.toFixed(2)}
                  </span>
                </div>
              </div>

              <Alert className="bg-blue-50 border-blue-200">
                <Lock className="w-4 h-4 text-blue-600" />
                <AlertDescription className="text-sm text-blue-800">
                  Pagamento 100% seguro e criptografado
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* Formulário de Pagamento */}
          <Card className="lg:col-span-2 bg-white/80 backdrop-blur-sm border-pink-100">
            <CardHeader>
              <CardTitle>Método de Pagamento</CardTitle>
              <CardDescription>Escolha como deseja pagar</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="w-4 h-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Seleção de Método */}
              <RadioGroup value={paymentMethod} onValueChange={(value: any) => setPaymentMethod(value)}>
                <div className="grid grid-cols-2 gap-4">
                  <Label
                    htmlFor="credit_card"
                    className={`flex flex-col items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      paymentMethod === 'credit_card' ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <RadioGroupItem value="credit_card" id="credit_card" className="sr-only" />
                    <CreditCard className="w-8 h-8 mb-2 text-purple-600" />
                    <span className="font-medium">Cartão de Crédito</span>
                  </Label>

                  <Label
                    htmlFor="pix"
                    className={`flex flex-col items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      paymentMethod === 'pix' ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <RadioGroupItem value="pix" id="pix" className="sr-only" />
                    <QrCode className="w-8 h-8 mb-2 text-purple-600" />
                    <span className="font-medium">PIX</span>
                  </Label>

                  <Label
                    htmlFor="apple_pay"
                    className={`flex flex-col items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      paymentMethod === 'apple_pay' ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <RadioGroupItem value="apple_pay" id="apple_pay" className="sr-only" />
                    <Smartphone className="w-8 h-8 mb-2 text-purple-600" />
                    <span className="font-medium">Apple Pay</span>
                  </Label>

                  <Label
                    htmlFor="google_pay"
                    className={`flex flex-col items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      paymentMethod === 'google_pay' ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <RadioGroupItem value="google_pay" id="google_pay" className="sr-only" />
                    <Smartphone className="w-8 h-8 mb-2 text-purple-600" />
                    <span className="font-medium">Google Pay</span>
                  </Label>
                </div>
              </RadioGroup>

              {/* Formulário de Cartão de Crédito */}
              {paymentMethod === 'credit_card' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div>
                    <Label htmlFor="cardNumber">Número do Cartão</Label>
                    <Input
                      id="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      maxLength={19}
                    />
                  </div>

                  <div>
                    <Label htmlFor="cardName">Nome no Cartão</Label>
                    <Input
                      id="cardName"
                      placeholder="NOME COMO ESTÁ NO CARTÃO"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value.toUpperCase())}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="cardExpiry">Validade</Label>
                      <Input
                        id="cardExpiry"
                        placeholder="MM/AA"
                        value={cardExpiry}
                        onChange={handleExpiryChange}
                        maxLength={5}
                      />
                    </div>
                    <div>
                      <Label htmlFor="cardCvv">CVV</Label>
                      <Input
                        id="cardCvv"
                        placeholder="123"
                        type="password"
                        value={cardCvv}
                        onChange={handleCvvChange}
                        maxLength={4}
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="saveCard"
                      checked={savePaymentMethod}
                      onCheckedChange={(checked) => setSavePaymentMethod(checked as boolean)}
                    />
                    <Label htmlFor="saveCard" className="text-sm cursor-pointer">
                      Salvar cartão para futuras cobranças
                    </Label>
                  </div>
                </div>
              )}

              {/* PIX */}
              {paymentMethod === 'pix' && !showPixQR && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <Alert className="bg-purple-50 border-purple-200">
                    <QrCode className="w-4 h-4 text-purple-600" />
                    <AlertDescription className="text-sm text-purple-800">
                      Você será redirecionado para gerar o QR Code do PIX
                    </AlertDescription>
                  </Alert>
                </div>
              )}

              {paymentMethod === 'pix' && showPixQR && (
                <div className="space-y-4 animate-in fade-in duration-300 text-center">
                  <div className="w-64 h-64 mx-auto bg-white border-4 border-purple-500 rounded-lg flex items-center justify-center">
                    <QrCode className="w-48 h-48 text-purple-600" />
                  </div>
                  <p className="text-sm text-gray-600">
                    Escaneie o QR Code com o app do seu banco
                  </p>
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-purple-600 rounded-full animate-pulse" />
                    <span className="text-sm text-gray-600">Aguardando pagamento...</span>
                  </div>
                </div>
              )}

              {/* Apple Pay / Google Pay */}
              {(paymentMethod === 'apple_pay' || paymentMethod === 'google_pay') && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <Alert className="bg-blue-50 border-blue-200">
                    <Smartphone className="w-4 h-4 text-blue-600" />
                    <AlertDescription className="text-sm text-blue-800">
                      Você será redirecionado para completar o pagamento com {paymentMethod === 'apple_pay' ? 'Apple Pay' : 'Google Pay'}
                    </AlertDescription>
                  </Alert>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="saveWallet"
                      checked={savePaymentMethod}
                      onCheckedChange={(checked) => setSavePaymentMethod(checked as boolean)}
                    />
                    <Label htmlFor="saveWallet" className="text-sm cursor-pointer">
                      Salvar para futuras cobranças
                    </Label>
                  </div>
                </div>
              )}

              {/* Botão de Pagamento */}
              <Button
                onClick={paymentMethod === 'pix' && !showPixQR ? handlePixPayment : processPayment}
                disabled={isProcessing || (paymentMethod === 'pix' && showPixQR)}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-6 text-lg"
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Processando...
                  </>
                ) : paymentMethod === 'pix' && !showPixQR ? (
                  <>
                    <QrCode className="w-5 h-5 mr-2" />
                    Gerar QR Code PIX
                  </>
                ) : (
                  <>
                    <Lock className="w-5 h-5 mr-2" />
                    Finalizar Pagamento - R$ {plan.price.toFixed(2)}
                  </>
                )}
              </Button>

              <p className="text-xs text-center text-gray-500">
                Ao confirmar o pagamento, você concorda com nossos Termos de Serviço e Política de Privacidade
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
