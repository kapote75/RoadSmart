'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getCurrentUser, getTodayStats, getActiveTurno, startTurno, endTurno } from '@/lib/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Home, Map, DollarSign, BarChart3, Route, User, Play, Square, MapPin, Clock, Navigation } from 'lucide-react'

export default function DashboardPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<any>(null)
  const [turnoAtivo, setTurnoAtivo] = useState<any>(null)
  const [startingTurno, setStartingTurno] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const user = await getCurrentUser()
      if (!user) {
        router.push('/login')
        return
      }

      const [todayStats, activeTurno] = await Promise.all([
        getTodayStats(user.id),
        getActiveTurno(user.id)
      ])

      setStats(todayStats)
      setTurnoAtivo(activeTurno)
    } catch (error) {
      console.error('Error loading dashboard:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleTurno = async () => {
    setStartingTurno(true)
    try {
      const user = await getCurrentUser()
      if (!user) return

      if (turnoAtivo) {
        // End turno
        await endTurno(turnoAtivo.id, stats?.kmDia || 0)
        setTurnoAtivo(null)
      } else {
        // Start turno
        const newTurno = await startTurno(user.id)
        setTurnoAtivo(newTurno)
      }
      
      await loadData()
    } catch (error) {
      console.error('Error handling turno:', error)
    } finally {
      setStartingTurno(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#F5F5F5]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#FF8A00] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Header */}
      <header className="bg-[#1B2A41] text-white p-4 sticky top-0 z-10 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-[#FF8A00] p-2 rounded-lg">
              <svg width="24" height="24" viewBox="0 0 80 80" fill="none">
                <path d="M40 10L60 25V55L40 70L20 55V25L40 10Z" fill="white"/>
              </svg>
            </div>
            <h1 className="text-xl font-bold">RoadSmart</h1>
          </div>
          <Link href="/perfil">
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
              <User className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-4 pb-24 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-none shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Lucro de Hoje</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-[#1B2A41]">
                €{stats?.lucro?.toFixed(2) || '0.00'}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Ganhos: €{stats?.totalGanhos?.toFixed(2) || '0.00'}
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Horas Online</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-[#1B2A41]">
                {Math.floor((stats?.horasOnline || 0) / 60)}h {(stats?.horasOnline || 0) % 60}m
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {turnoAtivo ? 'Turno ativo' : 'Sem turno ativo'}
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Km do Dia</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-[#1B2A41]">
                {stats?.kmDia?.toFixed(0) || '0'} km
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Distância percorrida
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Turno Control */}
        <Card className="border-none shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-full ${turnoAtivo ? 'bg-green-100' : 'bg-gray-100'}`}>
                  <Clock className={`w-6 h-6 ${turnoAtivo ? 'text-green-600' : 'text-gray-400'}`} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-[#1B2A41]">
                    {turnoAtivo ? 'Turno em andamento' : 'Iniciar turno'}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {turnoAtivo ? 'Clica para terminar o turno' : 'Começa a trabalhar agora'}
                  </p>
                </div>
              </div>
              <Button
                onClick={handleTurno}
                disabled={startingTurno}
                className={`${
                  turnoAtivo 
                    ? 'bg-red-500 hover:bg-red-600' 
                    : 'bg-[#FF8A00] hover:bg-[#E67A00]'
                } text-white font-semibold px-8`}
              >
                {startingTurno ? (
                  'Processando...'
                ) : turnoAtivo ? (
                  <>
                    <Square className="w-4 h-4 mr-2" />
                    Terminar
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

        {/* Zona Sugerida */}
        <Card className="border-none shadow-lg bg-gradient-to-r from-[#FF8A00] to-[#FF6B00]">
          <CardContent className="p-6">
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/20 rounded-full">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Zona Quente Agora</h3>
                  <p className="text-sm text-white/90">Centro da cidade - Alta procura</p>
                </div>
              </div>
              <Link href="/mapa">
                <Button variant="secondary" className="bg-white text-[#FF8A00] hover:bg-white/90">
                  Ver Mapa
                  <Navigation className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-around items-center h-16">
          <Link href="/dashboard" className="flex flex-col items-center gap-1 text-[#FF8A00]">
            <Home className="w-6 h-6" />
            <span className="text-xs font-medium">Início</span>
          </Link>
          <Link href="/mapa" className="flex flex-col items-center gap-1 text-gray-400 hover:text-[#FF8A00]">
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
