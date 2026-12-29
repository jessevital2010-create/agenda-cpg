import { useCallback, useMemo } from 'react'
import type { Activity, Subject } from '../types'
import { isOverdue, formatDateBr, daysUntil, getSubjectColor } from '../utils/date'

export function useActivities() {
  const { storage } = (globalThis as any).__AGENDA_STORAGE__

  const activities = useCallback((): Activity[] => storage.getActivities(), [storage])
  const subjects = useCallback((): Subject[] => storage.getSubjects(), [storage])

  const getActivityById = useCallback((id: string): Activity | undefined => {
    return activities().find((a) => a.id === id)
  }, [activities])

  const addOrUpdateActivity = useCallback((activity: Activity): void => {
    storage.saveActivity(activity)
  }, [storage])

  const removeActivity = useCallback((id: string): void => {
    storage.deleteActivity(id)
  }, [storage])

  const getFiltered = useCallback(
    (filter: {
      subjectId?: string
      status?: Activity['status']
      priority?: Activity['priority']
      overdueOnly?: boolean
    }): Activity[] => {
      let list = activities()
      if (filter.subjectId) list = list.filter((a) => a.subjectId === filter.subjectId)
      if (filter.status) list = list.filter((a) => a.status === filter.status)
      if (filter.priority) list = list.filter((a) => a.priority === filter.priority)
      if (filter.overdueOnly) list = list.filter((a) => isOverdue(a.dueDate) && a.status !== 'concluida')
      return list.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    },
    [activities]
  )

  const getStats = useMemo(() => {
    return {
      total: activities().length,
      concluida: activities().filter((a) => a.status === 'concluida').length,
      pendente: activities().filter((a) => a.status === 'pendente').length,
      atrasada: activities().filter((a) => a.status === 'atrasada').length,
    }
  }, [activities])

  return {
    activities: activities(),
    subjects: subjects(),
    getActivityById,
    addOrUpdateActivity,
    removeActivity,
    getFiltered,
    getStats,
    formatDateBr,
    daysUntil,
    isOverdue,
    getSubjectColor,
  }
}

export type ActivityReturn = ReturnType<typeof useActivities>
