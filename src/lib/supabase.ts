import { createClient } from '@supabase/supabase-js'

// Valores padrão seguros para evitar erro quando env vars não estão configuradas
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBsYWNlaG9sZGVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE2NDUxOTI4MDAsImV4cCI6MTk2MDc2ODgwMH0.placeholder'

// Criar cliente Supabase (sempre cria, mas com valores placeholder se não configurado)
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  users: {
    id: string
    nome: string
    email: string
    cidade: string
    plataforma: 'Uber' | 'Bolt' | 'TVDE'
    plano_atual: 'starter' | 'pro' | 'elite'
    data_subscricao: string
    data_fim_subscricao: string | null
    created_at: string
  }
  vehicles: {
    id: string
    user_id: string
    marca: string
    modelo: string
    ano: number
    tipo_combustivel: string
    consumo_medio: number
    created_at: string
  }
  ganhos: {
    id: string
    user_id: string
    data: string
    plataforma: string
    valor_bruto: number
    gorjetas: number
    bonus: number
    notas: string | null
    created_at: string
  }
  despesas: {
    id: string
    user_id: string
    data: string
    categoria: string
    valor: number
    foto_recibo: string | null
    notas: string | null
    created_at: string
  }
  turnos: {
    id: string
    user_id: string
    data_inicio: string
    data_fim: string | null
    km_totais: number
    tempo_online: number
    created_at: string
  }
  zonas_quentes: {
    id: string
    cidade: string
    nome_zona: string
    coordenadas: { lat: number; lng: number }
    nivel_procura: number
    horario_inicio: string
    horario_fim: string
    tipo_evento: string | null
    created_at: string
  }
}
