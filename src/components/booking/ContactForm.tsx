'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/cn'
import { siteContent } from '@/content/site'
import { booking, contactTopics } from '@/content/booking'

type Status = 'idle' | 'sending' | 'sent' | 'email' | 'preview' | 'error'

const EMAIL = siteContent.organization.email
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const fieldStyles = cn(
  'w-full bg-field border border-fg text-fg px-4 py-3 text-base font-sans',
  'placeholder:text-muted focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold',
  'transition-colors duration-200'
)

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string
  label: string
  optional?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm text-fg font-semibold">
        {label}
        {optional && <span className="ml-2 font-normal text-muted">Optional</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [copied, setCopied] = useState(false)
  const [trap, setTrap] = useState('')
  const [source, setSource] = useState('')
  const [values, setValues] = useState({
    name: '',
    business: '',
    email: '',
    topic: '',
    message: '',
  })
  const formRef = useRef<HTMLFormElement>(null)
  const resultRef = useRef<HTMLDivElement>(null)

  // Preselect the topic from links like /contact?about=custom-build
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const topic = contactTopics.find((t) => t.id === params.get('about'))
    if (topic) setValues((v) => ({ ...v, topic: topic.label }))
    setSource((params.get('utm_source') ?? '').slice(0, 60))
  }, [])

  useEffect(() => {
    if (status === 'sent' || status === 'email' || status === 'preview') resultRef.current?.focus()
  }, [status])

  function set(key: keyof typeof values, value: string) {
    setValues((v) => ({ ...v, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  function validate() {
    const next: Record<string, string> = {}
    if (!values.name.trim()) next.name = 'Add your name.'
    if (!EMAIL_PATTERN.test(values.email.trim())) next.email = 'Add an email address we should reply to.'
    if (!values.message.trim()) next.message = 'Add a line about what you need.'
    return next
  }

  const subject = `${values.topic || 'Question'} from ${values.name.trim()}`

  const summary = [
    ['Name', values.name],
    ['Business', values.business],
    ['Email', values.email],
    ['About', values.topic],
    ['Message', values.message],
  ]
    .filter(([, value]) => value.trim())
    .map(([label, value]) => `${label}: ${value.trim()}`)
    .join('\n')

  const mailtoHref = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (status === 'sending') return

    const found = validate()
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#contact-${first}`)?.focus()
      return
    }

    if (booking.preview) {
      setStatus('preview')
      return
    }

    if (!booking.formEndpoint) {
      window.location.href = mailtoHref
      setStatus('email')
      return
    }

    if (trap) {
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(booking.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, utm_source: source || 'website' }),
      })
      if (!res.ok) throw new Error(`Form endpoint answered ${res.status}`)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${summary}`)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  if (status === 'preview') {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="space-y-5 focus:outline-none">
        <h2 className="font-display text-3xl text-fg">Preview only. Nothing was sent.</h2>
        <p className="text-[17px] text-fg">
          Once this page is live, this is what lands in the NILE inbox:
        </p>
        <pre className="whitespace-pre-wrap break-words border border-rule bg-alt p-4 font-sans text-sm text-fg">
          {`${subject}\n\n${summary}`}
        </pre>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="min-h-[44px] text-sm text-fg underline underline-offset-4 hover:text-fg"
        >
          Back to the form
        </button>
      </div>
    )
  }

  if (status === 'sent') {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="space-y-5 focus:outline-none">
        <h2 className="font-display text-3xl text-fg">Got it, {values.name.trim().split(' ')[0]}.</h2>
        <p className="text-[17px] text-fg">
          We reply to {values.email.trim()}. If you do not see it, check your spam folder or email{' '}
          {EMAIL}.
        </p>
      </div>
    )
  }

  if (status === 'email') {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="space-y-5 focus:outline-none">
        <h2 className="font-display text-3xl text-fg">One more step: press send.</h2>
        <p className="text-[17px] text-fg">
          Your email app should be open with your answers filled in. Nothing reaches us until you
          send that email.
        </p>
        <p className="text-[17px] text-fg">
          Nothing opened? Copy your answers and email them to{' '}
          <span className="text-fg font-semibold break-words">{EMAIL}</span>.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button type="button" onClick={copySummary} className="btn">
            {copied ? 'Copied' : 'Copy my answers'}
          </button>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="min-h-[44px] text-sm text-fg underline underline-offset-4 hover:text-fg"
          >
            Change my answers
          </button>
        </div>
      </div>
    )
  }

  const describe = (key: string) =>
    errors[key]
      ? { 'aria-invalid': true as const, 'aria-describedby': `contact-${key}-error` }
      : {}

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-6">
      {booking.preview && (
        <p className="border border-accent bg-alt px-4 py-3 text-sm text-fg">
          Preview. This form does not send anything yet.
        </p>
      )}
      <Field id="contact-name" label="Your name" error={errors.name}>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          maxLength={100}
          value={values.name}
          onChange={(e) => set('name', e.target.value)}
          className={fieldStyles}
          {...describe('name')}
        />
      </Field>

      <Field id="contact-email" label="Email" error={errors.email}>
        <input
          id="contact-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          maxLength={200}
          value={values.email}
          onChange={(e) => set('email', e.target.value)}
          className={fieldStyles}
          {...describe('email')}
        />
      </Field>

      <Field id="contact-business" label="Business name" optional>
        <input
          id="contact-business"
          name="business"
          autoComplete="organization"
          maxLength={150}
          value={values.business}
          onChange={(e) => set('business', e.target.value)}
          className={fieldStyles}
        />
      </Field>

      <Field id="contact-topic" label="What is this about?" optional>
        <select
          id="contact-topic"
          name="topic"
          value={values.topic}
          onChange={(e) => set('topic', e.target.value)}
          className={fieldStyles}
        >
          <option value="">Pick one</option>
          {contactTopics.map((t) => (
            <option key={t.id} value={t.label}>
              {t.label}
            </option>
          ))}
        </select>
      </Field>

      <Field id="contact-message" label="Your message" error={errors.message}>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          maxLength={1500}
          value={values.message}
          onChange={(e) => set('message', e.target.value)}
          className={fieldStyles}
          {...describe('message')}
        />
      </Field>

      {/* Hidden from people. Bots fill it in. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={trap}
          onChange={(e) => setTrap(e.target.value)}
        />
      </div>

      {status === 'error' && (
        <p role="alert" className="border border-danger bg-alt px-4 py-3 text-sm text-danger">
          That did not go through, and your answers are still here. Try again, or{' '}
          <a href={mailtoHref} className="underline underline-offset-4">
            send them by email
          </a>
          .
        </p>
      )}

      <div className="space-y-4">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="btn w-full disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending...' : 'Send my message'}
        </button>
        <p className="text-sm text-muted">
          We use this to reply to you. Read the{' '}
          <Link href="/privacy" className="text-fg underline underline-offset-4 hover:text-fg">
            privacy page
          </Link>
          .
        </p>
      </div>
    </form>
  )
}
