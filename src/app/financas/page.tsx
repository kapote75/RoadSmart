'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getCurrentUser } from '@/lib/auth'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Home, Map, DollarSign, BarChart3, Route, Plus, TrendingUp, TrendingDown, Calendar } from 'lucide-react'
import { PLATFORMS, EXPENSE_CATEGORIES } from '@/lib/constants'

export default function FinancasPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [ganhos, setGanhos] = useState<any[]>([])
  const [despesas, setDespesas] = useState<any[]>([])
  const [userId, setUserId] = useState<string>('')

  // Ganhos form
  const [ganhoDialog, setGanhoDialog] = useState(false)
  const [ganhoData, setGanhoData] = useState({
    data: new Date().toISOString().split('T')[0],
    plataforma: 'Uber',
    valor_bruto: '',
    gorjetas: '',
    bonus: '',
    notas: ''
  })

  // Despesas form
  const [despesaDialog, setDespesaDialog] = useState(false)
  const [despesaData, setDespesaData] = useState({
    data: new Date().toISOString().split('T')[0],
    categoria: 'Combustível',
    valor: '',
    notas: ''
  })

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

      setUserId(user.id)

      const [ganhosData, despesasData] = await Promise.all([
        supabase.from('ganhos').select('*').eq('user_id', user.id).order('data', { ascending: false }),
        supabase.from('despesas').select('*').eq('user_id', user.id).order('data', { ascending: false })
      ])

      setGanhos(ganhosData.data || [])
      setDespesas(despesasData.data || [])
    } catch (error) {
      console.error('Error loading finances:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddGanho = async () => {
    try {
      await supabase.from('ganhos').insert({
        user_id: userId,
        ...ganhoData,
        valor_bruto: parseFloat(ganhoData.valor_bruto),
        gorjetas: parseFloat(ganhoData.gorjetas || '0'),
        bonus: parseFloat(ganhoData.bonus || '0')
      })

      setGanhoDialog(false)
      setGanhoData({
        data: new Date().toISOString().split('T')[0],
        plataforma: 'Uber',
        valor_bruto: '',
        gorjetas: '',
        bonus: '',
        notas: ''
      })
      loadData()
    } catch (error) {
      console.error('Error adding ganho:', error)
    }
  }

  const handleAddDespesa = async () => {
    try {
      await supabase.from('despesas').insert({
        user_id: userId,
        ...despesaData,
        valor: parseFloat(despesaData.valor)
      })

      setDespesaDialog(false)
      setDespesaData({
        data: new Date().toISOString().split('T')[0],
        categoria: 'Combustível',
        valor: '',
        notas: ''
      })
      loadData()
    } catch (error) {
      console.error('Error adding despesa:', error)
    }
  }

  const totalGanhos = ganhos.reduce((sum, g) => sum + g.valor_bruto + g.gorjetas + g.bonus, 0)
  const totalDespesas = despesas.reduce((sum, d) => sum + d.valor, 0)
  const saldo = totalGanhos - totalDespesas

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
        <div className="max-w-6xl mx-auto">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <DollarSign className="w-6 h-6" />
            Finanças
          </h1>
          <p className="text-sm text-white/70 mt-1">Gestão completa de ganhos e despesas</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-4 pb-24 space-y-4">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-none shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Total Ganhos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                €{totalGanhos.toFixed(2)}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Total Despesas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                €{totalDespesas.toFixed(2)}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Saldo</CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${saldo >= 0 ? 'text-[#1B2A41]' : 'text-red-600'}`}>
                €{saldo.toFixed(2)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="ganhos" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="ganhos">Ganhos</TabsTrigger>
            <TabsTrigger value="despesas">Despesas</TabsTrigger>
          </TabsList>

          <TabsContent value="ganhos" className="space-y-4 mt-4">
            <Dialog open={ganhoDialog} onOpenChange={setGanhoDialog}>
              <DialogTrigger asChild>
                <Button className="w-full bg-[#FF8A00] hover:bg-[#E67A00] text-white">
                  <Plus className="w-5 h-5 mr-2" />
                  Adicionar Ganho
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Registar Ganho</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Data</Label>
                    <Input
                      type="date"
                      value={ganhoData.data}
                      onChange={(e) => setGanhoData({ ...ganhoData, data: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Plataforma</Label>
                    <Select value={ganhoData.plataforma} onValueChange={(v) => setGanhoData({ ...ganhoData, plataforma: v })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {PLATFORMS.map((p) => (
                          <SelectItem key={p} value={p}>{p}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Valor Bruto</Label>
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        value={ganhoData.valor_bruto}
                        onChange={(e) => setGanhoData({ ...ganhoData, valor_bruto: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Gorjetas</Label>
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        value={ganhoData.gorjetas}
                        onChange={(e) => setGanhoData({ ...ganhoData, gorjetas: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Bónus</Label>
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        value={ganhoData.bonus}
                        onChange={(e) => setGanhoData({ ...ganhoData, bonus: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Notas</Label>
                    <Textarea
                      placeholder="Observações..."
                      value={ganhoData.notas}
                      onChange={(e) => setGanhoData({ ...ganhoData, notas: e.target.value })}
                    />
                  </div>
                  <Button onClick={handleAddGanho} className="w-full bg-[#FF8A00] hover:bg-[#E67A00]">
                    Guardar
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <div className="space-y-3">
              {ganhos.map((ganho) => (
                <Card key={ganho.id} className="border-none shadow-lg">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-100 rounded-lg">
                          <TrendingUp className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-[#1B2A41]">{ganho.plataforma}</p>
                          <p className="text-sm text-gray-600 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(ganho.data).toLocaleDateString('pt-PT')}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-green-600">
                          +€{(ganho.valor_bruto + ganho.gorjetas + ganho.bonus).toFixed(2)}
                        </p>
                        <p className="text-xs text-gray-500">
                          Bruto: €{ganho.valor_bruto.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="despesas" className="space-y-4 mt-4">
            <Dialog open={despesaDialog} onOpenChange={setDespesaDialog}>
              <DialogTrigger asChild>
                <Button className="w-full bg-[#FF8A00] hover:bg-[#E67A00] text-white">
                  <Plus className="w-5 h-5 mr-2" />
                  Adicionar Despesa
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Registar Despesa</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Data</Label>
                    <Input
                      type="date"
                      value={despesaData.data}
                      onChange={(e) => setDespesaData({ ...despesaData, data: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Categoria</Label>
                    <Select value={despesaData.categoria} onValueChange={(v) => setDespesaData({ ...despesaData, categoria: v })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {EXPENSE_CATEGORIES.map((c) => (
                          <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Valor</Label>
                    <Input
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={despesaData.valor}
                      onChange={(e) => setDespesaData({ ...despesaData, valor: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Notas</Label>
                    <Textarea
                      placeholder="Observações..."
                      value={despesaData.notas}
                      onChange={(e) => setDespesaData({ ...despesaData, notas: e.target.value })}
                    />
                  </div>
                  <Button onClick={handleAddDespesa} className="w-full bg-[#FF8A00] hover:bg-[#E67A00]">
                    Guardar
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <div className="space-y-3">
              {despesas.map((despesa) => (
                <Card key={despesa.id} className="border-none shadow-lg">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-red-100 rounded-lg">
                          <TrendingDown className="w-5 h-5 text-red-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-[#1B2A41]">{despesa.categoria}</p>
                          <p className="text-sm text-gray-600 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(despesa.data).toLocaleDateString('pt-PT')}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-red-600">
                          -€{despesa.valor.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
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
          <Link href="/financas" className="flex flex-col items-center gap-1 text-[#FF8A00]">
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
