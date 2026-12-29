import { type CSSProperties } from 'react'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  size?: 'small' | 'medium'
}

export function Button({ className, variant = 'primary', size = 'medium', children, ...props }: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium border rounded transition-colors focus:outline-none focus-2 focus:border-primary disabled:opacity-50 disabled:pointer-events-none'
  const variants: Record<string, string> = {
    primary: 'bg-primary text-white hover:bg-primary-hover border-transparent',
    secondary: 'bg-surface text-text border border-border hover:bg-background',
    danger: 'bg-danger-bg text-danger border-transparent hover:bg-danger-hover',
    ghost: 'text-text-muted hover:text-text hover:bg-bg-muted',
  }
  const sizes: Record<string, string> = {
    small: 'px-3 py-1 text-xs',
    medium: 'px-4 py-2 text-sm',
  }

  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className || ''}`} {...props}>
      {children}
    </button>
  )
}
