/**
 * Everything about booking that changes lives here. Edit this file, nothing else.
 *
 * preview       true = the contact form sends nothing and the booking button is a marked
 *               placeholder. Set to false at launch.
 * priceLabel    The diagnostic price everywhere on the site.
 * minPrice/max  Used by search engines. Keep them in step with priceLabel.
 * formEndpoint  Where the contact form posts to (JSON). Empty = it opens an email
 *               for the visitor to send.
 * bookingUrl    The Cal.com booking link. Cal.com asks the intake questions, takes
 *               payment and checks the calendars. Empty = no live button.
 * chargeAt      'booking' = people pay when they pick a time.
 *               'after-call' = they pay after the discovery call, before the audit.
 *               The steps, FAQ and button copy on /book all follow this.
 * refundRule    'suggested' = shown in preview with a mark, hidden once live.
 *               'agreed' = shown as a promise. 'off' = not shown.
 * videoUrl      Short video on why the setup questions matter. Empty = marked spot in
 *               preview, nothing at all once live.
 *
 * These values ship to the browser. Never put a secret key here.
 */
export const booking: {
  preview: boolean
  priceLabel: string
  minPrice: number
  maxPrice: number
  sessionLength: string
  formEndpoint: string
  bookingUrl: string
  videoUrl: string
  chargeAt: 'booking' | 'after-call'
  refundRule: 'suggested' | 'agreed' | 'off'
  privacyUpdated: string
} = {
  preview: true,
  priceLabel: '$500',
  minPrice: 500,
  maxPrice: 500,
  sessionLength: '60 to 90 minutes',
  formEndpoint: '',
  bookingUrl: '',
  videoUrl: '',
  chargeAt: 'booking',
  refundRule: 'agreed',
  privacyUpdated: 'December 26, 2026',
}

/** One price only when min and max match. The copy adapts to it. */
export const isFlatPrice = booking.minPrice === booking.maxPrice

const paysAtBooking = booking.chargeAt === 'booking'

export const contactTopics = [
  { id: 'full-engagement', label: 'Full Engagement' },
  { id: 'custom-build', label: 'Custom Build' },
  { id: 'client-admin-autopilot', label: 'Client Admin Autopilot' },
  { id: 'something-else', label: 'Something else' },
] as const

/**
 * The setup questions. They go into Cal.com as booking questions, in this order.
 * required true = needed before the call. false = it can wait until the call.
 */
export const intakeQuestions: { ask: string; hint: string; required: boolean; options?: string[] }[] = [
  { ask: 'What do you sell, and what is a normal sale worth?', hint: 'A rough number works.', required: true },
  { ask: 'Where do you keep your leads?', hint: 'The name of the CRM, a spreadsheet, a notebook, or nowhere yet.', required: true },
  { ask: 'Where do your bookings live?', hint: 'The name of the calendar or scheduling tool.', required: true },
  { ask: 'Where do your invoices and payments live?', hint: 'The name of the billing, card or accounting tool.', required: true },
  {
    ask: 'Are you able to give us view-only access to those?',
    hint: 'The audit runs on your real numbers, so this one matters most.',
    required: true,
    options: ['Yes, all of them', 'Some of them', 'Not sure yet', 'No'],
  },
  { ask: 'Where do your calls, texts and messages land?', hint: 'Phone system, shared inbox, or your own cell.', required: false },
  { ask: 'Where do you run ads, and who holds the account?', hint: 'You, a partner, an agency, or no ads.', required: false },
  { ask: 'What is your website built on, and who updates it?', hint: '"No idea" is fine.', required: false },
  { ask: 'Where do your reviews come in?', hint: 'Google, Yelp, or wherever people leave them.', required: false },
]

export const refundRuleText = `We read your answers before the call. If they show we are not able to reach the numbers the audit needs, we cancel and refund the full ${booking.priceLabel}.`

