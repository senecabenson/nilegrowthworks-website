'use client'

import Link from 'next/link'
import { useEstimate } from '@/components/site/estimate'
import { money } from '@/content/calculator'
import { booking } from '@/content/booking'

/** Closes every page. On pages with the statement it carries the visitor's own estimate. */
export function BookSlip({ withEstimate }: { withEstimate?: boolean }) {
  const estimate = useEstimate()

  return (
    <div className="paper slip">
      <h3 className="paper-title">Diagnostic request</h3>
      <dl>
        {withEstimate && (
          <div>
            <dt>Your estimate, from the statement above</dt>
            <dd className="num">{money(estimate)} a month</dd>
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
