import type { ActivityStatus, Priority } from '../../types'

export interface BadgeProps {
  status?: ActivityStatus
  priority?: Priority
  className?: string
}

export function Badge({ status, priority, className }: BadgeProps) {
  if (status) {
    const variants: Record<ActivityStatus, string> = {
      pendente: 'badge-pendente',
      concluida: 'badge-concluida',
      atrasada: 'badge-atrasada',
    }
    return (
      <span className={`badge ${variants[status]} ${className || ''}`}>
        {status === 'pendente' ? 'Pendente' : status === 'concluida' ? 'Concluída' : 'Atrasada'}
      </span>
    )
  }

  if (priority) {
    const variants: Record<Priority, string> = {
      baixa: 'badge-baixa',
      media: 'badge-media',
      alta: 'badge-alta',
    }
    const labels: Record<Priority, string> = {
      baixa: 'Baixa',
      media: 'Média',
      alta: 'Alta',
    }
    return (
      <span className={`badge ${variants[priority]} ${className || ''}`}>
        {labels[priority]}
      </span>
    )
  }

  return null
}
