import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import type { Subject } from '../types'

export function Admin() {
  const { storage } = useApp()
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<Subject | null>(null)
  const [newSubject, setNewSubject] = useState({ name: '', code: '', color: '#4f46e5' })

  const subjects = storage.getSubjects()

  const colors = ['#4f46e5', '#059669', '#d97706', '#db2777', '#0891b2', '#7c3aed']

  const handleSaveSubject = () => {
    if (!newSubject.name.trim() || !newSubject.code.trim()) return
    const subject: Subject = {
      id: editing?.id || `sub_${Date.now()}`,
      name: newSubject.name,
      code: newSubject.code,
      color: newSubject.color,
    }
    storage.saveSubject(subject)
    setNewSubject({ name: '', code: '', color: '#4f46e5' })
    setEditing(null)
    setOpen(false)
  }

  const handleDelete = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir esta disciplina?')) {
      storage.deleteSubject(id)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-text">Administração</h1>
          <p className="text-text-muted mt-1">Gerencie disciplinas e recursos do sistema.</p>
        </div>
        <Button onClick={() => setEditing(null) || setOpen(true)}>Nova disciplina</Button>
      </div>

      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Disciplina</th>
              <th className="text-center">Código</th>
              <th className="text-center">Cor</th>
              <th className="text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {subjects.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-8 text-text-muted">
                  Nenhuma disciplina cadastrada.
                </td>
              </tr>
            ) : (
              subjects.map((subject) => (
                <tr key={subject.id}>
                  <td>
                    <div className="font-medium text-text">{subject.name}</div>
                  </td>
                  <td className="text-center text-sm text-text-muted">{subject.code}</td>
                  <td className="text-center">
                    <div className="w-6 h-6 rounded-full border border-border" style={{ backgroundColor: subject.color }} />
                  </td>
                  <td className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => { setEditing(subject); setNewSubject({ ...subject }); setOpen(true) }}
                        className="p-2 text-text-muted hover:text-primary"
                        title="Editar"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => handleDelete(subject.id)}
                        className="p-2 text-text-muted hover:text-danger"
                        title="Excluir"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="p-4 rounded-lg border bg-surface border-border">
        <h2 className="text-sm font-semibold text-text mb-4">Informações do sistema</h2>
        <ul className="space-y-2 text-sm text-text-muted">
          <li>Versão: 1.0.0 (demo)</li>
          <li>Armazenamento: localStorage do navegador</li>
          <li>Próxima fase: integração com Supabase (PostgreSQL + Auth)</li>
          <li>Papéis disponíveis: Owner, Admin, Student</li>
        </ul>
      </div>

      <div className="mt-4">
        <Button variant="danger" size="small" onClick={() => {
          if (window.confirm('Isso apagará todos os dados da demonstração e restaurará os valores iniciais.')) {
            storage.resetDemoData()
            window.location.reload()
          }
        }}>
          Restaurar dados iniciais da demonstração
        </Button>
      </div>

      <div className="fixed inset-0 z-50" style={{ display: open ? 'block' : 'none' }}>
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-full items-end justify-center p-4 sm:p-6">
            <div className="relative w-full max-w-md bg-background border border-border rounded-lg shadow-sm">
              <div className="px-6 py-4 border-b border-border">
                <h2 className="text-lg font-semibold text-text">{editing ? 'Editar disciplina' : 'Nova disciplina'}</h2>
                <button onClick={() => setOpen(false)} className="absolute right-3 top-3 text-text-muted hover:text-text">
                  ✕
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-text-muted mb-1">Nome</label>
                  <input
                    value={newSubject.name}
                    onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-background border border-border border rounded-sm focus:outline-none focus:border-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-text-muted mb-1">Código</label>
                  <input
                    value={newSubject.code}
                    onChange={(e) => setNewSubject({ ...newSubject, code: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-background border border-border border rounded-sm focus:outline-none focus:border-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-text-muted mb-1">Cor</label>
                  <div className="flex gap-2">
                    {colors.map((c) => (
                      <button
                        key={c}
                        onClick={() => setNewSubject({ ...newSubject, color: c })}
                        className={`w-8 h-8 rounded-full border border-border transition-transform hover:scale-110 ${newSubject.color === c ? 'ring-2 ring-primary ring-offset-1' : ''}`}
                        style={{ backgroundColor: c }}
                        title={c}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="px-6 py-3 border-t border-border bg-bg-muted flex justify-end gap-2">
                <button onClick={() => setOpen(false)} className="px-4 py-2 text-sm text-text-muted hover:bg-bg-muted rounded">
                  Cancelar
                </button>
                <button onClick={handleSaveSubject} className="px-4 py-2 text-sm text-white bg-primary rounded hover:bg-primary-hover">
                  Salvar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
