'use client'

import Link from 'next/link'
import { useEstimate } from '@/components/site/estimate'
import { DEFAULT_TRADE, money, type Trade } from '@/content/calculator'
import { booking } from '@/content/booking'

/** Closes most pages. Pass the trade on pages with a statement, and it carries the visitor's own estimate. */
export function BookSlip({ estimateFor }: { estimateFor?: Trade }) {
  const estimate = useEstimate(estimateFor ?? DEFAULT_TRADE)

  return (
    <div className="paper slip">
      <h3 className="paper-title">Diagnostic request</h3>
      <dl className="slip-rows">
        {estimateFor && (
          <div>
            <dt>Your estimate, from the statement above</dt>
            <dd className="num whitespace-nowrap">{money(estimate)} a month</dd>
          </div>
        )}
        <div>
          <dt>Price</dt>
          <dd>{booking.priceLabel} flat</dd>
        </div>
        <div>
          <dt>Session</dt>
          <dd>Live by video, {booking.sessionLength}</dd>
        </div>
        <div>
          <dt>Report</dt>
          <dd>In about a week</dd>
        </div>
        <div>
          <dt>Not a good fit?</dt>
          <dd>Full refund before the audit starts</dd>
        </div>
      </dl>
      <Link href="/book" className="btn mt-6 w-full">
        Book the Diagnostic
      </Link>
    </div>
  )
}
