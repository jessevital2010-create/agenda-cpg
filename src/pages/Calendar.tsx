import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { formatDateBr, daysUntil, isOverdue, getSubjectColor } from '../utils/date'
import type { Activity } from '../types'

export function Calendar() {
  const { storage } = useApp()
  const activities = storage.getActivities() as Activity[]
  const subjects = storage.getSubjects()

  const [month, setMonth] = useState(new Date().getMonth())
  const [year, setYear] = useState(new Date().getFullYear())

  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
  ]

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const activitiesByDate: Record<string, Activity[]> = {}
  activities.forEach((a) => {
    const key = a.dueDate
    if (!activitiesByDate[key]) activitiesByDate[key] = []
    activitiesByDate[key].push(a)
  })

  const prevMonth = month === 0 ? 11 : month - 1
  const prevYear = month === 0 ? year - 1 : year
  const nextMonth = month === 11 ? 0 : month + 1
  const nextYear = month === 11 ? year + 1 : year

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-text">Calendário</h1>
          <p className="text-text-muted mt-1">Acompanhe compromissos e prazos por mês.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => { setYear(prevYear); setMonth(prevMonth) }}
            className="p-2 rounded text-text-muted hover:text-text hover:bg-bg-muted"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="text-sm font-semibold text-text">
            {monthNames[month]} {year}
          </span>
          <button
            onClick={() => { setYear(nextYear); setMonth(nextMonth) }}
            className="p-2 rounded text-text-muted hover:text-text hover:bg-bg-muted"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((day) => (
          <div key={day} className="text-center text-xs font-semibold text-text-muted py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {/* Dias do mês anterior */}
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`prev-${i}`} className="h-12 text-text-light" />
        ))}
        {/* Dias do mês atual */}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1
          const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
          const date = new Date(year, month, day)
          date.setHours(0, 0, 0, 0)
          const isToday = date.getTime() === today.getTime()
          const dayActivities = activitiesByDate[dateStr] || []
          const hasOverdue = dayActivities.some((a) => isOverdue(a.dueDate) && a.status !== 'concluida')

          return (
            <div
              key={dateStr}
              className={`h-12 flex flex-col items-center justify-center rounded-sm text-sm cursor-pointer transition-colors ${
                isToday ? 'bg-primary text-white' : 'hover:bg-bg-muted'
              }`}
            >
              <span className={`font-medium ${isToday ? 'text-white' : 'text-text'}`}>{day}</span>
              {dayActivities.length > 0 && (
                <div className="flex gap-1 mt-0.5">
                  {dayActivities.slice(0, 3).map((a) => (
                    <span
                      key={a.id}
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: getSubjectColor(subjects, a.subjectId) }}
                    />
                  ))}
                  {dayActivities.length > 3 && <span className="text-[10px] text-text-muted">+</span>}
                </div>
              )}
              {hasOverdue && !isToday && (
                <span className="w-1.5 h-1.5 rounded-full bg-danger mt-0.5" />
              )}
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {[
          { label: 'Total este mês', count: activities.filter((a) => a.dueDate.startsWith(`${year}-${String(month + 1).padStart(2, '0')}`)).length },
          { label: 'Concluídas', count: activities.filter((a) => a.status === 'concluida').length },
          { label: 'Pendentes', count: activities.filter((a) => a.status === 'pendente').length },
        ].map((item) => (
          <div key={item.label} className="p-3 rounded-lg bg-surface border border-border">
            <p className="text-xs text-text-muted">{item.label}</p>
            <p className="text-lg font-semibold text-text">{item.count}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

import { useState } from 'react'
