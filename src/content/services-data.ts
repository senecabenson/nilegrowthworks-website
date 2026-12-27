import type { Trade } from '@/content/calculator'

interface Item {
  title: string
  body: string
}

export interface ServiceFaqItem {
  question: string
  answer: string
}

export interface ServicePage {
  slug: string
  vertical: string
  title: string
  metaTitle: string
  metaDescription: string
  h1: string
  h1Accent: string
  eyebrow: string
  intro: string
  /** Preset for the statement, and for every example figure on the page. */
  trade: Trade
  /** {n} and {ticket} come from that preset, so the figures never drift apart. */
  example: string
  leakTitle: string
  leaks: Item[]
  howItWorks: Item[]
  faq: ServiceFaqItem[]
  cta: { label: string; href: string }
}

export const servicePages: ServicePage[] = [
  {
    slug: 'revenue-leak-diagnostic-property-management',
    vertical: 'Property management',
    title: 'Revenue Leak Diagnostic for Property Management',
    metaTitle: 'Property Mgmt Revenue Leak Diagnostic · NILE GrowthWorks',
    metaDescription:
      'Property management revenue leak diagnostic for San Diego owners. A $500 session maps missed placements and slow follow-up costing you money.',
    h1: 'Find the property management revenue leak in San Diego before it costs you another owner.',
    h1Accent: 'before it costs you another owner.',
    eyebrow: 'Property management · Revenue Leak Diagnostic',
    intro:
      "San Diego property managers run into the same problem every month: the property management revenue leak San Diego owners never see coming, because it never shows up on a P&L. It hides in the gap between a signed lease and the follow-up call nobody made, between an interested owner and the email sitting unanswered for two days. NILE GrowthWorks runs a $500 diagnostic built for property management companies doing $500K to $5M a year. In 60 to 90 minutes we map where owner leads go cold, where tenant renewals slip, and what each dropped thread costs every month. You leave with numbers, not guesses.",
    trade: 'Property Management',
    example: '{n} missed owner lead a week at a {ticket} average management value.',
    leakTitle: 'Where does a property management company lose revenue?',
    leaks: [
      {
        title: 'Missed owner leads',
        body:
          "An owner shopping for a new management company writes to two or three of them in the same week. The leak starts at the first unreturned email, before a contract is ever on the table.",
      },
      {
        title: 'Slow first reply',
        body:
          "By hour 48, the owner has toured someone else and formed an opinion. Speed to first contact shapes the deal before a phone call ever happens.",
      },
      {
        title: 'Renewals nobody chased',
        body:
          "With no renewal reminder in place, the lease-end conversation happens late or never. Every avoidable turnover costs a vacancy, a make-ready, and a nervous owner.",
      },
    ],
    howItWorks: [
      {
        title: 'Find the Leak',
        body: 'A 60 to 90 minute live session by video walking your owner acquisition funnel, tenant renewal process, and maintenance request handoffs. We price every gap in dollars, not vibes.',
      },
      {
        title: 'Build the System',
        body: 'If you move into Full Engagement, we wire up owner lead capture, renewal reminders, and maintenance dispatch so the property management team stops chasing paper.',
      },
      {
        title: 'Keep It Running',
        body: 'Monthly reporting on placements, renewals, and response times, so the system keeps performing as your door count grows instead of drifting back to manual work.',
      },
    ],
    faq: [
      {
        question: 'What does a property management revenue leak diagnostic in San Diego find?',
        answer:
          'It finds the exact points where owner leads and tenant renewals stall inside your process, priced in dollars. Most property management companies lose money at owner inquiry response time, tenant renewal follow-up, and maintenance dispatch handoffs. The 60 to 90 minute session maps each gap and hands you a written report showing what it costs every month and what fixing it is worth.',
      },
      {
        question: 'How much does a Revenue Leak Diagnostic cost for a property management company?',
        answer:
          'The diagnostic costs $500 flat, whatever the size of your portfolio. If you move forward into a Full Engagement build afterward, the diagnostic fee is credited toward setup, so the audit never becomes a sunk cost.',
      },
      {
        question: 'Do you work with owner-side, tenant-side, or both parts of property management?',
        answer:
          'Both. Owner acquisition and tenant retention leak revenue in different ways, and most companies only track one of them closely. The diagnostic covers your full funnel: how fast owner leads get a reply, how renewals get scheduled, and how maintenance requests move from tenant to vendor to invoice.',
      },
      {
        question: "What if we're already using property management software?",
        answer:
          "Software alone doesn't stop a leak. Most property management platforms hold the data but don't automate the follow-up, the renewal reminder, or the missed-call response. The diagnostic looks at what your current stack already does well and where a manual step is still quietly costing you owners or tenants.",
      },
      {
        question: 'How long until we see the results of the diagnostic?',
        answer:
          'The session itself is live and runs 60 to 90 minutes. Your written report, with a prioritized fix list and dollar estimates for each fix, follows within about a week. Nothing changes in your business during the diagnostic itself. It is a paid audit, not an implementation.',
      },
    ],
    cta: { label: 'Book the PM Diagnostic', href: '/book' },
  },
  {
    slug: 'revenue-leak-diagnostic-hvac-plumbing',
    vertical: 'HVAC and plumbing',
    title: 'Revenue Leak Diagnostic for HVAC & Plumbing',
    metaTitle: 'HVAC & Plumbing Revenue Leak Diagnostic · NILE GrowthWorks',
    metaDescription:
      'HVAC plumbing missed calls cost San Diego shops real revenue. Our $500 diagnostic maps every leak and hands you a fix list within a week.',
    h1: 'HVAC plumbing missed calls are draining revenue out of your San Diego shop, right now.',
    h1Accent: 'right now.',
    eyebrow: 'HVAC and plumbing · Revenue Leak Diagnostic',
    intro:
      "Every ringing phone your HVAC or plumbing shop doesn't answer is a ticket walking to a competitor. HVAC plumbing missed calls revenue San Diego shops lose adds up fast: a $700 average service call, four missed calls a week, and no system catching any of it. NILE GrowthWorks runs a $500 diagnostic built for HVAC and plumbing operators doing $500K to $5M a year. In 60 to 90 minutes we map missed calls, slow dispatch, and rebooking gaps, and price exactly what each one costs. You leave with a report, not a sales pitch.",
    trade: 'HVAC & Plumbing',
    example: '{n} missed calls a week at a {ticket} average ticket.',
    leakTitle: 'Where does an HVAC or plumbing shop lose revenue?',
    leaks: [
      {
        title: 'Missed calls',
        body:
          "With no missed-call text-back, nothing recovers the job. Emergency HVAC and plumbing calls go to whoever answers first, not the shop letting it ring.",
      },
      {
        title: 'Slow callbacks',
        body:
          "A homeowner with a broken water heater doesn't wait around. Without a reply inside minutes, they book the next name on the search page.",
      },
      {
        title: 'No touch after the job',
        body:
          "The job ends, the invoice gets paid, and nobody asks for a review or books the next maintenance visit. That's repeat revenue and reputation, both left on the table.",
      },
    ],
    howItWorks: [
      {
        title: 'Find the Leak',
        body: 'A 60 to 90 minute live session by video on your call handling, dispatch process, and post-job follow-up. We map every missed call and every skipped rebooking, priced out in dollars.',
      },
      {
        title: 'Build the System',
        body: 'Full Engagement wires up missed-call text-back, speed-to-lead routing, and automated review and rebooking requests, so techs stay on trucks instead of chasing callbacks.',
      },
      {
        title: 'Keep It Running',
        body: 'Monthly reporting on answer rate, response time, and rebooking volume, tuned as call volume shifts with the seasons your HVAC and plumbing business runs on.',
      },
    ],
    faq: [
      {
        question: 'How much revenue do HVAC plumbing missed calls cost a San Diego shop?',
        answer:
          'Take a shop missing four calls a week at a $700 average ticket. The math lands around $12,124 a month in lost revenue, before counting the review and rebooking work skipped after a job. It is an example, not a promise. The diagnostic runs on your real call volume and ticket size instead of a rough industry number, so the figure reflects your shop.',
      },
      {
        question: 'What does the HVAC and plumbing Revenue Leak Diagnostic include?',
        answer:
          'A 60 to 90 minute live session covering call answer rates, dispatch speed, and post-job follow-up, plus a written report with a revenue leak map, a prioritized fix list, and cost estimates for each fix. The price is $500 flat, credited toward setup if you move into a Full Engagement build.',
      },
      {
        question: 'Do you set up missed-call text-back during the diagnostic?',
        answer:
          "No. The diagnostic is a paid audit, not an implementation. It tells you exactly where calls, dispatch, and follow-up leak revenue and what fixing each gap is worth. Missed-call text-back, dispatch automation, and rebooking sequences get built in the Full Engagement tier, after you've seen the numbers.",
      },
      {
        question: 'Is this only for emergency service calls, or does it cover maintenance plans too?',
        answer:
          'It covers both. Emergency HVAC and plumbing calls leak the fastest because response time decides the job, but maintenance plan renewals and seasonal tune-up rebooking leak as much revenue over a year. The diagnostic maps your full customer lifecycle, not the emergency line alone.',
      },
      {
        question: 'What size HVAC or plumbing company is a good fit for this?',
        answer:
          'Shops doing $500K to $5M a year with more than one truck on the road and a phone ringing more often than the owner personally answers. Below this range, a missed call is a rare event you notice. Above it, missed calls become a pattern your team stops seeing because it happens every week.',
      },
    ],
    cta: { label: 'Book the HVAC & Plumbing Diagnostic', href: '/book' },
  },
  {
    slug: 'revenue-leak-diagnostic-med-spa',
    vertical: 'Med spa and aesthetics',
    title: 'Revenue Leak Diagnostic for Med Spa & Aesthetics',
    metaTitle: 'Med Spa Revenue Leak Diagnostic · NILE GrowthWorks',
    metaDescription:
      'Med spa client follow-up automation starts with a $500 diagnostic. See where San Diego med spas lose repeat revenue and how to capture it.',
    h1: 'Med spa client follow-up automation starts with knowing where San Diego spas lose repeat clients.',
    h1Accent: 'where San Diego spas lose repeat clients.',
    eyebrow: 'Med spa and aesthetics · Revenue Leak Diagnostic',
    intro:
      "Most med spas build a loyal client base by accident, one referral at a time, with no system behind it. Med spa client follow-up automation San Diego owners are missing would turn a single Botox or filler visit into a repeat client relationship, but without it, that repeat revenue sits uncaptured. NILE GrowthWorks runs a $500 diagnostic built for med spas and aesthetics practices doing $500K to $5M a year. In 60 to 90 minutes we map every point a client falls out of your rebooking cycle and price what it costs you. You leave with a report, not a product pitch.",
    trade: 'Med Spa',
    example: '{n} missed calls or messages a week at a {ticket} average visit.',
    leakTitle: 'Where does a med spa lose revenue?',
    leaks: [
      {
        title: 'Slow first response',
        body:
          "Someone researching injectables messages two or three practices at once. The first one to respond has the best shot at the consult.",
      },
      {
        title: 'No rebooking reminder',
        body:
          "Clients come back when someone reaches out at the right interval. Without that follow-up, the next visit never gets asked for.",
      },
      {
        title: 'Single visits that stay single',
        body:
          "Most spas sell one service at a time and hope the client rebooks. With no rebooking sequence, membership and package revenue stays flat no matter how good the service is.",
      },
    ],
    howItWorks: [
      {
        title: 'Find the Leak',
        body: 'A 60 to 90 minute live session by video on your inquiry response, consult booking, and post-treatment follow-up. We map exactly where clients fall out of the rebooking cycle.',
      },
      {
        title: 'Build the System',
        body: 'Full Engagement wires up med spa client follow-up automation: treatment interval reminders, review requests, and package or membership upsell sequences, so retention runs without front-desk memory.',
      },
      {
        title: 'Keep It Running',
        body: 'Monthly reporting on rebooking rate, average visits per client, and inquiry response time, adjusted as you add new treatments or providers to the spa.',
      },
    ],
    faq: [
      {
        question: 'What is med spa client follow-up automation, and why does a San Diego spa need it?',
        answer:
          'It is a system reaching out to clients at the right interval after a treatment, so a single Botox, filler, or facial visit turns into a repeat relationship instead of a one-time transaction. San Diego med spas compete on more than technique now, and a great injector alone will not bring a client back on time. A follow-up system does.',
      },
      {
        question: 'How is repeat potential calculated in the diagnostic?',
        answer:
          'We look at your treatment mix, typical retreatment intervals, and current rebooking rate. Then we compare the clients who were due back with the clients who came back. The gap between those two numbers, times your average visit, is the revenue the diagnostic prices out for you.',
      },
      {
        question: 'Does the diagnostic cover HIPAA and compliance concerns for a med spa?',
        answer:
          "Yes, at a process level. We review how client communication and follow-up currently move through your systems and flag where a workflow needs a compliant tool instead of a personal text or spreadsheet. Full HIPAA compliance implementation is scoped separately in Full Engagement, based on what your practice already uses.",
      },
      {
        question: 'We already send a monthly newsletter. Is this enough follow-up?',
        answer:
          "A newsletter reaches everyone the same way on the same day, regardless of when they were last treated. Med spa client follow-up automation works off each client's own treatment date, so a Botox client gets a reminder around month three, not whenever your newsletter happens to go out. That timing difference is most of what drives rebooking.",
      },
      {
        question: 'What size med spa is a good fit for this diagnostic?',
        answer:
          'Practices doing $500K to $5M a year with more than one provider and a client list large enough for front-desk staff to lose track of every retreatment date. Smaller solo practices often manage follow-up by memory fine on their own. Once a spa is booking multiple providers and rooms, memory stops being a system.',
      },
    ],
    cta: { label: 'Book the Med Spa Diagnostic', href: '/book' },
  },
]

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages.find((page) => page.slug === slug)
}
