'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { getCurrentUser } from '@/lib/auth'
import { CITIES, PLATFORMS } from '@/lib/constants'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MapPin, Briefcase, Car } from 'lucide-react'

export default function SetupPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)

  // Step 1: City & Platform
  const [cidade, setCidade] = useState('')
  const [plataforma, setPlataforma] = useState('')

  // Step 2: Vehicle
  const [marca, setMarca] = useState('')
  const [modelo, setModelo] = useState('')
  const [ano, setAno] = useState('')
  const [tipoCombustivel, setTipoCombustivel] = useState('')
  const [consumoMedio, setConsumoMedio] = useState('')

  const handleStep1 = async () => {
    if (!cidade || !plataforma) return

    setLoading(true)
    try {
      const user = await getCurrentUser()
      if (!user) throw new Error('User not found')

      await supabase
        .from('users')
        .update({ cidade, plataforma })
        .eq('id', user.id)

      setStep(2)
    } catch (error) {
      console.error('Error updating profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleStep2 = async () => {
    if (!marca || !modelo || !ano || !tipoCombustivel || !consumoMedio) return

    setLoading(true)
    try {
      const user = await getCurrentUser()
      if (!user) throw new Error('User not found')

      await supabase.from('vehicles').insert({
        user_id: user.id,
        marca,
        modelo,
        ano: parseInt(ano),
        tipo_combustivel: tipoCombustivel,
        consumo_medio: parseFloat(consumoMedio)
      })

      router.push('/dashboard')
    } catch (error) {
      console.error('Error creating vehicle:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#1B2A41] to-[#0F1A2E] p-4">
      <Card className="w-full max-w-md border-white/10 bg-white/5 backdrop-blur-sm">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-[#FF8A00] p-4 rounded-2xl">
              {step === 1 ? (
                <MapPin className="w-8 h-8 text-white" />
              ) : (
                <Car className="w-8 h-8 text-white" />
              )}
            </div>
          </div>
          
          <CardTitle className="text-2xl font-bold text-white">
            {step === 1 ? 'Configuração Inicial' : 'O teu veículo'}
          </CardTitle>
          <CardDescription className="text-white/70">
            {step === 1 
              ? 'Onde trabalhas e qual plataforma usas?' 
              : 'Adiciona informações do teu carro'}
          </CardDescription>
        </CardHeader>

        <CardContent>
          {step === 1 ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="cidade" className="text-white">Cidade</Label>
                <Select value={cidade} onValueChange={setCidade}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Seleciona a tua cidade" />
                  </SelectTrigger>
                  <SelectContent>
                    {CITIES.map((city) => (
                      <SelectItem key={city} value={city}>
                        {city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="plataforma" className="text-white">Plataforma principal</Label>
                <Select value={plataforma} onValueChange={setPlataforma}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Seleciona a plataforma" />
                  </SelectTrigger>
                  <SelectContent>
                    {PLATFORMS.map((platform) => (
                      <SelectItem key={platform} value={platform}>
                        {platform}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button 
                onClick={handleStep1}
                disabled={!cidade || !plataforma || loading}
                className="w-full bg-[#FF8A00] hover:bg-[#E67A00] text-white font-semibold"
              >
                {loading ? 'Guardando...' : 'Continuar'}
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="marca" className="text-white">Marca</Label>
                  <Input
                    id="marca"
                    placeholder="Toyota"
                    value={marca}
                    onChange={(e) => setMarca(e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="modelo" className="text-white">Modelo</Label>
                  <Input
                    id="modelo"
                    placeholder="Prius"
                    value={modelo}
                    onChange={(e) => setModelo(e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="ano" className="text-white">Ano</Label>
                <Input
                  id="ano"
                  type="number"
                  placeholder="2020"
                  value={ano}
                  onChange={(e) => setAno(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="combustivel" className="text-white">Tipo de combustível</Label>
                <Select value={tipoCombustivel} onValueChange={setTipoCombustivel}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Seleciona o combustível" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Gasolina">Gasolina</SelectItem>
                    <SelectItem value="Diesel">Diesel</SelectItem>
                    <SelectItem value="Híbrido">Híbrido</SelectItem>
                    <SelectItem value="Elétrico">Elétrico</SelectItem>
                    <SelectItem value="GPL">GPL</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="consumo" className="text-white">Consumo médio (L/100km)</Label>
                <Input
                  id="consumo"
                  type="number"
                  step="0.1"
                  placeholder="5.5"
                  value={consumoMedio}
                  onChange={(e) => setConsumoMedio(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                />
              </div>

              <Button 
                onClick={handleStep2}
                disabled={!marca || !modelo || !ano || !tipoCombustivel || !consumoMedio || loading}
                className="w-full bg-[#FF8A00] hover:bg-[#E67A00] text-white font-semibold"
              >
                {loading ? 'Finalizando...' : 'Finalizar'}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
