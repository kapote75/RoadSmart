'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { usePlanGuard } from '@/hooks/usePlanGuard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Home, Map, DollarSign, BarChart3, Route, TrendingUp, Calendar, Download } from 'lucide-react'

export default function RelatoriosPage() {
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

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Header */}
      <header className="bg-[#1B2A41] text-white p-4 sticky top-0 z-10 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <BarChart3 className="w-6 h-6" />
            Relatórios
          </h1>
          <p className="text-sm text-white/70 mt-1">Análise completa dos teus ganhos</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-4 pb-24 space-y-4">
        <Tabs defaultValue="dia" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="dia">Dia</TabsTrigger>
            <TabsTrigger value="semana">Semana</TabsTrigger>
            <TabsTrigger value="mes">Mês</TabsTrigger>
          </TabsList>

          <TabsContent value="dia" className="space-y-4 mt-4">
            {/* Today Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="border-none shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs text-gray-600">Ganhos</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-green-600">€125.50</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs text-gray-600">Despesas</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-red-600">€35.20</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs text-gray-600">Lucro</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-[#1B2A41]">€90.30</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs text-gray-600">€/Hora</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-[#FF8A00]">€15.05</p>
                </CardContent>
              </Card>
            </div>

            {/* Chart Placeholder */}
            <Card className="border-none shadow-lg">
              <CardHeader>
                <CardTitle className="text-sm">Ganhos por Hora</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gradient-to-t from-[#FF8A00]/10 to-transparent rounded-lg flex items-end justify-around p-4 gap-2">
                  {[40, 65, 45, 80, 95, 70, 55, 85].map((height, i) => (
                    <div key={i} className="flex-1 bg-[#FF8A00] rounded-t-lg" style={{ height: `${height}%` }}></div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Details */}
            <Card className="border-none shadow-lg">
              <CardHeader>
                <CardTitle className="text-sm">Detalhes do Dia</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Horas trabalhadas</span>
                  <span className="font-semibold">6h 30m</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Viagens realizadas</span>
                  <span className="font-semibold">18</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Km percorridos</span>
                  <span className="font-semibold">142 km</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Média por viagem</span>
                  <span className="font-semibold">€6.97</span>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="semana" className="space-y-4 mt-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="border-none shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs text-gray-600">Ganhos</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-green-600">€875.40</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs text-gray-600">Despesas</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-red-600">€246.80</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs text-gray-600">Lucro</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-[#1B2A41]">€628.60</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs text-gray-600">Dias</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-[#FF8A00]">5/7</p>
                </CardContent>
              </Card>
            </div>

            <Card className="border-none shadow-lg">
              <CardHeader>
                <CardTitle className="text-sm">Ganhos por Dia</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gradient-to-t from-[#FF8A00]/10 to-transparent rounded-lg flex items-end justify-around p-4 gap-2">
                  {[70, 85, 60, 90, 75, 40, 65].map((height, i) => (
                    <div key={i} className="flex-1 bg-[#FF8A00] rounded-t-lg" style={{ height: `${height}%` }}></div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="mes" className="space-y-4 mt-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="border-none shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs text-gray-600">Ganhos</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-green-600">€3,542.80</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs text-gray-600">Despesas</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-red-600">€987.40</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs text-gray-600">Lucro</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-[#1B2A41]">€2,555.40</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs text-gray-600">Dias</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-[#FF8A00]">22/30</p>
                </CardContent>
              </Card>
            </div>

            <Card className="border-none shadow-lg">
              <CardHeader>
                <CardTitle className="text-sm">Evolução Mensal</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gradient-to-t from-[#FF8A00]/10 to-transparent rounded-lg flex items-end justify-around p-4 gap-1">
                  {[50, 60, 55, 70, 65, 75, 80, 70, 85, 90, 75, 80, 85, 70, 75, 80, 85, 90, 85, 80, 75, 70, 65, 60, 70, 75, 80, 85, 90, 85].map((height, i) => (
                    <div key={i} className="flex-1 bg-[#FF8A00] rounded-t-sm" style={{ height: `${height}%` }}></div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Export Button */}
        <Button className="w-full bg-[#FF8A00] hover:bg-[#E67A00] text-white font-semibold">
          <Download className="w-5 h-5 mr-2" />
          Exportar para Contabilista (PDF/XLS)
        </Button>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-around items-center h-16">
          <Link href="/dashboard" className="flex flex-col items-center gap-1 text-gray-400 hover:text-[#FF8A00]">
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
          <Link href="/relatorios" className="flex flex-col items-center gap-1 text-[#FF8A00]">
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
