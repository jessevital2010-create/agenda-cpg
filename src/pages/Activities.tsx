import { Plus, Search, Filter, MoreHorizontal } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { Input } from '../components/ui/Input'
import { Modal } from '../components/ui/Modal'
import { useApp } from '../context/AppContext'
import { formatDateBr, daysUntil, isOverdue, getSubjectColor } from '../utils/date'
import type { Activity, Priority } from '../types'

export function Activities() {
  const { storage } = useApp()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<Activity | null>(null)
  const [filterSubject, setFilterSubject] = useState<string>('')
  const [filterStatus, setFilterStatus] = useState<string>('')
  const [filterPriority, setFilterPriority] = useState<string>('')
  const [search, setSearch] = useState('')

  const activities = storage.getActivities()
  const subjects = storage.getSubjects()

  const filtered = activities.filter((a) => {
    if (filterSubject && a.subjectId !== filterSubject) return false
    if (filterStatus && a.status !== filterStatus) return false
    if (filterPriority && a.priority !== filterPriority) return false
    if (search && !a.title.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const handleSave = (activity: Activity) => {
    storage.saveActivity(activity)
    setOpen(false)
    setEditing(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-text">Atividades</h1>
          <p className="text-text-muted mt-1">Organize seus trabalhos, provas e prazos.</p>
        </div>
        <Button onClick={() => setEditing(null) || setOpen(true)}>Nova atividade</Button>
      </div>

      <div className="flex flex-wrap gap-2">
        <Input
          placeholder="Buscar atividade…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-auto sm:w-64"
        />
        <select
          value={filterSubject}
          onChange={(e) => setFilterSubject(e.target.value)}
          className="px-3 py-2 text-sm bg-background border border-border border rounded-sm text-text focus:outline-none focus:border-primary"
        >
          <option value="">Todas as disciplinas</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-3 py-2 text-sm bg-background border border-border border rounded-sm text-text focus:outline-none focus:border-primary"
        >
          <option value="">Todos os status</option>
          <option value="pendente">Pendentes</option>
          <option value="concluida">Concluídas</option>
          <option value="atrasada">Atrasadas</option>
        </select>
        <select
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
          className="px-3 py-2 text-sm bg-background border border-border border rounded-sm text-text focus:outline-none focus:border-primary"
        >
          <option value="">Todas as prioridades</option>
          <option value="baixa">Baixa</option>
          <option value="media">Média</option>
          <option value="alta">Alta</option>
        </select>
        <Button variant="ghost" size="small" onClick={() => {
          setFilterSubject('')
          setFilterStatus('')
          setFilterPriority('')
          setSearch('')
        }}>
          <Filter size={14} /> Limpar
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Título</th>
              <th>Disciplina</th>
              <th>Prazo</th>
              <th>Prioridade</th>
              <th>Status</th>
              <th className="text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-8 text-text-muted">
                  Nenhuma atividade encontrada.
                </td>
              </tr>
            ) : (
              filtered.map((activity) => {
                const subject = subjects.find((s) => s.id === activity.subjectId)
                const overdue = isOverdue(activity.dueDate) && activity.status !== 'concluida'
                return (
                  <tr key={activity.id} className="group">
                    <td>
                      <div className="font-medium text-text">{activity.title}</div>
                      {activity.description && (
                        <p className="text-xs text-text-muted truncate max-w-[300px]">
                          {activity.description}
                        </p>
                      )}
                    </td>
                    <td>
                      <span className="text-sm text-text" style={{ color: subject?.color }}>
                        {subject?.name || '—'}
                      </span>
                    </td>
                    <td>
                      <span className={`text-sm font-medium ${overdue ? 'text-danger' : 'text-text'}`}>
                        {formatDateBr(activity.dueDate)}
                        {overdue && ' · atrasada'}
                      </span>
                    </td>
                    <td>
                      <Badge priority={activity.priority as Priority} />
                    </td>
                    <td>
                      <Badge status={activity.status} />
                    </td>
                    <td className="text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100">
                        <button
                          onClick={() => { setEditing(activity); setOpen(true) }}
                          className="p-2 text-text-muted hover:text-primary"
                          title="Editar"
                        >
                          <MoreHorizontal size={16} />
                        </button>
                        <button
                          onClick={() => {
                            storage.saveActivity({ ...activity, status: activity.status === 'concluida' ? 'pendente' : 'concluida' })
                          }}
                          className="p-2 rounded text-text-muted hover:text-success hover:bg-success/10"
                          title={activity.status === 'concluida' ? 'Reabrir' : 'Concluir'}
                        >
                          <span className="text-[12px]">
                            {activity.status === 'concluida' ? '↩' : '✓'}
                          </span>
                        </button>
                        <button
                          onClick={() => navigate(`/atividades/${activity.id}`)}
                          className="p-2 text-text-muted hover:text-text"
                          title="Ver detalhes"
                        >
                          <span className="text-[12px]">𑁍</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      <Modal isOpen={open} onClose={() => setOpen(false)} title={editing ? 'Editar atividade' : 'Nova atividade'}>
        <ActivityForm activity={editing} subjects={subjects} onSave={handleSave} />
      </Modal>
    </div>
  )
}

function ActivityForm({ activity, subjects, onSave }: { activity: Activity | null; subjects: any[]; onSave: (a: Activity) => void }) {
  const [form, setForm] = useState({
    title: activity?.title || '',
    description: activity?.description || '',
    subjectId: activity?.subjectId || '',
    dueDate: activity?.dueDate || '',
    priority: (activity?.priority || 'media') as Priority,
    status: (activity?.status || 'pendente') as 'pendente' | 'concluida' | 'atrasada',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const next: Activity = {
      id: activity?.id || `act_${Date.now()}`,
      title: form.title,
      description: form.description,
      subjectId: form.subjectId,
      dueDate: form.dueDate,
      priority: form.priority,
      status: form.status,
      createdAt: activity?.createdAt || new Date().toISOString(),
    }
    onSave(next)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="col-span-full sm:col-span-2">
          <label className="block text-xs font-medium text-text-muted mb-1">Título</label>
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-3 py-2 text-sm bg-background border border-border border rounded-sm focus:outline-none focus:border-primary"
            required
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-text-muted mb-1">Descrição</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full px-3 py-2 text-sm bg-background border border-border border rounded-sm focus:outline-none focus:border-primary"
            rows={3}
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-text-muted mb-1">Disciplina</label>
          <select
            value={form.subjectId}
            onChange={(e) => setForm({ ...form, subjectId: e.target.value })}
            className="w-full px-3 py-2 text-sm bg-background border border-border border rounded-sm focus:outline-none focus:border-primary"
          >
            <option value="">Selecione uma disciplina</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-text-muted mb-1">Prazo</label>
          <input
            type="date"
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
            className="w-full px-3 py-2 text-sm bg-background border border-border border rounded-sm focus:outline-none focus:border-primary"
            required
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-text-muted mb-1">Prioridade</label>
          <select
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value as Priority })}
            className="w-full px-3 py-2 text-sm bg-background border border-border border rounded-sm focus:outline-none focus:border-primary"
          >
            <option value="baixa">Baixa</option>
            <option value="media">Média</option>
            <option value="alta">Alta</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-text-muted mb-1">Status</label>
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value as any })}
            className="w-full px-3 py-2 text-sm bg-background border border-border border rounded-sm focus:outline-none focus:border-primary"
          >
            <option value="pendente">Pendente</option>
            <option value="concluida">Concluída</option>
            <option value="atrasada">Atrasada</option>
          </select>
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="ghost" onClick={() => { /* fechar */ }}>
          Cancelar
        </Button>
        <Button type="submit">Salvar</Button>
      </div>
    </form>
  )
}
