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
  privacyUpdated: string
} = {
  preview: true,
  priceLabel: '$500',
  minPrice: 500,
  maxPrice: 500,
  sessionLength: '60 to 90 minutes',
  formEndpoint: '',
  bookingUrl: '',
  privacyUpdated: 'December 26, 2026',
}

/** One price only when min and max match. The copy adapts to it. */
export const isFlatPrice = booking.minPrice === booking.maxPrice

export const contactTopics = [
  { id: 'full-engagement', label: 'Full Engagement' },
  { id: 'custom-build', label: 'Custom Build' },
  { id: 'client-admin-autopilot', label: 'Client Admin Autopilot' },
  { id: 'something-else', label: 'Something else' },
] as const

export const bookPage = {
  eyebrow: 'REVENUE LEAK DIAGNOSTIC · SAN DIEGO',
  title: 'Book your',
  titleAccent: 'Revenue Leak Diagnostic.',
  intro: `One live session, ${booking.sessionLength}. You leave knowing where your service business loses revenue, what each leak costs, and which one to fix first. A written report follows in about a week.`,
  steps: [
    {
      number: '01',
      title: 'Pick a time',
      body: 'Choose an open slot on our calendar and answer a few short questions about your business.',
    },
    {
      number: '02',
      title: 'Pay to hold it',
      body: `You pay ${booking.priceLabel} online when you book. Your confirmation arrives by email.`,
    },
    {
      number: '03',
      title: 'Walk through it live',
      body: 'We follow one lead from the first call to the repeat visit and mark every place it drops.',
    },
    {
      number: '04',
      title: 'Read your report',
      body: 'The leaks, the cost of each one, and a fix list in order. Yours to keep.',
    },
  ],
  faq: [
    {
      question: 'What happens after I book?',
      answer:
        'You get a confirmation by email with the time and the link to join. We read your answers before the session, so we start with your business and not with introductions. You pay when you book, which holds your spot and keeps the full time for you.',
    },
    {
      question: 'How much does the Revenue Leak Diagnostic cost?',
      answer: `The Revenue Leak Diagnostic costs ${booking.priceLabel}. ${
        isFlatPrice
          ? 'That covers the live session and the written report.'
          : 'The size of your business and the number of systems we review set the exact price, and you see it before you pay.'
      } If you move into a Full Engagement afterward, the fee is credited toward your setup. If you stop after the report, you owe nothing more.`,
    },
    {
      question: 'Is this a free consultation?',
      answer:
        'No. It is a paid audit with a written deliverable. A free call usually ends in a pitch. This ends in a report you own, with the leaks listed, a cost beside each one, and the order we would fix them in. You use it with us, with someone else, or on your own.',
    },
    {
      question: 'What do I need to bring?',
      answer:
        'Rough numbers are enough. Your average sale, how many calls or messages you miss in a normal week, how long it takes your team to reply, and how often customers come back. It helps to have your phone log, calendar and customer list open during the session. No logins needed before we talk.',
    },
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
