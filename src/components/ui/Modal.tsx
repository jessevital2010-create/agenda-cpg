import { X } from 'lucide-react'

export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 sm:p-6">
          <div className="relative w-full max-w-md bg-background border border-border rounded-lg shadow-sm">
            <div className="px-6 py-4 border-b border-border">
              {title && (
                <h2 className="text-lg font-semibold text-text">{title}</h2>
              )}
              <button
                onClick={onClose}
                className="absolute right-3 top-3 text-text-muted hover:text-text"
                aria-label="Fechar"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6">{children}</div>
          </div>
        </div>
      </div>
    </>
  )
}
