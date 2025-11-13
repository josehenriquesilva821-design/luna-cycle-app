"use client"

import { BookOpen, Heart, Lightbulb, AlertCircle, CheckCircle } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

interface EducationalContentProps {
  currentPhase: string
}

export function EducationalContent({ currentPhase }: EducationalContentProps) {
  const phaseContent = {
    menstrual: {
      title: 'Fase Menstrual (Dias 1-5)',
      description: 'Durante a menstruação, o revestimento do útero é eliminado',
      tips: [
        'Use absorventes ou coletores menstruais confortáveis',
        'Mantenha-se hidratada',
        'Pratique exercícios leves como caminhada',
        'Aplique calor na região abdominal para aliviar cólicas'
      ],
      symptoms: ['Cólicas', 'Sangramento', 'Fadiga', 'Mudanças de humor'],
      nutrition: ['Ferro', 'Magnésio', 'Vitamina B6', 'Ômega-3']
    },
    follicular: {
      title: 'Fase Folicular (Dias 1-13)',
      description: 'Os folículos ovarianos começam a se desenvolver',
      tips: [
        'É um bom momento para começar novos projetos',
        'Energia em alta - aproveite para exercícios intensos',
        'Foque em atividades criativas',
        'Mantenha uma dieta equilibrada'
      ],
      symptoms: ['Energia aumentada', 'Humor positivo', 'Pele mais clara'],
      nutrition: ['Proteínas', 'Vitaminas do complexo B', 'Zinco', 'Antioxidantes']
    },
    ovulation: {
      title: 'Ovulação (Dia 14)',
      description: 'O óvulo é liberado do ovário - período mais fértil',
      tips: [
        'Se está tentando engravidar, este é o melhor momento',
        'Use métodos contraceptivos se não deseja engravidar',
        'Observe mudanças no muco cervical',
        'Monitore a temperatura corporal basal'
      ],
      symptoms: ['Dor pélvica leve', 'Muco cervical elástico', 'Aumento da libido'],
      nutrition: ['Ácido fólico', 'Vitamina E', 'Selênio', 'Coenzima Q10']
    },
    luteal: {
      title: 'Fase Lútea (Dias 15-28)',
      description: 'O corpo se prepara para uma possível gravidez',
      tips: [
        'Pratique técnicas de relaxamento',
        'Evite cafeína em excesso',
        'Mantenha rotina de sono regular',
        'Consuma alimentos ricos em magnésio'
      ],
      symptoms: ['TPM', 'Inchaço', 'Sensibilidade nos seios', 'Irritabilidade'],
      nutrition: ['Magnésio', 'Cálcio', 'Vitamina D', 'Triptofano']
    }
  }

  const currentContent = phaseContent[currentPhase as keyof typeof phaseContent]

  const generalTopics = [
    {
      title: 'Anatomia Feminina',
      content: 'O sistema reprodutor feminino é composto por ovários, trompas de falópio, útero e vagina. Cada parte tem funções específicas no ciclo menstrual.',
      icon: '🫀'
    },
    {
      title: 'Hormônios do Ciclo',
      content: 'Estrogênio, progesterona, FSH e LH trabalham juntos para regular o ciclo menstrual. Cada hormônio tem picos em momentos específicos.',
      icon: '🧬'
    },
    {
      title: 'Fertilidade e Concepção',
      content: 'A janela fértil geralmente ocorre 5 dias antes e 1 dia após a ovulação. Conhecer seu ciclo ajuda no planejamento familiar.',
      icon: '🌱'
    },
    {
      title: 'Distúrbios Menstruais',
      content: 'Irregularidades, dor excessiva ou sangramento anormal podem indicar condições que requerem atenção médica.',
      icon: '⚕️'
    }
  ]

  const mythsAndFacts = [
    {
      myth: 'Não se pode engravidar durante a menstruação',
      fact: 'Embora seja menos provável, é possível engravidar durante a menstruação, especialmente em ciclos curtos.',
      isMyth: true
    },
    {
      myth: 'Exercícios intensos devem ser evitados durante a menstruação',
      fact: 'Exercícios podem ajudar a reduzir cólicas e melhorar o humor. Ouça seu corpo e ajuste a intensidade.',
      isMyth: true
    },
    {
      myth: 'O ciclo menstrual normal tem sempre 28 dias',
      fact: 'Ciclos normais podem variar de 21 a 35 dias. O importante é a regularidade individual.',
      isMyth: true
    },
    {
      myth: 'A ovulação sempre ocorre no 14º dia',
      fact: 'A ovulação pode variar dependendo da duração do ciclo individual de cada mulher.',
      isMyth: true
    }
  ]

  return (
    <div className="space-y-6">
      {/* Conteúdo da Fase Atual */}
      <Card className="bg-gradient-to-r from-white to-pink-50/30 border-pink-100">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-pink-600" />
            {currentContent.title}
          </CardTitle>
          <CardDescription>
            {currentContent.description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-green-700 mb-2 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Dicas para esta fase
                </h4>
                <ul className="space-y-2">
                  {currentContent.tips.map((tip, index) => (
                    <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                      <span className="text-green-500 mt-1">•</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-blue-700 mb-2 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  Sintomas comuns
                </h4>
                <div className="flex flex-wrap gap-2">
                  {currentContent.symptoms.map((symptom, index) => (
                    <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-700">
                      {symptom}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-purple-700 mb-2 flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                Nutrição recomendada
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {currentContent.nutrition.map((nutrient, index) => (
                  <div key={index} className="bg-purple-50 rounded-lg p-3 text-center">
                    <span className="text-sm font-medium text-purple-700">{nutrient}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Conteúdo Educacional Geral */}
      <Tabs defaultValue="topics" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2 bg-white/80 backdrop-blur-sm border border-pink-100">
          <TabsTrigger value="topics" className="data-[state=active]:bg-pink-100 data-[state=active]:text-pink-700">
            Tópicos Gerais
          </TabsTrigger>
          <TabsTrigger value="myths" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
            Mitos e Verdades
          </TabsTrigger>
        </TabsList>

        <TabsContent value="topics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {generalTopics.map((topic, index) => (
              <Card key={index} className="bg-white/80 backdrop-blur-sm border-pink-100 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-lg">
                    <span className="text-2xl">{topic.icon}</span>
                    {topic.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {topic.content}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="myths" className="space-y-4">
          <Card className="bg-white/80 backdrop-blur-sm border-pink-100">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-purple-600" />
                Mitos e Verdades sobre o Ciclo Menstrual
              </CardTitle>
              <CardDescription>
                Esclareça dúvidas comuns e combata a desinformação
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="space-y-2">
                {mythsAndFacts.map((item, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="border border-gray-200 rounded-lg px-4">
                    <AccordionTrigger className="text-left hover:no-underline">
                      <div className="flex items-start gap-3">
                        <Badge variant={item.isMyth ? "destructive" : "default"} className="mt-1">
                          {item.isMyth ? "MITO" : "FATO"}
                        </Badge>
                        <span className="text-sm font-medium">{item.myth}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="pt-2 pl-16">
                        <p className="text-sm text-gray-700 leading-relaxed">
                          <strong className="text-green-700">Verdade:</strong> {item.fact}
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}