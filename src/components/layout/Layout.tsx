import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export interface LayoutProps {
  children: React.ReactNode
}

export function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <div className="flex h-screen overflow-hidden">
      <button
        className="fixed z-40 left-4 top-4 p-2 rounded-sm bg-background border border-border text-text hover:bg-bg-muted sm:hidden"
        onClick={() => setSidebarOpen((prev) => !prev)}
        aria-label="Abrir menu"
      >
        <Menu size={20} />
      </button>

      <aside
        className={`fixed z-30 left-0 top-0 h-full w-64 bg-surface border-r border-border transform transition-transform duration-200 sm:relative sm:translate-x-0 sm:fixed sm:inset-y-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between h-12 px-4 border-b border-border">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-text">Agenda CPG</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-1 text-text-muted hover:text-text sm:hidden"
            aria-label="Fechar menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="mt-4 px-3 space-y-1">
          {[
            { label: 'Início', href: '/', icon: 'home' },
            { label: 'Atividades', href: '/atividades', icon: 'list' },
            { label: 'Calendário', href: '/calendario', icon: 'calendar' },
            { label: 'Disciplinas', href: '/disciplinas', icon: 'book' },
            { label: 'Progresso', href: '/progresso', icon: 'bar-chart-3' },
            { label: 'Administração', href: '/admin', icon: 'shield-check' },
          ].map((item) => {
            const active = window.location.pathname === item.href
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault()
                  navigate(item.href)
                  setSidebarOpen(false)
                }}
                className={`flex items-center gap-3 px-3 py-2 rounded-sm text-sm transition-colors ${
                  active
                    ? 'bg-bg-primary text-primary'
                    : 'text-text-muted hover:bg-bg-muted hover:text-text'
                }`}
              >
                <span className={`w-5 text-center`}>
                  {item.icon === 'home' && <Home size={16} />}
                  {item.icon === 'list' && <List size={16} />}
                  {item.icon === 'calendar' && <Calendar size={16} />}
                  {item.icon === 'book' && <Book size={16} />}
                  {item.icon === 'bar-chart-3' && <BarChart3 size={16} />}
                  {item.icon === 'shield-check' && <ShieldCheck size={16} />}
                </span>
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="mt-auto px-4 py-4 border-t border-border">
          <button className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm text-text-muted hover:text-text hover:bg-bg-muted rounded-sm border border-transparent">
            <span className="w-5">↻</span>
            Restaurar dados iniciais
          </button>
          <p className="text-[10px] text-text-light mt-2">Agenda CPG · Demo local</p>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden relative">
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-20 bg-black/20 sm:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        <main className="flex-1 overflow-y-auto bg-background p-6 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}

function Home({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  )
}

function List({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <line x1="3" y1="6" x2="3.01" y2="6" />
      <line x1="3" y1="12" x2="3.01" y2="12" />
      <line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  )
}

function Calendar({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  )
}

function Book({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  )
}

function BarChart3({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="20" x2="12" y2="10" />
      <line x1="18" y1="20" x2="18" y2="4" />
      <line x1="6" y1="20" x2="6" y2="16" />
    </svg>
  )
}

function ShieldCheck({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 13a3 3 0 0 0 3-3V7a6 6 0 0 0-6-6 6 6 0 0 0-6 6v3a3 3 0 0 0 3 3z" />
      <path d="M19 10v3a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-3a6 6 0 0 1 6-6 6 6 0 0 1 6 6z" />
      <path d="M15 12l2 2 4-4" />
    </svg>
  )
}
