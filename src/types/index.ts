export type Role = 'owner' | 'admin' | 'student'

export interface User {
  id: string
  name: string
  email: string
  role: Role
}

export interface Subject {
  id: string
  name: string
  code: string
  color: string
}

export type Priority = 'baixa' | 'media' | 'alta'

export type ActivityStatus = 'pendente' | 'concluida' | 'atrasada'

export interface Activity {
  id: string
  title: string
  description: string
  subjectId: string
  dueDate: string // ISO date string (YYYY-MM-DD)
  priority: Priority
  status: ActivityStatus
  createdAt: string // ISO string
}

export interface StorageAdapter {
  getActivities: () => Activity[]
  saveActivity: (activity: Activity) => void
  deleteActivity: (id: string) => void
  getSubjects: () => Subject[]
  saveSubject: (subject: Subject) => void
  deleteSubject: (id: string) => void
  getUser: () => User | null
  saveUser: (user: User) => void
  resetDemoData: () => void
}
