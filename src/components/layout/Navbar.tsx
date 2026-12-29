import { User, Settings } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export interface NavbarProps {
  userName: string
  userRole: string
}

export function Navbar({ userName, userRole }: NavbarProps) {
  const navigate = useNavigate()

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-border bg-background sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary bg-text flex items-center justify-center text-[10px] font-semibold">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-semibold text-text">{userName}</p>
            <p className="text-xs text-text-muted capitalize">{userRole}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/admin')}
          className="flex items-center gap-2 px-3 py-2 rounded-sm text-sm text-text-muted hover:text-text hover:bg-bg-muted border border-transparent"
          title="Administração"
        >
          <Settings size={16} />
        </button>
      </div>
    </header>
  )
}
