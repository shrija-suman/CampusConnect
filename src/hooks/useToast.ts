import { useState } from 'react'
import type { ToastFn } from '../types'

export function useToast() {
  const [toasts, set] = useState<{ id: number; msg: string; type: string }[]>([])
  const toast: ToastFn = (msg, type = 'success') => {
    const id = Date.now() + Math.random()
    set(t => [...t, { id, msg, type }])
    setTimeout(() => set(t => t.filter(x => x.id !== id)), 3100)
  }
  return { toasts, toast }
}
