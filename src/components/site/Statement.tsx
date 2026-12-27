'use client'

import { useEffect, useId, useState } from 'react'
import { setEstimate } from '@/components/site/estimate'
import { DEFAULT_TRADE, leak, money, presets, trades, type Preset, type Trade } from '@/content/calculator'

/** The leak calculator, set as a bill for money earned and not collected. */
export function Statement({ trade: startTrade = DEFAULT_TRADE }: { trade?: Trade }) {
  const [trade, setTrade] = useState<Trade>(startTrade)
  const [values, setValues] = useState<Preset>(presets[startTrade])
  const id = useId()
  const { calls, slow, lost, total } = leak(values)

  useEffect(() => setEstimate(total), [total])

  const slider = (key: keyof Preset, label: string, min: number, max: number, step: number, shown: string) => (
    <div className="st-ctl">
      <label htmlFor={`${id}-${key}`}>{label}</label>
      <input
        id={`${id}-${key}`}
        type="range"
        min={min}
        max={max}
        step={step}
        value={values[key]}
        aria-valuetext={shown}
        onChange={(e) => setValues({ ...values, [key]: Number(e.target.value) })}
      />
      <output htmlFor={`${id}-${key}`} className="num">
        {shown}
      </output>
    </div>
  )

  const line = (name: string, how: string, amount: number) => (
    <div className="st-line">
      <dt>
        {name}
        <span>{how}</span>
      </dt>
      <dd className="num">{money(amount)}</dd>
    </div>
  )

  return (
    <div className="paper statement" role="group" aria-label="Revenue leak estimate">
      <div className="st-head">
        <h2>Statement of revenue not collected</h2>
        <p>
          NILE GrowthWorks
          <br />
          San Diego, CA
        </p>
      </div>
      <div className="st-meta">
        <div>
          <label className="k" htmlFor={`${id}-trade`}>
            Prepared for
          </label>
          <select
            id={`${id}-trade`}
            value={trade}
            onChange={(e) => {
              const next = e.target.value as Trade
              setTrade(next)
              setValues(presets[next])
            }}
          >
            {trades.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </div>
        <div>
          <span className="k">Period</span>
          <b>One month</b>
          <p className="text-sm text-muted">An estimate. Move the sliders to match your shop.</p>
        </div>
      </div>
      <p className="st-cols" aria-hidden="true">
        <span>Where it leaked</span>
        <span>Per month</span>
      </p>
      <div className="st-row">
        <dl>{line('Missed calls', `${values.missed} a week at ${money(values.ticket)}`, calls)}</dl>
        {slider('ticket', 'Average ticket', 100, 10000, 50, money(values.ticket))}
        {slider('missed', 'Missed a week', 1, 20, 1, String(values.missed))}
      </div>
      <div className="st-row">
        <dl>{line('Slow follow-up', `${values.hours} hours to reply`, slow)}</dl>
        {slider('hours', 'Time to reply', 1, 96, 1, `${values.hours} hr`)}
      </div>
      <div className="st-row">
        <dl>{line('No repeat follow-up', `${values.repeat}% would come back`, lost)}</dl>
        {slider('repeat', 'Repeat customers', 0, 90, 1, `${values.repeat}%`)}
      </div>
      <div className="st-total">
        <span className="k">
          Not collected
          <br />
          this month
        </span>
        <span className="v num">{money(total)}</span>
      </div>
      <div className="st-year">
        <span>Over a year</span>
        <b className="num">{money(total * 12)}</b>
      </div>
      <div className="st-foot">
        <p>No email required. The diagnostic replaces this estimate with your real numbers.</p>
        <span className="stamp">
          Build it
          <br />
          so it runs.
        </span>
      </div>
    </div>
  )
}
