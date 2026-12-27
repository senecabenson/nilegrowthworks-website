import { useSyncExternalStore } from 'react'
import { DEFAULT_TRADE, leak, presets } from '@/content/calculator'

// The statement at the top of the home page and the booking slip at the bottom show the same total.
const first = leak(presets[DEFAULT_TRADE]).total
let total = first
const listeners = new Set<() => void>()

export function setEstimate(value: number) {
  total = value
  listeners.forEach((listener) => listener())
}

export const useEstimate = () =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => total,
    () => first
  )
