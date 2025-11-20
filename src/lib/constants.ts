export const PLANS = {
  starter: {
    id: 'starter',
    name: 'Starter',
    price: 0,
    currency: '€',
    interval: 'Grátis',
    trial_days: 7,
    features: [
      'Dashboard básico',
      'Registar 1 ganho por dia',
      'Registar 1 despesa por dia',
      'Acesso a 1 zona quente fixa',
      'Relatório semanal simples'
    ],
    limitations: [
      'Sem heatmap',
      'Sem previsões',
      'Sem relatórios avançados',
      'Sem notificações',
      'Sem exportação contabilista'
    ]
  },
  pro: {
    id: 'pro',
    name: 'Pro Driver',
    price: 14.99,
    currency: '€',
    interval: 'mês',
    recommended: true,
    features: [
      'Tudo do Starter +',
      'Heatmap completo de Zonas Quentes',
      'Atualização automática',
      'Previsões de procura',
      'Eventos, discotecas, aeroportos',
      'Ganhos ilimitados',
      'Despesas ilimitadas',
      'Relatórios completos (dia, semana, mês)',
      'Gráficos detalhados',
      'Cálculo de lucro real',
      'Notificações Inteligentes',
      'Alertas de manutenção',
      'Exportação contabilista (PDF/XLS)'
    ]
  },
  elite: {
    id: 'elite',
    name: 'Elite Driver',
    price: 99,
    currency: '€',
    interval: 'ano',
    savings: '~35%',
    features: [
      'Tudo do Pro +',
      'Rotas inteligentes para poupar combustível',
      'Planeador automático de turnos',
      'Hotspots VIP (previsão +5 min)',
      'Suporte prioritário'
    ]
  }
} as const

export type PlanType = keyof typeof PLANS

export const BRAND_COLORS = {
  primary: '#1B2A41',
  secondary: '#FF8A00',
  background: '#FFFFFF',
  backgroundAlt: '#F5F5F5'
} as const

export const CITIES = [
  'Lisboa',
  'Porto',
  'Braga',
  'Coimbra',
  'Faro',
  'Funchal',
  'Aveiro',
  'Setúbal'
] as const

export const PLATFORMS = [
  'Uber',
  'Bolt',
  'TVDE',
  'Uber Eats',
  'Glovo'
] as const

export const EXPENSE_CATEGORIES = [
  'Combustível',
  'Manutenção',
  'Seguro',
  'Portagens',
  'Lavagem',
  'Estacionamento',
  'Multas',
  'Outros'
] as const
