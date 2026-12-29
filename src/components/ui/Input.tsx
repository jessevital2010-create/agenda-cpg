import { type CSSProperties } from 'react'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export function Input({ label, className, ...props }: InputProps) {
  return (
    <div className="mb-4">
      {label && <label className="block text-xs font-medium text-text-muted mb-1">{label}</label>}
      <input
        className={`w-full px-3 py-2 text-sm bg-background border border-border border rounded-sm focus:outline-none focus:border-primary text-text ${className || ''}`}
        {...props}
      />
    </div>
  )
}
