'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Mail, Lock, User, AlertCircle } from 'lucide-react'

export default function SignupPage() {
  const router = useRouter()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            nome
          }
        }
      })

      if (error) throw error

      // Create user profile with trial
      const trialEnd = new Date()
      trialEnd.setDate(trialEnd.getDate() + 7)

      await supabase.from('users').insert({
        id: data.user!.id,
        nome,
        email,
        plano_atual: 'starter',
        data_subscricao: new Date().toISOString(),
        data_fim_subscricao: trialEnd.toISOString(),
        cidade: '',
        plataforma: 'Uber'
      })

      router.push('/onboarding')
    } catch (err: any) {
      setError(err.message || 'Erro ao criar conta')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#1B2A41] to-[#0F1A2E] p-4">
      <Card className="w-full max-w-md border-white/10 bg-white/5 backdrop-blur-sm">
        <CardHeader className="space-y-3 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-[#FF8A00] p-4 rounded-2xl">
              <svg width="40" height="40" viewBox="0 0 80 80" fill="none">
                <path d="M40 10L60 25V55L40 70L20 55V25L40 10Z" fill="white"/>
              </svg>
            </div>
          </div>
          
          <CardTitle className="text-3xl font-bold text-white">
            Criar conta
          </CardTitle>
          <CardDescription className="text-white/70">
            Comece a ganhar mais hoje
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSignup} className="space-y-4">
            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
                <AlertCircle className="w-4 h-4" />
                <span>{error}</span>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="nome" className="text-white">Nome completo</Label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-5 h-5 text-white/40" />
                <Input
                  id="nome"
                  type="text"
                  placeholder="João Silva"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/40"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-white">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-white/40" />
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/40"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-white">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-white/40" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/40"
                  required
                  minLength={6}
                />
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-[#FF8A00] hover:bg-[#E67A00] text-white font-semibold"
              disabled={loading}
            >
              {loading ? 'Criando conta...' : 'Criar conta'}
            </Button>

            <div className="text-center pt-4">
              <p className="text-white/60 text-sm">
                Já tem conta?{' '}
                <Link href="/login" className="text-[#FF8A00] hover:underline font-semibold">
                  Entrar
                </Link>
              </p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
