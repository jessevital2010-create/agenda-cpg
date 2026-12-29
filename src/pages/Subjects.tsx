import { useApp } from '../context/AppContext'
import { formatDateBr, daysUntil, getSubjectColor } from '../utils/date'
import type { Activity } from '../types'

export function Subjects() {
  const { storage } = useApp()
  const subjects = storage.getSubjects()
  const activities = storage.getActivities() as Activity[]

  const subjectsWithProgress = subjects.map((subject) => {
    const subjectActivities = activities.filter((a) => a.subjectId === subject.id)
    const total = subjectActivities.length
    const concluida = subjectActivities.filter((a) => a.status === 'concluida').length
    const progress = total === 0 ? 0 : Math.round((concluida / total) * 100)
    const pendente = subjectActivities.filter((a) => a.status === 'pendente').length
    const atrasada = subjectActivities.filter((a) => a.status === 'atrasada').length

    return { ...subject, total, concluida, pendente, atrasada, progress }
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-text">Disciplinas</h1>
          <p className="text-text-muted mt-1">Suas disciplinas e o progresso das atividades.</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Disciplina</th>
              <th className="text-center">Código</th>
              <th className="text-center">Atividades</th>
              <th className="text-center">Progresso</th>
              <th className="text-right">Pendentes</th>
            </tr>
          </thead>
          <tbody>
            {subjectsWithProgress.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-8 text-text-muted">
                  Nenhuma disciplina cadastrada.
                </td>
              </tr>
            ) : (
              subjectsWithProgress.map((subject) => {
                const progressColor =
                  subject.progress === 100 ? 'text-success' :
                  subject.progress >= 50 ? 'text-warning' : 'text-text-muted'

                return (
                  <tr key={subject.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: subject.color }} />
                        <div>
                          <div className="font-medium text-text">{subject.name}</div>
                          <div className="text-xs text-text-muted">{subject.code}</div>
                        </div>
                      </div>
                    </td>
                    <td className="text-center text-sm text-text-muted">{subject.code}</td>
                    <td className="text-center text-sm">{subject.total}</td>
                    <td className="text-center">
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-1.5 bg-bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full"
                            style={{
                              width: `${subject.progress}%`,
                              backgroundColor: subject.progress === 100 ? 'var(--color-success)' :
                                subject.progress >= 50 ? 'var(--color-warning)' : 'var(--color-primary)',
                            }}
                          />
                        </div>
                        <span className="text-xs font-medium {progressColor}">{subject.progress}%</span>
                      </div>
                    </td>
                    <td className="text-right text-sm">
                      <span className={`font-medium ${subject.atrasada > 0 ? 'text-danger' : 'text-text-muted'}`}>
                        {subject.pendente} pendente{subject.pendente !== 1 ? 's' : ''}
                        {subject.atrasada > 0 && ` · ${subject.atrasada} atrasada${subject.atrasada !== 1 ? 's' : ''}`}
                      </span>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjectsWithProgress.slice(0, 6).map((subject) => {
          const subjectActivities = activities.filter((a) => a.subjectId === subject.id)
          const upcoming = subjectActivities
            .filter((a) => a.status !== 'concluida')
            .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
            .slice(0, 3)

          return (
            <div key={subject.id} className="p-4 rounded-lg border bg-surface border-border">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="font-semibold text-text">{subject.name}</div>
                  <div className="text-xs text-text-muted">{subject.code}</div>
                </div>
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: subject.color }} />
              </div>
              <div className="mb-3">
                <p className="text-xs text-text-muted">Atividades próximas</p>
                <ul className="space-y-1 mt-1">
                  {upcoming.length === 0 ? (
                    <p className="text-xs text-text-muted">Sem atividades pendentes.</p>
                  ) : (
                    upcoming.map((a) => (
                      <li key={a.id} className="flex justify-between items-center">
                        <span className="text-xs text-text">{a.title}</span>
                        <span className="text-[10px] text-text-muted">{formatDateBr(a.dueDate)}</span>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
