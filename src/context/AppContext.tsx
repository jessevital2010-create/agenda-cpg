import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import type { StorageAdapter } from '../types'
import { localStorageAdapter } from '../utils/storage'

interface AppContextValue {
  storage: StorageAdapter
}

const AppContext = createContext<AppContextValue | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [storage] = useState<StorageAdapter>(() => localStorageAdapter())

  const value = useCallback(() => ({ storage }), [storage])

  return (
    <AppContext.Provider value={value()}>{children}</AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
