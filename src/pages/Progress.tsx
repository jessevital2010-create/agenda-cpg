import { useApp } from '../context/AppContext'
import { formatDateBr, daysUntil, isOverdue } from '../utils/date'
import type { Activity } from '../types'

export function Progress() {
  const { storage } = useApp()
  const activities = storage.getActivities() as Activity[]
  const subjects = storage.getSubjects()

  const total = activities.length
  const concluida = activities.filter((a) => a.status === 'concluida').length
  const pendente = activities.filter((a) => a.status === 'pendente').length
  const atrasada = activities.filter((a) => a.status === 'atrasada').length
  const overallProgress = total === 0 ? 0 : Math.round((concluida / total) * 100)

  const overdueList = activities
    .filter((a) => isOverdue(a.dueDate) && a.status !== 'concluida')
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())

  const upcoming = activities
    .filter((a) => a.status === 'pendente')
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 5)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-text">Progresso</h1>
        <p className="text-text-muted mt-1">Estatísticas e indicadores de organização acadêmica.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-lg border bg-surface border-border">
          <p className="text-xs text-text-muted">Concluídas</p>
          <p className="text-2xl font-semibold text-success">{concluida}</p>
          <p className="text-xs text-text-muted mt-1">{total === 0 ? '0%' : `${Math.round((concluida / total) * 100)}% do total`}</p>
        </div>
        <div className="p-4 rounded-lg border bg-surface border-border">
          <p className="text-xs text-text-muted">Pendentes</p>
          <p className="text-2xl font-semibold text-warning">{pendente}</p>
          <p className="text-xs text-text-muted mt-1">Para entregar</p>
        </div>
        <div className="p-4 rounded-lg border bg-surface border-border">
          <p className="text-xs text-text-muted">Atrasadas</p>
          <p className="text-2xl font-semibold text-danger">{atrasada}</p>
          <p className="text-xs text-text-muted mt-1">Regularizar</p>
        </div>
        <div className="p-4 rounded-lg border bg-surface border-border">
          <p className="text-xs text-text-muted">Progresso geral</p>
          <p className="text-2xl font-semibold text-primary">{overallProgress}%</p>
          <p className="text-xs text-text-muted mt-1">de conclusão</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="p-4 rounded-lg border bg-surface border-border">
          <h2 className="text-sm font-semibold text-text mb-4">Atividades atrasadas</h2>
          {overdueList.length === 0 ? (
            <p className="text-xs text-text-muted">Nenhuma atividade atrasada. 🎉</p>
          ) : (
            <ul className="space-y-3">
              {overdueList.map((a) => {
                const subject = subjects.find((s) => s.id === a.subjectId)
                return (
                  <li key={a.id} className="flex items-start gap-3 p-3 rounded bg-background border border-transparent">
                    <div className="flex-1">
                      <p className="text-sm text-text">{a.title}</p>
                      <p className="text-[11px] text-text-muted">{subject?.name} · {formatDateBr(a.dueDate)}</p>
                    </div>
                    <span className="text-xs text-danger font-medium">Atrasada</span>
                  </li>
                )
              })}
            </ul>
          )}
        </section>

        <section className="p-4 rounded-lg border bg-surface border-border">
          <h2 className="text-sm font-semibold text-text mb-4">Próximas entregas</h2>
          {upcoming.length === 0 ? (
            <p className="text-xs text-text-muted">Sem entregas próximas.</p>
          ) : (
            <ul className="space-y-3">
              {upcoming.map((a) => {
                const subject = subjects.find((s) => s.id === a.subjectId)
                const days = daysUntil(a.dueDate)
                return (
                  <li key={a.id} className="flex items-start gap-3 p-3 rounded bg-background border border-transparent">
                    <div className="flex-1">
                      <p className="text-sm text-text">{a.title}</p>
                      <p className="text-[11px] text-text-muted">{subject?.name}</p>
                    </div>
                    <span className={`text-xs font-medium ${days <= 2 ? 'text-danger' : 'text-text-muted'}`}>
                      {days === 0 ? 'Hoje' : days === 1 ? 'Amanhã' : `Em ${days} dias`}
                    </span>
                  </li>
                )
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
