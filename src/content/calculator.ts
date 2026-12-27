/**
 * The leak statement on the home and trade pages. The math is an estimate from the
 * numbers a visitor sets, never a result we promise or measured.
 */
export const WEEKS_PER_MONTH = 4.33
/** Our own assumptions, not sourced figures. That is why the statement says "estimate". */
const SLOW_REPLY_SHARE = 0.78
const REPEAT_SHARE = 0.6

export interface Preset {
  ticket: number
  missed: number
  hours: number
  repeat: number
}

export const presets = {
  'Property Management': { ticket: 2700, missed: 1, hours: 48, repeat: 40 },
  'HVAC & Plumbing': { ticket: 700, missed: 4, hours: 24, repeat: 55 },
  'Med Spa': { ticket: 350, missed: 6, hours: 36, repeat: 73 },
  'Other Service Business': { ticket: 500, missed: 4, hours: 24, repeat: 50 },
} satisfies Record<string, Preset>

export type Trade = keyof typeof presets
export const trades = Object.keys(presets) as Trade[]
export const DEFAULT_TRADE: Trade = 'HVAC & Plumbing'

export function leak({ ticket, missed, hours, repeat }: Preset) {
  const calls = ticket * missed * WEEKS_PER_MONTH
  const slow = calls * Math.min(hours / 48, 1) * SLOW_REPLY_SHARE
  const lost = ticket * (repeat / 100) * missed * WEEKS_PER_MONTH * REPEAT_SHARE
  return { calls, slow, lost, total: calls + slow + lost }
}

export const money = (value: number) => `$${Math.max(0, Math.round(value)).toLocaleString('en-US')}`

/** The missed-calls line alone, with its inputs. Every trade figure on the site comes from here. */
export function tradeExample(trade: Trade) {
  const { ticket, missed } = presets[trade]
  return { amount: money(leak(presets[trade]).calls), ticket: money(ticket), missed }
}
