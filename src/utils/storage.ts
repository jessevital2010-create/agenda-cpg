import type { StorageAdapter } from '../types'
import { STORAGE_KEYS, seedDemoData, isDemoDataEmpty } from '../data/mock'

function getItem<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function setItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignora erro de quota ou modo privado
  }
}

export function localStorageAdapter(): StorageAdapter {
  return {
    getActivities: () => getItem<Activity[]>(STORAGE_KEYS.ACTIVITIES, []),
    saveActivity: (activity) => {
      const activities = getItem<Activity[]>(STORAGE_KEYS.ACTIVITIES, [])
      const existing = activities.findIndex((a) => a.id === activity.id)
      if (existing >= 0) {
        activities[existing] = activity
      } else {
        activities.push(activity)
      }
      setItem(STORAGE_KEYS.ACTIVITIES, activities)
    },
    deleteActivity: (id) => {
      const activities = getItem<Activity[]>(STORAGE_KEYS.ACTIVITIES, [])
      const filtered = activities.filter((a) => a.id !== id)
      setItem(STORAGE_KEYS.ACTIVITIES, filtered)
    },
    getSubjects: () => getItem<Subject[]>(STORAGE_KEYS.SUBJECTS, []),
    saveSubject: (subject) => {
      const subjects = getItem<Subject[]>(STORAGE_KEYS.SUBJECTS, [])
      const existing = subjects.findIndex((s) => s.id === subject.id)
      if (existing >= 0) {
        subjects[existing] = subject
      } else {
        subjects.push(subject)
      }
      setItem(STORAGE_KEYS.SUBJECTS, subjects)
    },
    deleteSubject: (id) => {
      const subjects = getItem<Subject[]>(STORAGE_KEYS.SUBJECTS, [])
      const filtered = subjects.filter((s) => s.id !== id)
      setItem(STORAGE_KEYS.SUBJECTS, filtered)
    },
    getUser: () => getItem<User | null>(STORAGE_KEYS.USER, null),
    saveUser: (user) => setItem(STORAGE_KEYS.USER, user),
    resetDemoData: () => {
      seedDemoData()
    },
  }
}

import type { Activity, Subject, User } from '../types'
