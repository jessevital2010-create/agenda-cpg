import { CheckCircle2, Clock, AlertCircle, GraduationCap } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface StatCardProps {
  title: string
  value: number
  subtitle?: string
  icon: React.ReactNode
  color: 'primary' | 'success' | 'warning' | 'danger'
}

function StatCard({ title, value, subtitle, icon, color }: StatCardProps) {
  const colors: Record<string, string> = {
    primary: 'text-primary bg-bg-primary border border-primary/20',
    success: 'text-success bg-bg-success border border-success/20',
    warning: 'text-warning bg-bg-warning border border-warning/20',
    danger: 'text-danger bg-bg-danger border border-danger/20',
  }

  return (
    <div className={`p-4 rounded-lg border ${colors[color]}`}>
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs text-text-muted">{title}</p>
        <div className="w-8 h-8 rounded bg-white/50 flex items-center justify-center text-current">{icon}</div>
      </div>
      <p className="text-2xl font-semibold text-text">{value}</p>
      {subtitle && <p className="text-xs text-text-muted">{subtitle}</p>}
    </div>
  )
}

export function Dashboard() {
  const navigate = useNavigate()

  const stats = [
    { title: 'Total de atividades', value: 12, subtitle: 'neste mês', icon: <Clock size={18} />, color: 'primary' },
    { title: 'Concluídas', value: 5, subtitle: 'em dia', icon: <CheckCircle2 size={18} />, color: 'success' },
    { title: 'Pendentes', value: 4, subtitle: 'até sexta', icon: <Clock size={18} />, color: 'warning' },
    { title: 'Atrasadas', value: 3, subtitle: 'regularizar', icon: <AlertCircle size={18} />, color: 'danger' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-text">Dashboard</h1>
        <p className="text-text-muted mt-1">Bem-vindo de volta. Acompanhe suas atividades acadêmicas.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <StatCard key={s.title} {...s} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="p-4 rounded-lg border bg-surface border-border">
          <h2 className="text-sm font-semibold text-text mb-4 flex items-center gap-2">
            <GraduationCap size={16} /> Próximos compromissos
          </h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 p-3 rounded bg-background border border-transparent hover:border-border transition-colors">
              <span className="mt-1 text-xs text-text-muted">hoje</span>
              <div className="flex-1">
                <p className="text-sm text-text">Entrega de Trabalho de Ray Tracing</p>
                <p className="text-[11px] text-text-muted">Computação Gráfica · 15 jan</p>
              </div>
            </li>
            <li className="flex items-start gap-3 p-3 rounded bg-background border border-transparent hover:border-border transition-colors">
              <span className="mt-1 text-xs text-text-muted">amanhã</span>
              <div className="flex-1">
                <p className="text-sm text-text">Lista de exercícios de matrizes</p>
                <p className="text-[11px] text-text-muted">Álgebra Linear · 10 jan</p>
              </div>
            </li>
          </ul>
        </section>

        <section className="p-4 rounded-lg border bg-surface border-border">
          <h2 className="text-sm font-semibold text-text mb-4 flex items-center gap-2">
            <AlertCircle size={16} className="text-danger" /> Atividades atrasadas
          </h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 p-3 rounded bg-background border border-transparent hover:border-border transition-colors">
              <div className="flex-1">
                <p className="text-sm text-text">Revisão de vetores</p>
                <p className="text-[11px] text-text-muted">Álgebra Linear · atrasada</p>
              </div>
              <button className="text-xs text-primary hover:underline">Regularizar</button>
            </li>
          </ul>
          <p className="text-[11px] text-text-muted mt-3">Nenhuma atividade crítica no momento.</p>
        </section>
      </div>

      <section className="p-4 rounded-lg border bg-surface border-border">
        <h2 className="text-sm font-semibold text-text mb-4">Acesso rápido</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <button
            onClick={() => navigate('/atividades')}
            className="flex flex-col items-center gap-2 p-3 rounded bg-background border border-border hover:border-primary transition-colors"
          >
            <span className="text-xl">✏️</span>
            <span className="text-xs text-text">Atividades</span>
          </button>
          <button
            onClick={() => navigate('/calendario')}
            className="flex flex-col items-center gap-2 p-3 rounded bg-background border border-border hover:border-primary transition-colors"
          >
            <span className="text-xl">📅</span>
            <span className="text-xs text-text">Calendário</span>
          </button>
          <button
            onClick={() => navigate('/disciplinas')}
            className="flex flex-col items-center gap-2 p-3 rounded bg-background border border-border hover:border-primary transition-colors"
          >
            <span className="text-xl">📚</span>
            <span className="text-xs text-text">Disciplinas</span>
          </button>
        </div>
      </section>
    </div>
  )
}
