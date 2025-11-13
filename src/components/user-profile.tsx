"use client"

import { useState } from 'react'
import { User, MapPin, Calendar, Heart, Shield, Edit3, Save, X } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

interface UserProfile {
  name: string
  nickname?: string
  preferredName: 'name' | 'nickname'
  age: number
  location: string
  cycleLength: number
  periodLength: number
  lastPeriod: string
  sexuallyActive: boolean
  lifestyle: string
  interests: string[]
  bodyKnowledge: 'beginner' | 'intermediate' | 'advanced'
  healthConcerns: string[]
  preferredActivities: string[]
}

interface UserProfileProps {
  onProfileUpdate: (profile: UserProfile) => void
}

export function UserProfile({ onProfileUpdate }: UserProfileProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState<UserProfile>(() => {
    const savedProfile = localStorage.getItem('lunaUserProfile')
    if (savedProfile) {
      return JSON.parse(savedProfile)
    }
    return {
      name: 'Ana Silva',
      nickname: '',
      preferredName: 'name' as const,
      age: 28,
      location: 'São Paulo, SP',
      cycleLength: 28,
      periodLength: 5,
      lastPeriod: '2024-01-15',
      sexuallyActive: true,
      lifestyle: 'Trabalho em escritório, pratico yoga 3x por semana',
      interests: ['Yoga', 'Leitura', 'Culinária', 'Natureza'],
      bodyKnowledge: 'intermediate' as const,
      healthConcerns: ['Cólicas intensas', 'TPM'],
      preferredActivities: ['Caminhada', 'Yoga', 'Meditação']
    }
  })

  const handleSave = () => {
    setIsEditing(false)
    localStorage.setItem('lunaUserProfile', JSON.stringify(profile))
    onProfileUpdate(profile)
  }

  const addInterest = (interest: string) => {
    if (interest && !profile.interests.includes(interest)) {
      setProfile(prev => ({
        ...prev,
        interests: [...prev.interests, interest]
      }))
    }
  }

  const removeInterest = (interest: string) => {
    setProfile(prev => ({
      ...prev,
      interests: prev.interests.filter(i => i !== interest)
    }))
  }

  const getDisplayName = () => {
    if (profile.preferredName === 'nickname' && profile.nickname) {
      return profile.nickname
    }
    return profile.name.split(' ')[0] // Retorna apenas o primeiro nome
  }

  return (
    <div className="space-y-6">
      {/* Header do Perfil */}
      <Card className="bg-gradient-to-r from-white to-purple-50/30 border-purple-100">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl">{getDisplayName()}</CardTitle>
                <CardDescription className="flex items-center gap-4 text-base">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {profile.age} anos
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {profile.location}
                  </span>
                </CardDescription>
              </div>
            </div>
            <Button
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              className={isEditing ? "bg-green-600 hover:bg-green-700" : "bg-purple-600 hover:bg-purple-700"}
            >
              {isEditing ? <Save className="w-4 h-4 mr-2" /> : <Edit3 className="w-4 h-4 mr-2" />}
              {isEditing ? 'Salvar' : 'Editar'}
            </Button>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Informações Básicas */}
        <Card className="bg-white/80 backdrop-blur-sm border-pink-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5 text-pink-600" />
              Informações Básicas
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {isEditing ? (
              <>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Nome Completo</Label>
                    <Input
                      id="name"
                      value={profile.name}
                      onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Seu nome completo"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="nickname">Apelido (opcional)</Label>
                    <Input
                      id="nickname"
                      value={profile.nickname || ''}
                      onChange={(e) => setProfile(prev => ({ ...prev, nickname: e.target.value }))}
                      placeholder="Como prefere ser chamada?"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Deixe em branco para usar seu primeiro nome
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="preferredName">Como prefere ser chamada no app?</Label>
                    <Select
                      value={profile.preferredName}
                      onValueChange={(value) => setProfile(prev => ({ ...prev, preferredName: value as 'name' | 'nickname' }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="name">Primeiro nome ({profile.name.split(' ')[0]})</SelectItem>
                        <SelectItem value="nickname" disabled={!profile.nickname}>
                          Apelido {profile.nickname ? `(${profile.nickname})` : '(configure um apelido)'}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="age">Idade</Label>
                    <Input
                      id="age"
                      type="number"
                      value={profile.age}
                      onChange={(e) => setProfile(prev => ({ ...prev, age: parseInt(e.target.value) }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="location">Localização</Label>
                    <Input
                      id="location"
                      value={profile.location}
                      onChange={(e) => setProfile(prev => ({ ...prev, location: e.target.value }))}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="lifestyle">Estilo de Vida</Label>
                  <Textarea
                    id="lifestyle"
                    value={profile.lifestyle}
                    onChange={(e) => setProfile(prev => ({ ...prev, lifestyle: e.target.value }))}
                    placeholder="Descreva seu dia a dia, trabalho, atividades..."
                  />
                </div>
              </>
            ) : (
              <>
                <div className="space-y-3">
                  <div>
                    <span className="font-medium text-gray-600">Nome:</span>
                    <p>{profile.name}</p>
                  </div>
                  
                  {profile.nickname && (
                    <div>
                      <span className="font-medium text-gray-600">Apelido:</span>
                      <p>{profile.nickname}</p>
                    </div>
                  )}

                  <div>
                    <span className="font-medium text-gray-600">Chamada como:</span>
                    <Badge variant="secondary" className="ml-2 bg-pink-100 text-pink-700">
                      {getDisplayName()}
                    </Badge>
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-600">Idade:</span>
                    <p>{profile.age} anos</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Localização:</span>
                    <p>{profile.location}</p>
                  </div>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Estilo de Vida:</span>
                  <p className="text-sm text-gray-700">{profile.lifestyle}</p>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Informações do Ciclo */}
        <Card className="bg-white/80 backdrop-blur-sm border-purple-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-purple-600" />
              Informações do Ciclo
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {isEditing ? (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="cycleLength">Duração do Ciclo (dias)</Label>
                    <Input
                      id="cycleLength"
                      type="number"
                      value={profile.cycleLength}
                      onChange={(e) => setProfile(prev => ({ ...prev, cycleLength: parseInt(e.target.value) }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="periodLength">Duração da Menstruação (dias)</Label>
                    <Input
                      id="periodLength"
                      type="number"
                      value={profile.periodLength}
                      onChange={(e) => setProfile(prev => ({ ...prev, periodLength: parseInt(e.target.value) }))}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="lastPeriod">Última Menstruação</Label>
                  <Input
                    id="lastPeriod"
                    type="date"
                    value={profile.lastPeriod}
                    onChange={(e) => setProfile(prev => ({ ...prev, lastPeriod: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="bodyKnowledge">Conhecimento sobre o Corpo</Label>
                  <Select
                    value={profile.bodyKnowledge}
                    onValueChange={(value) => setProfile(prev => ({ ...prev, bodyKnowledge: value as any }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Iniciante</SelectItem>
                      <SelectItem value="intermediate">Intermediário</SelectItem>
                      <SelectItem value="advanced">Avançado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-600">Ciclo:</span>
                    <p>{profile.cycleLength} dias</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Menstruação:</span>
                    <p>{profile.periodLength} dias</p>
                  </div>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Última Menstruação:</span>
                  <p>{new Date(profile.lastPeriod).toLocaleDateString('pt-BR')}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Conhecimento:</span>
                  <Badge variant="secondary" className="ml-2">
                    {profile.bodyKnowledge === 'beginner' ? 'Iniciante' : 
                     profile.bodyKnowledge === 'intermediate' ? 'Intermediário' : 'Avançado'}
                  </Badge>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Interesses e Atividades */}
        <Card className="bg-white/80 backdrop-blur-sm border-green-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-green-600" />
              Interesses e Atividades
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <span className="font-medium text-gray-600 block mb-2">Interesses:</span>
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((interest, index) => (
                  <Badge key={index} variant="secondary" className="bg-green-100 text-green-700">
                    {interest}
                    {isEditing && (
                      <X 
                        className="w-3 h-3 ml-1 cursor-pointer" 
                        onClick={() => removeInterest(interest)}
                      />
                    )}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <span className="font-medium text-gray-600 block mb-2">Atividades Preferidas:</span>
              <div className="flex flex-wrap gap-2">
                {profile.preferredActivities.map((activity, index) => (
                  <Badge key={index} variant="outline" className="border-green-200 text-green-700">
                    {activity}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Preocupações de Saúde */}
        <Card className="bg-white/80 backdrop-blur-sm border-orange-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-orange-600" />
              Preocupações de Saúde
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {profile.healthConcerns.map((concern, index) => (
                <Badge key={index} variant="secondary" className="bg-orange-100 text-orange-700">
                  {concern}
                </Badge>
              ))}
            </div>
            {profile.healthConcerns.length === 0 && (
              <p className="text-gray-500 text-sm">Nenhuma preocupação registrada</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
