import { cn } from '@/lib/cn'
import { booking, refundRules } from '@/content/booking'

/** The refund rules, side by side with nothing hidden, wherever someone is about to pay. */
export default function RefundRules({ className }: { className?: string }) {
  return (
    <div className={cn('border-t border-mist/15 pt-6', className)}>
      <h2 className="text-lg font-semibold text-mist">When you get your {booking.priceLabel} back</h2>
      {booking.refundRule === 'suggested' && (
        <p className="mt-3 border border-teal/60 bg-teal/10 px-4 py-3 text-sm text-mist">
          Suggested rules, not agreed yet. They stay off the live page until you say yes.
        </p>
      )}
      <dl className="mt-4 space-y-4">
        {refundRules.map((rule) => (
          <div key={rule.when}>
            <dt className="text-base font-semibold text-mist">{rule.when}</dt>
            <dd className="mt-1 text-base text-fog leading-relaxed">{rule.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
