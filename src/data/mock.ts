export const STORAGE_KEYS = {
  ACTIVITIES: 'agenda_cpg_activities',
  SUBJECTS: 'agenda_cpg_subjects',
  USER: 'agenda_cpg_user',
} as const

export const DEFAULT_USER: User = {
  id: 'user_1',
  name: 'Estudante CPG',
  email: 'estudante@cpg.edu.br',
  role: 'student',
}

export const DEFAULT_SUBJECTS: Subject[] = [
  { id: 'sub_1', name: 'Computação Gráfica', code: 'CPG101', color: '#4f46e5' },
  { id: 'sub_2', name: 'Álgebra Linear', code: 'ALG202', color: '#059669' },
  { id: 'sub_3', name: 'Cálculo III', code: 'CAL303', color: '#d97706' },
  { id: 'sub_4', name: 'Programação Orientada a Objetos', code: 'POO404', color: '#db2777' },
]

export const DEFAULT_ACTIVITIES: Activity[] = [
  {
    id: 'act_1',
    title: 'Trabalho de Ray Tracing',
    description: 'Implementar renderizador básico de raios com sombras e reflexões.',
    subjectId: 'sub_1',
    dueDate: '2027-01-15',
    priority: 'alta',
    status: 'pendente',
    createdAt: '2026-12-20T10:00:00Z',
  },
  {
    id: 'act_2',
    title: 'Lista de exercícios de matrizes',
    description: 'Resolver exercícios 1 a 10 do capítulo 4.',
    subjectId: 'sub_2',
    dueDate: '2027-01-10',
    priority: 'media',
    status: 'pendente',
    createdAt: '2026-12-21T09:00:00Z',
  },
  {
    id: 'act_3',
    title: 'Prova de Cálculo III',
    description: 'Prova sobre integrais triplas e coordenadas esféricas.',
    subjectId: 'sub_3',
    dueDate: '2027-01-08',
    priority: 'alta',
    status: 'pendente',
    createdAt: '2026-12-18T14:00:00Z',
  },
  {
    id: 'act_4',
    title: 'Classe abstrata de Forma Geométrica',
    description: 'Criar hierarquia de classes com polimorfismo.',
    subjectId: 'sub_4',
    dueDate: '2027-01-12',
    priority: 'baixa',
    status: 'concluida',
    createdAt: '2026-12-15T11:00:00Z',
  },
  {
    id: 'act_5',
    title: 'Revisão de vetores',
    description: 'Revisar produto escalar e vetorial para a próxima aula.',
    subjectId: 'sub_2',
    dueDate: '2026-12-25',
    priority: 'media',
    status: 'atrasada',
    createdAt: '2026-12-10T16:00:00Z',
  },
]

export function seedDemoData(): void {
  localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(DEFAULT_ACTIVITIES))
  localStorage.setItem(STORAGE_KEYS.SUBJECTS, JSON.stringify(DEFAULT_SUBJECTS))
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(DEFAULT_USER))
}

export function isDemoDataEmpty(): boolean {
  const activities = localStorage.getItem(STORAGE_KEYS.ACTIVITIES)
  const subjects = localStorage.getItem(STORAGE_KEYS.SUBJECTS)
  return !activities || !subjects
}
