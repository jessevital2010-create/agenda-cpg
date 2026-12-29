import { useCallback, useEffect, useState } from 'react'

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key)
      if (raw !== null) {
        setValue(JSON.parse(raw) as T)
      }
    } catch {
      // mantém o valor inicial
    }
  }, [key])

  const setStoredValue = useCallback((nextValue: T | ((prev: T) => T)) => {
    setValue((prev) => {
      const resolved = typeof nextValue === 'function' ? (nextValue as (prev: T) => T)(prev) : nextValue
      try {
        localStorage.setItem(key, JSON.stringify(resolved))
      } catch {
        // ignora erro de quota
      }
      return resolved
    })
  }, [key])

  return [value, setStoredValue] as const
}
