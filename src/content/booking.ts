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
  intro: 'Find out where your service business loses revenue, what each leak costs, and which one to fix first. You get a live discovery call, an audit of your real numbers, and a written report.',
  steps: [
    {
      number: '01',
      title: 'Pick a time and pay',
      body: `Choose an open slot and pay ${booking.priceLabel} online. That covers the call, the audit and the report.`,
    },
    {
      number: '02',
      title: 'Answer the setup questions',
      body: 'Tell us which systems you use and where your numbers live. The better your answers, the sharper your audit.',
    },
    {
      number: '03',
      title: 'Walk us through it live',
      body: `The discovery call runs ${booking.sessionLength}. We follow one lead from first contact to repeat visit, and agree on what we need to see.`,
    },
    {
      number: '04',
      title: 'We run the audit',
      body: 'After the call, we go through your numbers and price each leak. This starts once we have access to what we agreed on.',
    },
    {
      number: '05',
      title: 'Read your report',
      body: 'The leaks, the cost of each one, and a fix list in order. Yours to keep.',
    },
  ],
  intake: {
    eyebrow: 'BEFORE THE CALL',
    title: 'What we ask, and why.',
    titleAccent: 'and why.',
    description:
      'We ask these when you book. A leak hides in the gap between two systems, so we need to know where each piece lives. "Nowhere" and "in my head" are good answers too.',
    questions: [
      { ask: 'How do new customers reach you?', why: 'Phone, website, ads, referrals or walk-ins. Each door leaks in its own way.' },
      { ask: 'Where do you track leads and customers?', why: 'A CRM, a spreadsheet, a notebook, or nowhere yet.' },
      { ask: 'Where does your calendar live?', why: 'It shows how many leads turn into booked work.' },
      { ask: 'What phone system do you use, and does it log missed calls?', why: 'Missed calls are the first leak we price.' },
      { ask: 'How do you send invoices and take payments?', why: 'It shows what a customer is worth, and who comes back.' },
      { ask: 'Who replies to new leads, and how fast?', why: 'A rough guess is fine. We check it against the data.' },
      { ask: 'Which of these are you able to share with us?', why: 'View-only access or an export works.' },
    ],
    safety:
      'Please leave passwords out of the form. If we need access, we show you how to give view-only access on the call.',
    videoTitle: 'Watch first: why these questions matter',
  },
  faq: [
    {
      question: 'What happens after I book?',
      answer:
        'You get a confirmation by email with the time of your discovery call. We read your setup answers first, so the call starts with your business and not with introductions. On the call we agree on which records we need. The audit starts once we have them, and your written report follows.',
    },
    {
      question: 'How much does the Revenue Leak Diagnostic cost?',
      answer: `The Revenue Leak Diagnostic costs ${booking.priceLabel}. ${
        isFlatPrice
          ? 'That covers the discovery call, the audit and the written report.'
          : 'The size of your business and the number of systems we review set the exact price, and you see it before you pay.'
      } If you move into a Full Engagement afterward, the fee is credited toward your setup. If you stop after the report, you owe nothing more.`,
    },
    {
      question: 'Is this a free consultation?',
      answer:
        'No. It is a paid audit with a written deliverable. A free call usually ends in a pitch. This ends in a report you own, with the leaks listed, a cost beside each one, and the order we would fix them in. You use it with us, with someone else, or on your own.',
    },
    {
      question: 'What access do you need to run the audit?',
      answer:
        'Usually your lead list or CRM, your calendar, your phone log and your sales records. View-only access or an exported file is enough, and we never ask for your password. If something is missing, we tell you on the call what the audit will not be able to show, so there are no surprises in the report.',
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
