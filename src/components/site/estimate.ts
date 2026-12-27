import { useSyncExternalStore } from 'react'
import { DEFAULT_TRADE, leak, presets, type Trade } from '@/content/calculator'

// The statement at the top of a page and the booking slip at the bottom show the same total.
let total = leak(presets[DEFAULT_TRADE]).total
const listeners = new Set<() => void>()

export function setEstimate(value: number) {
  total = value
  listeners.forEach((listener) => listener())
}

export const useEstimate = (trade: Trade) =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => total,
    () => leak(presets[trade]).total
  )
