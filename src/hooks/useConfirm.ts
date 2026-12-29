import { useCallback, useState } from 'react'

export function useConfirm() {
  const [confirming, setConfirming] = useState<{ message: string; onConfirm: () => void } | null>(null)

  const confirm = useCallback((message: string, onConfirm: () => void) => {
    setConfirming({ message, onConfirm })
  }, [])

  const cancel = useCallback(() => {
    setConfirming(null)
  }, [])

  const execute = useCallback(() => {
    confirming?.onConfirm()
    setConfirming(null)
  }, [confirming])

  return { confirming, confirm, cancel, execute }
}