export const bookPage = {
  eyebrow: 'REVENUE LEAK DIAGNOSTIC · SAN DIEGO',
  title: 'Book your',
  titleAccent: 'Revenue Leak Diagnostic.',
  intro: 'Find out where your service business loses revenue, what each leak costs, and which one to fix first. You get a live discovery call, an audit of your real numbers, and a written report.',
  steps: [
    {
      number: '01',
      title: 'Pick a time',
      body: paysAtBooking
        ? 'Choose an open slot for your discovery call.'
        : 'Choose an open slot for your discovery call. You pay nothing to book it.',
    },
    {
      number: '02',
      title: paysAtBooking ? 'Answer the setup questions and pay' : 'Answer the setup questions',
      body: paysAtBooking
        ? `Tell us where your numbers live, then pay ${booking.priceLabel} online. That covers the call, the audit and the report.`
        : 'Tell us which systems you use and where your numbers live.',
    },
    {
      number: '03',
      title: 'Walk us through it live',
      body: `The discovery call is a video call and runs ${booking.sessionLength}. You share your screen, we follow one lead from first contact to final payment, and we agree on what we need to see.`,
    },
    {
      number: '04',
      title: 'We run the audit',
      body: paysAtBooking
        ? 'After the call, we go through your numbers and price each leak. This starts once we have access to what we agreed on.'
        : `If the audit fits, you pay ${booking.priceLabel} and share access to what we agreed on. Then we go through your numbers and price each leak.`,
    },
    {
      number: '05',
      title: 'Read your report',
      body: 'Your top three leaks, the cost of each one, and what to fix first. Yours to keep.',
    },
  ],
  intake: {
    eyebrow: 'BEFORE THE CALL',
    title: 'Where does your data live?',
    titleAccent: 'live?',
    description:
      'That is most of what we ask when you book. We need the name of each tool, nothing more. "A notebook" and "in my head" both count as answers.',
    groups: [
      { title: 'Needed before the call', required: true },
      { title: 'Skip these if you like. They can wait until the call.', required: false },
    ],
    ready:
      'For the call, sit at a computer with those systems open and signed in, ready to share your screen.',
    safety:
      'Leave passwords, logins and customer lists out of the form. When we need to look at something, we show you on the call how to share it view-only.',
    videoTitle: 'Watch first: why we ask',
  },
  faq: [
    {
      question: 'What happens after I book?',
      answer:
        'You get a confirmation by email with the time of your discovery call. We read your setup answers first, so the call starts with your business and not with introductions. On the call we agree on which records we need. The audit starts once we have them, and your written report follows.',
    },
    {
      question: 'How much does the Revenue Leak Diagnostic cost?',
      answer: `The Revenue Leak Diagnostic costs ${booking.priceLabel}, ${
        paysAtBooking ? 'paid when you book' : 'paid after the discovery call, before the audit starts'
      }. ${
        isFlatPrice
          ? 'That covers the discovery call, the audit and the written report.'
          : 'The size of your business and the number of systems we review set the exact price, and you see it before you pay.'
      } If you move into a Full Engagement afterward, the fee is credited toward your setup. If you stop after the report, you owe nothing more.`,
    },
    {
      question: 'Is this a free consultation?',
      answer:
        paysAtBooking
        ? 'No. It is a paid audit with a written deliverable. A free call usually ends in a pitch. This ends in a report you own, with your top leaks listed, a cost beside each one, and the order we would fix them in. You use it with us, with someone else, or on your own.'
        : `The first call is free. The audit is not. We use the call to learn how your business runs and to see if the audit fits. If it does, you pay ${booking.priceLabel} and get a report you own, with your top leaks listed, a cost beside each one, and the order we would fix them in.`,
    },
    {
      question: 'What access do you need to run the audit?',
      answer:
        'Usually your lead list or CRM, your calendar, your phone log and your sales records. View-only access is enough, and so is an exported file with customer names taken out. We never ask for your password. If something is missing, we tell you on the call what the audit will not be able to show, so there are no surprises in the report.',
    },
    ...(paysAtBooking && booking.refundRule === 'agreed'
      ? [
          {
            question: 'What if you are not able to reach my numbers?',
            answer: `You get your money back. ${refundRuleText}`,
          },
        ]
      : []),
    {
      question: 'Who runs the session?',
      answer:
        'Seneca Benson, the founder of NILE GrowthWorks. He spent seven years on the phone with customers and three more in a corporate program office, and he co-owns a San Diego photo booth business where he built the lead and booking system. You talk to the person who writes your report.',
    },
  ],
}

export const contactPage = {
  eyebrow: 'CONTACT · SAN DIEGO',
  title: 'Talk to',
  titleAccent: 'a person.',
  intro:
    'Ask about a build, the Client Admin Autopilot, or something we have not listed. Your note goes to Seneca, the founder, not a sales team.',
}

export const privacyPage = {
  eyebrow: 'PRIVACY',
  title: 'What we collect,',
  titleAccent: 'and why.',
  intro:
    'The short version: we collect what you type into our contact form, our booking page, or an email. We use it to reply to you and prepare for your session. We do not sell it.',
  sections: [
    {
      title: 'What we collect',
      body: [
        'What you give us: your name, business name, email, and what you write in the message box.',
        'When you book a session: the time you pick and your answers to the booking questions.',
        'The company that hosts this website keeps standard technical logs, such as your IP address and browser type, to run the site and keep it secure.',
      ],
    },
    {
      title: 'What we use it for',
      body: [
        'To answer you, set up and prepare your session, write your report, and follow up about the work you asked about.',
        'We do not sell your information, and we do not share it with other companies for their marketing.',
      ],
    },
    {
      title: 'Who else handles it',
      body: [
        'We use outside services for website hosting, email, scheduling, record keeping and payments. They handle your information so we are able to do the work.',
        'If you pay online, the payment company collects your card details. We do not see or store your full card number.',
      ],
    },
    {
      title: 'Cookies and tracking',
      body: [
        'This site does not use advertising or analytics cookies. Because we do not track you across other websites, the site does not respond to Do Not Track signals.',
      ],
    },
    {
      title: 'How long we keep it, and your choices',
      body: [
        'We keep your information while we are talking or working together, and as long as we need it for our business records.',
        'Email us to see what we have, correct it, or ask us to delete it. We will tell you if we have to keep something, such as a payment record.',
      ],
    },
    {
      title: 'Changes',
      body: [
        'If this policy changes, we update this page and the date at the top.',
      ],
    },
  ],
}
