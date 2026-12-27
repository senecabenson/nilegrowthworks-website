import { booking } from './booking'

/**
 * The setup questions people tap through at /book/start before they pick a time.
 *
 * How the answers reach us: the last screen opens the Cal.com link with every answer
 * filled into ONE Cal.com booking question. Make it once in Cal.com: Long Text,
 * required, with the identifier in booking.answersField. The answers then sit on the
 * same booking as the time and the payment. Nothing is stored or sent before that.
 *
 * short     label in the summary we read before the call
 * multi     more than one answer allowed
 * solo      choices that clear the others, such as "Not sure"
 * detail    small text box. "when" lists the choices that open it
 */
export interface IntakeQuestion {
  id: string
  short: string
  ask: string
  hint?: string
  choices: string[]
  multi?: boolean
  solo?: string[]
  required: boolean
  detail?: { label: string; when: string[] }
}

export const intakeQuestions: IntakeQuestion[] = [
  {
    id: 'business',
    short: 'Business',
    ask: 'What kind of business do you run?',
    choices: ['Plumbing, HVAC or home services', 'Property management', 'Med spa or aesthetics', 'Events', 'Something else'],
    required: true,
    detail: { label: 'What do you do?', when: ['Something else'] },
  },
  {
    id: 'sale',
    short: 'Normal sale',
    ask: 'What is a normal sale worth?',
    hint: 'A rough guess works.',
    choices: ['Under $250', '$250 to $1,000', '$1,000 to $5,000', 'Over $5,000', 'It varies a lot'],
    required: true,
  },
  {
    id: 'leads',
    short: 'Leads',
    ask: 'Where do you keep your leads?',
    hint: 'Pick all that fit.',
    choices: ['A CRM', 'A spreadsheet', 'Email or texts', 'Paper or in my head', 'Nowhere yet', 'Not sure'],
    multi: true,
    solo: ['Nowhere yet', 'Not sure'],
    required: true,
    detail: { label: 'Which CRM?', when: ['A CRM'] },
  },
  {
    id: 'bookings',
    short: 'Bookings',
    ask: 'Where do your bookings live?',
    hint: 'Pick all that fit.',
    choices: ['Google, Outlook or phone calendar', 'A scheduling tool', 'Our CRM or job software', 'Paper', 'Not sure'],
    multi: true,
    solo: ['Not sure'],
    required: true,
    detail: { label: 'Which tool?', when: ['A scheduling tool', 'Our CRM or job software'] },
  },
  {
    id: 'money',
    short: 'Invoices and payments',
    ask: 'Where do your invoices and payments live?',
    hint: 'Pick all that fit.',
    choices: ['Accounting software', 'Card or payment app', 'Our CRM or job software', 'Spreadsheet or paper', 'Not sure'],
    multi: true,
    solo: ['Not sure'],
    required: true,
    detail: {
      label: 'Which ones?',
      when: ['Accounting software', 'Card or payment app', 'Our CRM or job software'],
    },
  },
  {
    id: 'access',
    short: 'View-only access',
    ask: 'Can you share view-only access to those?',
    hint: 'The audit runs on your real numbers. We show you how on the call.',
    choices: ['Yes, all of them', 'Some of them', 'Not sure yet', 'No'],
    required: true,
    detail: { label: 'What is hard to share?', when: ['Some of them'] },
  },
  {
    id: 'contact',
    short: 'New customers reach out by',
    ask: 'How do new customers reach you?',
    hint: 'Pick all that fit.',
    choices: ['Phone calls', 'Texts', 'Website form', 'Email', 'Social media messages', 'Walk-ins'],
    multi: true,
    required: false,
  },
  {
    id: 'ads',
    short: 'Ads',
    ask: 'Where do you run ads?',
    hint: 'Pick all that fit.',
    choices: ['Google', 'Facebook or Instagram', 'Somewhere else', 'No ads'],
    multi: true,
    solo: ['No ads'],
    required: false,
    detail: {
      label: 'Who holds the ad account? You, a partner or an agency',
      when: ['Google', 'Facebook or Instagram', 'Somewhere else'],
    },
  },
  {
    id: 'website',
    short: 'Website updates',
    ask: 'Who updates your website?',
    choices: ['I do', 'Someone on my team', 'An outside company', 'Nobody right now', 'No website yet'],
    required: false,
  },
  {
    id: 'reviews',
    short: 'Reviews',
    ask: 'Where do your reviews come in?',
    hint: 'Pick all that fit.',
    choices: ['Google', 'Yelp', 'Facebook', 'Somewhere else', "We don't get many"],
    multi: true,
    solo: ["We don't get many"],
    required: false,
  },
]

/**
 * Longest text a person can type in a detail box. The Cal.com question holds 1000 characters.
 * At 60, the longest possible set of answers is 979. Recount if you add choices or questions.
 */
export const DETAIL_MAX = 60

export type IntakeAnswers = Record<string, { picks: string[]; detail: string }>

export const showsDetail = (q: IntakeQuestion, picks: string[]) =>
  !!q.detail && picks.some((pick) => q.detail!.when.includes(pick))

/** The text we read before the call, one line per answer. */
export function summarize(answers: IntakeAnswers): string {
  return intakeQuestions
    .filter((q) => answers[q.id]?.picks.length)
    .map((q) => {
      const { picks, detail } = answers[q.id]
      const extra = showsDetail(q, picks) && detail.trim() ? ` (${detail.trim()})` : ''
      return `${q.short}: ${picks.join(', ')}${extra}`
    })
    .join('\n')
}

/** The Cal.com link with the answers filled in. */
export function bookingLink(answers: IntakeAnswers): string {
  const join = booking.bookingUrl.includes('?') ? '&' : '?'
  return `${booking.bookingUrl}${join}${booking.answersField}=${encodeURIComponent(summarize(answers))}`
}
