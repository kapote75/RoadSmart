'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { usePlanGuard } from '@/hooks/usePlanGuard'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Home, Map, DollarSign, BarChart3, Route, MapPin, TrendingUp, Clock, Flame } from 'lucide-react'

const zonasQuentes = [
  {
    id: 1,
    nome: 'Centro Histórico',
    nivel: 5,
    horario: '18:00 - 02:00',
    tipo: 'Restaurantes & Bares',
    coordenadas: { lat: 38.7223, lng: -9.1393 }
  },
  {
    id: 2,
    nome: 'Aeroporto',
    nivel: 4,
    horario: '06:00 - 23:00',
    tipo: 'Viagens longas',
    coordenadas: { lat: 38.7756, lng: -9.1354 }
  },
  {
    id: 3,
    nome: 'Parque das Nações',
    nivel: 4,
    horario: '12:00 - 22:00',
    tipo: 'Eventos & Shopping',
    coordenadas: { lat: 38.7682, lng: -9.0942 }
  },
  {
    id: 4,
    nome: 'Bairro Alto',
    nivel: 5,
    horario: '22:00 - 04:00',
    tipo: 'Vida noturna',
    coordenadas: { lat: 38.7139, lng: -9.1459 }
  },
  {
    id: 5,
    nome: 'Estação Oriente',
    nivel: 3,
    horario: '07:00 - 20:00',
    tipo: 'Transportes',
    coordenadas: { lat: 38.7687, lng: -9.0983 }
  }
]

export default function MapaPage() {
  const { hasAccess, loading } = usePlanGuard('pro')
  const router = useRouter()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#F5F5F5]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#FF8A00] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Verificando acesso...</p>
        </div>
      </div>
    )
  }

  if (!hasAccess) {
    return null
  }

  const getNivelColor = (nivel: number) => {
    if (nivel >= 5) return 'bg-red-500'
    if (nivel >= 4) return 'bg-orange-500'
    if (nivel >= 3) return 'bg-yellow-500'
    return 'bg-green-500'
  }

  const getNivelText = (nivel: number) => {
    if (nivel >= 5) return 'Muito Alta'
    if (nivel >= 4) return 'Alta'
    if (nivel >= 3) return 'Média'
    return 'Baixa'
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Header */}
      <header className="bg-[#1B2A41] text-white p-4 sticky top-0 z-10 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <Map className="w-6 h-6" />
            Zonas Quentes
          </h1>
          <p className="text-sm text-white/70 mt-1">Atualizado há 5 minutos</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-4 pb-24 space-y-4">
        {/* Map Placeholder */}
        <Card className="border-none shadow-lg overflow-hidden">
          <div className="h-64 bg-gradient-to-br from-[#1B2A41] to-[#2D3E5F] relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <MapPin className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-semibold">Mapa Interativo</p>
                <p className="text-sm text-white/70">Visualização em tempo real das zonas quentes</p>
              </div>
            </div>
            
            {/* Simulated markers */}
            <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
            <div className="absolute top-1/2 right-1/3 w-4 h-4 bg-orange-500 rounded-full animate-pulse"></div>
            <div className="absolute bottom-1/3 left-1/2 w-4 h-4 bg-yellow-500 rounded-full animate-pulse"></div>
          </div>
        </Card>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          <Button variant="default" className="bg-[#FF8A00] hover:bg-[#E67A00] text-white whitespace-nowrap">
            Todas
          </Button>
          <Button variant="outline" className="whitespace-nowrap">
            Vida Noturna
          </Button>
          <Button variant="outline" className="whitespace-nowrap">
            Aeroportos
          </Button>
          <Button variant="outline" className="whitespace-nowrap">
            Eventos
          </Button>
          <Button variant="outline" className="whitespace-nowrap">
            Transportes
          </Button>
        </div>

        {/* Zonas List */}
        <div className="space-y-3">
          {zonasQuentes.map((zona) => (
            <Card key={zona.id} className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-3 h-3 rounded-full ${getNivelColor(zona.nivel)} animate-pulse`}></div>
                      <h3 className="font-semibold text-lg text-[#1B2A41]">{zona.nome}</h3>
                      <Badge variant="secondary" className="text-xs">
                        {zona.tipo}
                      </Badge>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Flame className="w-4 h-4 text-[#FF8A00]" />
                        <span>Procura: {getNivelText(zona.nivel)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span>{zona.horario}</span>
                      </div>
                    </div>
                  </div>

                  <Button 
                    size="sm" 
                    className="bg-[#FF8A00] hover:bg-[#E67A00] text-white"
                  >
                    Navegar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pro Feature Banner */}
        <Card className="border-none shadow-lg bg-gradient-to-r from-[#1B2A41] to-[#2D3E5F]">
          <CardContent className="p-6 text-center text-white">
            <TrendingUp className="w-12 h-12 mx-auto mb-3 text-[#FF8A00]" />
            <h3 className="font-bold text-lg mb-2">Previsões Inteligentes</h3>
            <p className="text-sm text-white/80 mb-4">
              Vê previsões de procura para as próximas horas e planeia melhor o teu dia
            </p>
            <Badge className="bg-[#FF8A00] text-white">
              Funcionalidade Pro Ativa
            </Badge>
          </CardContent>
        </Card>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-around items-center h-16">
          <Link href="/dashboard" className="flex flex-col items-center gap-1 text-gray-400 hover:text-[#FF8A00]">
            <Home className="w-6 h-6" />
            <span className="text-xs font-medium">Início</span>
          </Link>
          <Link href="/mapa" className="flex flex-col items-center gap-1 text-[#FF8A00]">
            <Map className="w-6 h-6" />
            <span className="text-xs font-medium">Mapa</span>
          </Link>
          <Link href="/financas" className="flex flex-col items-center gap-1 text-gray-400 hover:text-[#FF8A00]">
            <DollarSign className="w-6 h-6" />
            <span className="text-xs font-medium">Finanças</span>
          </Link>
          <Link href="/relatorios" className="flex flex-col items-center gap-1 text-gray-400 hover:text-[#FF8A00]">
            <BarChart3 className="w-6 h-6" />
            <span className="text-xs font-medium">Relatórios</span>
          </Link>
          <Link href="/rotas" className="flex flex-col items-center gap-1 text-gray-400 hover:text-[#FF8A00]">
            <Route className="w-6 h-6" />
            <span className="text-xs font-medium">Rotas</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
