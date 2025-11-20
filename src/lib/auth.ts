import { supabase } from './supabase'
import { PlanType } from './constants'

export async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

export async function getUserProfile(userId: string) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single()
  
  if (error) throw error
  return data
}

export async function checkPlanAccess(userId: string, requiredPlan: PlanType | PlanType[]) {
  const profile = await getUserProfile(userId)
  const plans = Array.isArray(requiredPlan) ? requiredPlan : [requiredPlan]
  return plans.includes(profile.plano_atual as PlanType)
}

export async function hasProAccess(userId: string) {
  return checkPlanAccess(userId, ['pro', 'elite'])
}

export async function hasEliteAccess(userId: string) {
  return checkPlanAccess(userId, 'elite')
}

export async function getTodayStats(userId: string) {
  const today = new Date().toISOString().split('T')[0]
  
  const { data: ganhos } = await supabase
    .from('ganhos')
    .select('valor_bruto, gorjetas, bonus')
    .eq('user_id', userId)
    .eq('data', today)
  
  const { data: despesas } = await supabase
    .from('despesas')
    .select('valor')
    .eq('user_id', userId)
    .eq('data', today)
  
  const { data: turno } = await supabase
    .from('turnos')
    .select('km_totais, tempo_online')
    .eq('user_id', userId)
    .gte('data_inicio', today)
    .single()
  
  const totalGanhos = ganhos?.reduce((sum, g) => sum + g.valor_bruto + g.gorjetas + g.bonus, 0) || 0
  const totalDespesas = despesas?.reduce((sum, d) => sum + d.valor, 0) || 0
  const lucro = totalGanhos - totalDespesas
  
  return {
    lucro,
    totalGanhos,
    totalDespesas,
    kmDia: turno?.km_totais || 0,
    horasOnline: turno?.tempo_online || 0
  }
}

export async function getActiveTurno(userId: string) {
  const { data } = await supabase
    .from('turnos')
    .select('*')
    .eq('user_id', userId)
    .is('data_fim', null)
    .single()
  
  return data
}

export async function startTurno(userId: string) {
  const { data, error } = await supabase
    .from('turnos')
    .insert({
      user_id: userId,
      data_inicio: new Date().toISOString(),
      km_totais: 0,
      tempo_online: 0
    })
    .select()
    .single()
  
  if (error) throw error
  return data
}

export async function endTurno(turnoId: string, kmTotais: number) {
  const { data, error } = await supabase
    .from('turnos')
    .update({
      data_fim: new Date().toISOString(),
      km_totais: kmTotais
    })
    .eq('id', turnoId)
    .select()
    .single()
  
  if (error) throw error
  return data
}
