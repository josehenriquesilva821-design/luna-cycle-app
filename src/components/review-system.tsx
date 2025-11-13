"use client"

import { useState } from 'react'
import { Star, MessageSquare, ThumbsUp, Calendar, TrendingUp, Award } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'

interface Review {
  id: string
  rating: number
  comment: string
  category: 'app' | 'predictions' | 'ai_chat' | 'content' | 'overall'
  date: string
  helpful: number
}

interface ReviewSystemProps {
  onReviewSubmit: (review: Omit<Review, 'id' | 'date' | 'helpful'>) => void
}

export function ReviewSystem({ onReviewSubmit }: ReviewSystemProps) {
  const [selectedCategory, setSelectedCategory] = useState<Review['category']>('overall')
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [hoveredStar, setHoveredStar] = useState(0)

  const categories = {
    overall: { name: 'Experiência Geral', icon: Award },
    predictions: { name: 'Previsões do Ciclo', icon: TrendingUp },
    ai_chat: { name: 'Chat com IA', icon: MessageSquare },
    content: { name: 'Conteúdo Educativo', icon: Calendar },
    app: { name: 'Interface do App', icon: Star }
  }

  const reviews: Review[] = [
    {
      id: '1',
      rating: 5,
      comment: 'O Luna Cycle mudou completamente como eu entendo meu corpo! As previsões são muito precisas e o chat com IA é incrível.',
      category: 'overall',
      date: '2024-01-15',
      helpful: 12
    },
    {
      id: '2',
      rating: 4,
      comment: 'Adoro o conteúdo educativo, aprendi muito sobre as fases do ciclo. Só gostaria de mais exercícios personalizados.',
      category: 'content',
      date: '2024-01-10',
      helpful: 8
    },
    {
      id: '3',
      rating: 5,
      comment: 'A IA realmente entende sobre saúde feminina! Sempre me dá conselhos úteis e personalizados.',
      category: 'ai_chat',
      date: '2024-01-08',
      helpful: 15
    }
  ]

  const handleSubmit = () => {
    if (rating === 0 || !comment.trim()) return

    onReviewSubmit({
      rating,
      comment: comment.trim(),
      category: selectedCategory
    })

    // Reset form
    setRating(0)
    setComment('')
    setSelectedCategory('overall')
  }

  const getAverageRating = () => {
    const total = reviews.reduce((sum, review) => sum + review.rating, 0)
    return (total / reviews.length).toFixed(1)
  }

  const getRatingDistribution = () => {
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
    reviews.forEach(review => {
      distribution[review.rating as keyof typeof distribution]++
    })
    return distribution
  }

  const distribution = getRatingDistribution()

  return (
    <div className="space-y-6">
      {/* Header com Estatísticas */}
      <Card className="bg-gradient-to-r from-white to-purple-50/30 border-purple-100">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="w-6 h-6 text-yellow-500" />
            Avaliações e Feedback
          </CardTitle>
          <CardDescription>
            Sua opinião nos ajuda a melhorar continuamente
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Média Geral */}
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-purple-600">{getAverageRating()}</div>
              <div className="flex justify-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-5 h-5 ${
                      star <= Math.round(parseFloat(getAverageRating()))
                        ? 'text-yellow-500 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm text-gray-600">{reviews.length} avaliações</p>
            </div>

            {/* Distribuição */}
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map((stars) => (
                <div key={stars} className="flex items-center gap-2 text-sm">
                  <span className="w-8">{stars}★</span>
                  <Progress 
                    value={(distribution[stars as keyof typeof distribution] / reviews.length) * 100} 
                    className="flex-1 h-2"
                  />
                  <span className="w-8 text-gray-600">
                    {distribution[stars as keyof typeof distribution]}
                  </span>
                </div>
              ))}
            </div>

            {/* Categorias Mais Avaliadas */}
            <div className="space-y-2">
              <h4 className="font-medium text-gray-700">Mais Avaliadas:</h4>
              <div className="space-y-1">
                <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                  Chat IA - 4.8★
                </Badge>
                <Badge variant="secondary" className="bg-pink-100 text-pink-700">
                  Previsões - 4.6★
                </Badge>
                <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                  Conteúdo - 4.5★
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Formulário de Avaliação */}
        <Card className="bg-white/80 backdrop-blur-sm border-pink-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-pink-600" />
              Deixe sua Avaliação
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Categoria */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                O que você gostaria de avaliar?
              </label>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(categories).map(([key, category]) => {
                  const categoryKey = key as Review['category']
                  const Icon = category.icon
                  return (
                    <Button
                      key={key}
                      variant={selectedCategory === categoryKey ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(categoryKey)}
                      className={`justify-start h-auto py-3 ${
                        selectedCategory === categoryKey
                          ? 'bg-pink-600 hover:bg-pink-700'
                          : 'border-pink-200 hover:bg-pink-50'
                      }`}
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {category.name}
                    </Button>
                  )
                })}
              </div>
            </div>

            {/* Rating */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Sua avaliação:
              </label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoveredStar(star)}
                    onMouseLeave={() => setHoveredStar(0)}
                    className="transition-colors"
                  >
                    <Star
                      className={`w-8 h-8 ${
                        star <= (hoveredStar || rating)
                          ? 'text-yellow-500 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
              {rating > 0 && (
                <p className="text-sm text-gray-600">
                  {rating === 1 && "Muito insatisfeita"}
                  {rating === 2 && "Insatisfeita"}
                  {rating === 3 && "Neutra"}
                  {rating === 4 && "Satisfeita"}
                  {rating === 5 && "Muito satisfeita"}
                </p>
              )}
            </div>

            {/* Comentário */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Conte-nos mais sobre sua experiência:
              </label>
              <Textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="O que você mais gosta? O que podemos melhorar?"
                className="min-h-[100px] border-pink-200 focus:border-pink-400"
              />
            </div>

            <Button
              onClick={handleSubmit}
              disabled={rating === 0 || !comment.trim()}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
            >
              Enviar Avaliação
            </Button>
          </CardContent>
        </Card>

        {/* Avaliações Recentes */}
        <Card className="bg-white/80 backdrop-blur-sm border-blue-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ThumbsUp className="w-5 h-5 text-blue-600" />
              Avaliações Recentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="space-y-2 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${
                              star <= review.rating
                                ? 'text-yellow-500 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {categories[review.category].name}
                      </Badge>
                    </div>
                    <span className="text-xs text-gray-500">
                      {new Date(review.date).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-700">{review.comment}</p>
                  
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <ThumbsUp className="w-3 h-3" />
                    <span>{review.helpful} pessoas acharam útil</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sugestões de Melhoria */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-700">
            <TrendingUp className="w-5 h-5" />
            Como Usamos Seu Feedback
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <Star className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold">Melhorias Contínuas</h3>
              <p className="text-gray-600">
                Suas sugestões direcionam nossas atualizações mensais
              </p>
            </div>
            
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <MessageSquare className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold">IA Mais Inteligente</h3>
              <p className="text-gray-600">
                Feedback sobre o chat ajuda a treinar nossa IA
              </p>
            </div>
            
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold">Novos Recursos</h3>
              <p className="text-gray-600">
                Ideias populares viram funcionalidades reais
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}