'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import { booking, bookingOpen, bookPage, cancelRuleText, refundRuleText } from '@/content/booking'
import {
  DETAIL_MAX,
  bookingLink,
  intakeQuestions as questions,
  showsDetail,
  summarize,
  type IntakeAnswers,
} from '@/content/intake'

const START = -1
const REVIEW = questions.length
const STORE = 'nile-intake'
const requiredCount = questions.filter((q) => q.required).length
const empty = { picks: [] as string[], detail: '' }

const primary =
  'inline-flex items-center justify-center min-h-[52px] bg-ember text-ink font-semibold text-base px-6 py-3 rounded-sm transition-colors hover:bg-ember-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember'
const quiet =
  'inline-flex items-center min-h-[52px] px-2 text-base text-fog underline underline-offset-4 hover:text-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-ember'

export default function IntakeFlow() {
  const [step, setStep] = useState(START)
  const [answers, setAnswers] = useState<IntakeAnswers>({})
  const [editing, setEditing] = useState(false)
  const [nudge, setNudge] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>()
  const moved = useRef(false)

  // Keep answers through a refresh or a trip back from the calendar. This tab only.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE) ?? 'null')
      if (saved?.answers) setAnswers(saved.answers)
      if (Number.isInteger(saved?.step) && saved.step >= START && saved.step <= REVIEW) setStep(saved.step)
    } catch {}
    return () => clearTimeout(timer.current)
  }, [])

  useEffect(() => {
    if (!moved.current) return
    try {
      sessionStorage.setItem(STORE, JSON.stringify({ answers, step }))
    } catch {}
  }, [answers, step])

  useEffect(() => {
    if (!moved.current) return
    heading.current?.focus({ preventScroll: true })
    heading.current?.closest('section')?.scrollIntoView({ block: 'start' })
  }, [step])

  const go = useCallback((to: number) => {
    clearTimeout(timer.current)
    moved.current = true
    setNudge(false)
    setStep(to)
  }, [])

  const q = questions[step]
  const current = (q && answers[q.id]) || empty
  const blocked = answers.access?.picks[0] === 'No'

  function next() {
    if (q.required && !current.picks.length) return setNudge(true)
    if (editing) {
      setEditing(false)
      return go(REVIEW)
    }
    go(step + 1)
  }

  function pick(choice: string) {
    clearTimeout(timer.current)
    moved.current = true
    setNudge(false)
    let picks: string[]
    if (!q.multi) picks = [choice]
    else if (current.picks.includes(choice)) picks = current.picks.filter((p) => p !== choice)
    else if (q.solo?.includes(choice)) picks = [choice]
    else picks = [...current.picks.filter((p) => !q.solo?.includes(p)), choice]
    setAnswers({ ...answers, [q.id]: { ...current, picks } })
    // One-answer questions move on by themselves unless there is something to type.
    if (!q.multi && !showsDetail(q, picks)) {
      // No access means no audit, so stop before anyone pays.
      const to = editing || (q.id === 'access' && choice === 'No') ? REVIEW : step + 1
      timer.current = setTimeout(() => {
        setEditing(false)
        go(to)
      }, 300)
    }
  }

  function finish() {
    const missing = questions.findIndex((item) => item.required && !answers[item.id]?.picks.length)
    setEditing(false)
    go(missing === -1 ? REVIEW : missing)
  }

  const title = 'font-display text-[clamp(1.875rem,5vw,2.75rem)] leading-[1.12] text-mist text-balance outline-none'

  return (
    <section
      aria-label="Setup questions"
      className="flex min-h-[calc(100svh-5rem)] flex-col bg-navy scroll-mt-20"
    >
      {q && (
        <div className="mx-auto w-full max-w-xl px-6 pt-6">
          <div
            role="progressbar"
            aria-label="Progress"
            aria-valuemin={1}
            aria-valuemax={questions.length}
            aria-valuenow={step + 1}
            className="h-1 bg-mist/10"
          >
            <div
              className="h-1 bg-ember transition-[width] duration-300"
              style={{ width: `${((step + 1) / questions.length) * 100}%` }}
            />
          </div>
          <p className="mt-3 text-sm text-fog">
            {step + 1} of {questions.length}
            {!q.required && ' · Optional'}
          </p>
        </div>
      )}

      <div className="mx-auto w-full max-w-xl flex-1 px-6 py-8">
        {step === START && (
          <>
            <h1 ref={heading} tabIndex={-1} className={title}>
              A few quick questions before you book.
            </h1>
            <p className="mt-5 text-body text-fog">
              Mostly taps. We need {requiredCount} answers, and you can skip the other{' '}
              {questions.length - requiredCount}.{' '}
              {booking.chargeAt === 'booking'
                ? `Then you pick a time and pay ${booking.priceLabel}.`
                : 'Then you pick a time.'}
            </p>
            {booking.videoUrl ? (
              <video
                controls
                preload="none"
                src={booking.videoUrl}
                aria-label={bookPage.intake.videoTitle}
                className="mt-8 aspect-video w-full bg-ink"
              />
            ) : (
              booking.preview && (
                <p className="mt-8 flex aspect-video items-center justify-center border border-dashed border-teal/60 bg-teal/10 p-6 text-center text-base text-mist">
                  Placeholder. Your short video goes here.
                </p>
              )
            )}
            <p className="mt-8 border-l-2 border-ember pl-5 text-base text-fog leading-relaxed">
              {bookPage.intake.safety}
            </p>
          </>
        )}

        {q && (
          <>
            {step === requiredCount && !editing && (
              <p className="mb-5 text-base text-ember">
                That&apos;s all we need. These last {questions.length - requiredCount} help, and you can
                skip them.
              </p>
            )}
            <h1 ref={heading} tabIndex={-1} id="intake-ask" className={title}>
              {q.ask}
            </h1>
            {q.hint && <p className="mt-3 text-base text-fog">{q.hint}</p>}
            <div role="group" aria-labelledby="intake-ask" className="mt-7 space-y-3">
              {q.choices.map((choice) => {
                const on = current.picks.includes(choice)
                return (
                  <button
                    key={choice}
                    type="button"
                    aria-pressed={on}
                    onClick={() => pick(choice)}
                    className={cn(
                      'flex w-full min-h-[56px] items-center justify-between gap-4 rounded-sm border px-5 py-3 text-left text-body text-mist transition-colors',
                      'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember',
                      on ? 'border-ember bg-ember/15' : 'border-mist/25 bg-navy-deep hover:border-mist/60'
                    )}
                  >
                    {choice}
                    <span aria-hidden="true" className={cn('text-ember', !on && 'invisible')}>
                      ✓
                    </span>
                  </button>
                )
              })}
            </div>
            {showsDetail(q, current.picks) && (
              <div className="mt-6">
                <label htmlFor="intake-detail" className="block text-base font-semibold text-mist">
                  {q.detail!.label} <span className="font-normal text-fog">(optional)</span>
                </label>
                <input
                  id="intake-detail"
                  type="text"
                  autoComplete="off"
                  maxLength={DETAIL_MAX}
                  enterKeyHint="next"
                  value={current.detail}
                  onChange={(e) => {
                    moved.current = true
                    setAnswers({ ...answers, [q.id]: { ...current, detail: e.target.value } })
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && next()}
                  className="mt-2 w-full min-h-[52px] rounded-sm border border-mist/40 bg-navy-deep px-4 py-3 text-body text-mist focus:border-ember focus:outline-none focus:ring-1 focus:ring-ember"
                />
              </div>
            )}
          </>
        )}

        {step === REVIEW && blocked && (
          <>
            <h1 ref={heading} tabIndex={-1} className={title}>
              Let&apos;s talk before you pay.
            </h1>
            <p className="mt-5 text-body text-fog">
              You said you can&apos;t share access. The audit runs on your real numbers, so we
              don&apos;t want to take your money yet. Send us a note, and we&apos;ll see if there&apos;s
              another way.
            </p>
          </>
        )}

        {step === REVIEW && !blocked && (
          <>
            <h1 ref={heading} tabIndex={-1} className={title}>
              Look right?
            </h1>
            <dl className="mt-7">
              {questions.map((item, i) => {
                const answer = answers[item.id]
                const picks = answer?.picks ?? []
                return (
                  <div key={item.id} className="flex items-start justify-between gap-4 border-t border-mist/15 py-3">
                    <div className="min-w-0">
                      <dt className="text-sm text-fog">{item.short}</dt>
                      <dd className="mt-1 break-words text-base text-mist">
                        {picks.length ? picks.join(', ') : 'Skipped'}
                        {showsDetail(item, picks) && answer.detail.trim() && ` (${answer.detail.trim()})`}
                      </dd>
                    </div>
                    <button
                      type="button"
                      aria-label={`Change ${item.short.toLowerCase()}`}
                      onClick={() => {
                        setEditing(true)
                        go(i)
                      }}
                      className={cn(quiet, 'min-h-[44px] flex-shrink-0')}
                    >
                      Change
                    </button>
                  </div>
                )
              })}
            </dl>
            {booking.chargeAt === 'booking' && (
              <div className="mt-6 space-y-3 text-base text-fog leading-relaxed">
                {booking.refundRule === 'agreed' && <p>{refundRuleText}</p>}
                <p>{cancelRuleText}</p>
              </div>
            )}
            {!bookingOpen && booking.preview && (
              <div className="mt-6 border border-teal/60 bg-teal/10 px-4 py-4 text-base text-mist">
                <p>
                  Preview. Once the site is live, the button below opens your calendar with these
                  answers filled in. Nothing is booked, charged or sent yet. This is what you&apos;ll read
                  before the call:
                </p>
                <pre className="mt-3 whitespace-pre-wrap break-words font-sans text-sm text-fog">
                  {summarize(answers)}
                </pre>
              </div>
            )}
          </>
        )}
      </div>

      <div className="sticky bottom-0 border-t border-mist/10 bg-navy">
        <div className="mx-auto flex w-full max-w-xl items-center justify-between gap-4 px-6 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          {step === START ? (
            <button type="button" onClick={() => go(0)} className={cn(primary, 'w-full')}>
              Start
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  if (editing) {
                    setEditing(false)
                    return finish()
                  }
                  go(step === REVIEW && blocked ? questions.findIndex((x) => x.id === 'access') : step - 1)
                }}
                className={quiet}
              >
                Back
              </button>
              {q && (
                <div className="flex items-center gap-4">
                  {nudge && (
                    <p role="alert" className="text-sm text-ember-soft">
                      Pick one to keep going.
                    </p>
                  )}
                  {!q.required && !editing && !nudge && (
                    <button type="button" onClick={finish} className={quiet}>
                      Skip to the end
                    </button>
                  )}
                  <button type="button" onClick={next} className={primary}>
                    {q.required || current.picks.length ? 'Next' : 'Skip'}
                  </button>
                </div>
              )}
              {step === REVIEW && blocked && (
                <a href="/contact" className={primary}>
                  Send a note
                </a>
              )}
              {step === REVIEW &&
                !blocked &&
                (bookingOpen ? (
                  <a href={bookingLink(answers)} className={primary}>
                    {booking.chargeAt === 'booking' ? 'Pick a time and pay' : 'Pick a time'}
                  </a>
                ) : (
                  <span aria-disabled="true" className={cn(primary, 'cursor-not-allowed opacity-60 hover:bg-ember')}>
                    {booking.chargeAt === 'booking' ? 'Pick a time and pay' : 'Pick a time'}
                  </span>
                ))}
            </>
          )}
        </div>
      </div>
    </section>
  )
}
