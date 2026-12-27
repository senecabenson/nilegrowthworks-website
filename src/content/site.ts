/** Shown as "Updated" on each page and used in the sitemap. Change it when the words change. */
export const SITE_UPDATED = '2026-12-26'

export const siteContent = {
  organization: {
    name: 'NILE GrowthWorks',
    legalName: 'Next In Line Enterprises',
    founder: 'Seneca Benson',
    email: 'hello@nilegrowthworks.com',
    addressLocality: 'San Diego',
    addressRegion: 'CA',
    areaServed: ['San Diego County', 'California'],
    sameAs: [] as string[],
    telephone: '',
    description:
      'NILE GrowthWorks is a revenue operations and automation firm in San Diego. We find where revenue leaks through missed calls, slow follow-up, and absent automation, then build the systems that stop it, for service businesses doing $500K to $5M a year.',
  },

  nav: {
    links: [
      { label: 'Services', href: '/services' },
      { label: 'Blog', href: '/blog' },
      { label: 'About', href: '/about' },
    ],
    cta: { label: 'Start a Diagnostic', short: 'Book', href: '/book' },
  },

  hero: {
    label: 'Revenue operations and automation · San Diego, CA',
    title: 'Find where your service business is leaking revenue.',
    titleAccent: 'Then build it so it runs.',
    lede: 'NILE GrowthWorks is a revenue operations and automation firm in San Diego. We find where revenue leaks through missed calls, slow follow-up, and absent automation, then build the systems that stop it.',
    primaryCta: { label: 'Book the Diagnostic · $500', href: '/book' },
    secondaryCta: { label: 'See all three ways to work with us', href: '#rates' },
  },

  leaks: {
    label: 'The three lines on your statement',
    title: 'Where does a service business lose revenue?',
    lede: "In three places, and none of them show up on a P&L. A call nobody answered. A reply that came too late. A customer nobody followed up with. Revenue doesn't vanish. It leaks.",
    lines: [
      {
        title: 'Missed calls',
        body: "Phone rings. Nobody answers. The lead calls the next shop on the list. A missed call that gets a text back in two minutes is still a lead. One that doesn't is gone.",
        aside: 'How we figure it: average ticket × missed calls a week × 4.33 weeks.',
      },
      {
        title: 'Slow follow-up',
        body: '48 hours to respond. By then the buyer has talked to someone else. The follow-up has to go out whether or not your best person is in the office.',
        aside: 'How we figure it: a share of line 1 that grows with your reply time, up to 48 hours.',
      },
      {
        title: 'No repeat follow-up',
        body: 'One-time customer. Never heard from again. No rebooking, no review ask, no check-in. Revenue that was already in the door walks back out.',
        aside: 'How we figure it: average ticket × your repeat rate × a share of the same missed volume.',
      },
    ],
  },

  /** Proof we stand behind without anyone else's sign-off. */
  receipts: [
    {
      source: 'The Capture Corner',
      what: 'Lead and booking flow',
      big: 'Built in house',
      note: 'For the San Diego photo booth company Seneca co-owns. It qualifies new leads and gets them booked.',
      status: 'Delivered',
    },
    {
      source: 'Prior enterprise role',
      what: 'CRM accounts re-mapped',
      big: '8,055 → 3,515',
      note: 'Onto verified main accounts. 2,714 hours of cleanup moved off sellers.',
      status: 'Delivered',
    },
    {
      source: 'Both sides of the work',
      what: 'Time with customers and teams',
      big: '10 years',
      note: 'Seven on the phone in customer service. Three inside a corporate program office.',
      status: 'PMP certified',
    },
    {
      source: 'Client Admin Autopilot',
      what: 'Automations running',
      big: '5',
      note: 'Built for a San Diego birth educator running her whole client pipeline by hand.',
      status: 'In pilot now',
    },
  ],

  report: [
    'Revenue leak map',
    'Missed-call and follow-up loss calculation',
    'Lifecycle and retention gap analysis',
    'Tech stack review and consolidation notes',
    'Prioritized fix list with cost estimates',
    'ROI projection for each fix',
  ],

  timeline: [
    {
      when: 'Day 1',
      title: 'Find the leak',
      body: 'A 60 to 90 minute live session by video. Every manual handoff, every dropped thread, on the table.',
    },
    {
      when: 'About 1 week',
      title: 'Read the report',
      body: 'We audit your numbers and write it up: a prioritized fix list with cost estimates and an ROI projection for each fix.',
    },
    {
      when: '4 to 6 weeks',
      title: 'Build the system',
      body: 'Automations wired to your workflow, lifecycle maps, team training. Full Engagement only.',
    },
    {
      when: 'Every month',
      title: 'Keep it running',
      body: "Reporting and optimization. We don't hand you a tool and vanish. We stay.",
    },
  ],

  homeFaq: [
    {
      question: 'What is revenue operations?',
      answer:
        'Revenue operations is everything that happens after the first conversation. How a lead gets tracked. Whether a missed call gets a text back. Whether a new customer gets a follow-up. Most service businesses run this on memory. That works until volume picks up or a team member leaves.',
    },
    {
      question: 'What is a Revenue Leak Diagnostic?',
      answer:
        "It's a paid audit of how revenue moves through your business, from first inquiry to repeat customer. You get a 60 to 90 minute live working session by video, an audit of your real numbers, and a written report that shows where money leaks out and what to fix first.",
    },
    {
      question: 'How much does it cost?',
      answer:
        'The diagnostic is $500 flat, paid when you book. Full Engagement runs $5,000 setup plus $2,000 a month. Custom Build is scoped and priced per project after a working session.',
    },
    {
      question: 'Who is this for?',
      answer:
        'Service businesses doing $500K to $5M a year who suspect revenue is leaking but need the numbers before they commit to fixing it. The diagnostic works for any lead-and-follow-up business.',
    },
    {
      question: 'Do you generate leads?',
      answer:
        "No. We don't generate leads. We make sure every lead, customer, and dollar already in the door gets handled, followed up on, and retained. Systematically.",
    },
    {
      question: 'Does automation replace my team?',
      answer:
        "No. Automation doesn't replace the relationship. It makes sure the relationship doesn't die because someone was busy. Your team focuses on serving customers. The systems handle the rest.",
    },
  ],

  services: {
    tiers: [
      {
        name: 'Revenue Leak Diagnostic',
        tier: 'Start here',
        price: '$500 flat',
        blurb:
          'A 60 to 90 minute live working session by video, an audit of your real numbers, and a written report showing where revenue leaks and what it costs. The fee is credited toward setup if you move forward.',
        rate: {
          get: 'Live session, an audit of your numbers, and a written revenue leak report.',
          timeline: '1 session. Report in about a week.',
          price: '$500 flat',
          priceNote: 'Credited to Full Engagement',
          notFor: 'Teams under $500K, or anyone looking for a free consultation.',
        },
        description: [
          'A paid, structured audit of how revenue moves through your business, from first inquiry to repeat customer. We map every manual handoff, every dropped thread, and every place a dollar walks out the door unnoticed.',
          "You leave with a written report, a prioritized fix list with cost estimates, and an ROI projection for each fix. If you move forward on Full Engagement, the fee is credited toward setup. If you don't, you still own the playbook.",
        ],
        bullets: [
          '60 to 90 minute live session by video',
          'Written report with revenue leak map',
          'Prioritized fix list with cost estimates',
          'ROI projection for each fix',
          'Missed-call and follow-up loss calculation',
          'Lifecycle and retention gap analysis',
          'Tech stack review and consolidation notes',
          'Fee credited toward Full Engagement setup',
        ],
        bestFor:
          'Service businesses doing $500K to $5M that suspect revenue is leaking but need numbers before they commit to fixing it.',
        notFor:
          'Teams under $500K, pre-revenue startups, or anyone looking for a free consultation. This is a paid deliverable.',
        cta: { label: 'Book a Diagnostic', href: '/book' },
      },
      {
        name: 'Full Engagement',
        tier: 'Tier 2',
        price: '$5,000 setup plus $2,000 a month',
        blurb:
          'A fully configured ops stack built on NILE infrastructure: lead capture, follow-up automation, lifecycle mapping, team training, and ongoing monthly optimization plus reporting. Your team focuses on serving customers. The systems handle the rest.',
        rate: {
          get: 'Ops stack, automations, lifecycle map, team training. Then we stay and keep it running.',
          timeline: '4 to 6 weeks to launch.',
          price: '$5,000 setup',
          priceNote: 'plus $2,000 a month',
          notFor: 'Teams unwilling to migrate a CRM. See Custom Build.',
        },
        description: [
          'The fix, built and handed back to you running. A fully configured ops stack built on NILE infrastructure, automations wired to your workflow, lifecycle maps drawn from your real customer journey, and your team trained on how to run it.',
          "Then we stay. The monthly retainer covers optimization, reporting, and changes as your business changes. You don't get handed a tool and left to figure it out. That's how systems die. We keep it running.",
        ],
        bullets: [
          'Fully configured ops stack on NILE infrastructure',
          'CRM setup and pipeline configuration',
          'Automated lead capture and follow-up sequences',
          'Missed-call text-back and speed-to-lead flows',
          'Lifecycle mapping for your customer journey',
          'Custom workflow automation',
          'Team training and onboarding',
          'Monthly optimization and reporting',
        ],
        bestFor:
          'Operators who ran the diagnostic, saw the number, and want the systems built, trained, and maintained without hiring a full ops team.',
        notFor:
          'Businesses committed to keeping everything inside their existing stack, or teams unwilling to migrate a CRM. See Custom Build.',
        cta: { label: 'Ask about Full Engagement', href: '/contact?about=full-engagement' },
      },
      {
        name: 'Custom Build',
        tier: 'Tier 3',
        price: 'Priced per project',
        blurb:
          'Automation work built within your existing tech stack. For businesses that need specific workflows without full NILE infrastructure. Scoped and priced per project.',
        rate: {
          get: 'Custom automation built inside the CRM and tools you already run.',
          timeline: 'Scoped per project.',
          price: 'Custom',
          priceNote: 'Priced after a working session',
          notFor: 'Teams without an existing CRM, or anyone who wants ongoing managed operations.',
        },
        description: [
          "For businesses that already run on tools they trust and don't want to migrate. We build inside your stack (HubSpot, Salesforce, Pipedrive, Monday, or whatever you're on) and wire up the specific workflows you need.",
          "Scoped and priced per project after a working session. You own the build, the documentation, and the handoff. No retainer required, though we're available for ongoing work if it makes sense.",
        ],
        bullets: [
          'Works within your existing CRM and tools',
          'Custom automation workflows',
          'Integrations with current systems',
          'Per-project scoping and pricing',
          'Documentation and handoff included',
        ],
        bestFor:
          "Established operators with a CRM they're keeping, who need specific automations built right rather than a full platform swap.",
        notFor:
          'Teams without an existing CRM, or anyone looking for ongoing managed operations. Full Engagement is the better fit.',
        cta: { label: 'Scope a Custom Build', href: '/contact?about=custom-build' },
      },
    ],
    faq: [
      {
        question: 'What is a Revenue Leak Diagnostic?',
        answer:
          "It's a paid audit of how revenue moves through your business, from first inquiry to repeat customer. You get a 60 to 90 minute live session by video and a written report mapping every manual handoff, every dropped thread, and where money leaks out. It's a deliverable, not a free sales call.",
      },
      {
        question: 'How long does it take?',
        answer:
          'The session runs 60 to 90 minutes, live by video. Your written report follows in about a week. If you move into Full Engagement after that, the build takes 4 to 6 weeks to launch and go live.',
      },
      {
        question: 'How much does it cost?',
        answer:
          'The diagnostic costs $500 flat, paid when you book. Full Engagement runs $5,000 setup plus $2,000 a month. Custom Build is scoped and priced per project after a working session. If you move forward on Full Engagement, the diagnostic fee gets credited toward setup.',
      },
      {
        question: 'Who is this for?',
        answer:
          'Service businesses doing $500K to $5M a year who suspect revenue is leaking but need the numbers before they commit to fixing it. Property management, HVAC and plumbing, and med spa are our core trades, but the diagnostic works for any lead-and-follow-up business.',
      },
    ],
  },

  about: {
    values: [
      { name: 'Humility Over Ego', description: 'Students first. Lead with questions, not answers.' },
      { name: 'Purpose Over Presence', description: 'Show up with intention, not just attendance.' },
      { name: 'Systems Over Heroics', description: "Build so teams can breathe. If it depends on one person, it's broken." },
      { name: 'Honesty Over Comfort', description: "Say what clients need to hear, not what they want to hear." },
      { name: 'Progress Over Perfection', description: 'Done and running beats planned and sitting.' },
    ],
    founderStory: {
      pullQuote: 'Early growth does not stall because the idea is wrong. It stalls because there is no system underneath it.',
      paragraphs: [
        "I'll be honest, I don't have all the answers. But I've learned that the best solutions come from bringing the right people together and listening to what they have to say.",
        "Ten years, two different worlds. Seven years on the phone in customer service, listening to customers explain what wasn't working. Three more inside a corporate program-management office, working with teams to figure out how to fix it. The real progress, I learned, happens when someone translates between those worlds.",
        "Then I co-founded The Capture Corner, a San Diego photo booth company. Wearing the revenue-ops hat meant building the system myself: a lead qualification and booking flow, so a new lead doesn't wait for whoever has a free minute. That's when it clicked. Most service businesses aren't losing because the idea is wrong. They're losing because there's no system underneath the idea.",
        "NILE GrowthWorks is that system, built for operators like the ones I worked for: service businesses doing $500K to $5M who know something is leaking but don't have the time or the stack to stop it. We don't generate leads. We make sure every lead, customer, and dollar already in the door gets handled, followed up on, and retained. Systematically.",
      ],
    },
    partnership: {
      label: 'How we work with clients',
      title: 'Four principles, not a pitch deck.',
      paragraphs: [
        { lead: 'Grounded, not arrogant.', body: 'We know our craft, but we never talk down to anyone. The tone is "I\'ve seen this problem before, and here\'s what\'s worked." Not "let me tell you what you\'re doing wrong."' },
        { lead: 'Real, not polished.', body: 'We don\'t hide behind jargon. If something is broken, we say it\'s broken. If something is working, we celebrate it. You should read our materials and think "this is a real person," not "this was written by a committee."' },
        { lead: 'Direct, not cold.', body: 'We get to the point. We don\'t waste your time. But direct doesn\'t mean harsh. It means we respect you enough to be clear.' },
        { lead: 'Warm, not soft.', body: 'We care about the people we work with. We use humor where it fits. But warmth doesn\'t mean we avoid hard truths. It means we deliver them like someone who actually gives a damn about your outcome.' },
      ],
    },
  },

  clientAdminAutopilot: {
    hero: {
      label: 'For service businesses losing money to the gaps',
      title: 'Client Admin Autopilot',
      subhead: 'Stop running your whole client pipeline out of your head.',
      promise: 'From new inquiry to signed waiver to paid invoice, without you chasing anyone. Running in about two weeks.',
    },
    forYou: {
      label: 'Who this is for',
      title: 'Who is this for?',
      body: "You, if you run a service business and things slip. A no-show nobody followed up on. A waiver that never got signed. An invoice you forgot to chase. Client Admin Autopilot closes those gaps for you, live in about two weeks, so the money already in your pipeline stops leaking out.",
    },
    whatItDoes: {
      label: 'What it does',
      title: 'What do the five automations do?',
      steps: [
        {
          title: 'New client intake',
          body: 'They fill your form and get a branded confirmation on the spot. Their info lands in your pipeline sheet. You type nothing.',
        },
        {
          title: 'Payment reminders',
          body: 'Every morning it checks who owes and sends the nudge for you. No more awkward chasing.',
        },
        {
          title: 'Signed paperwork tracking',
          body: "Client signs the waiver, your sheet updates, you get a heads-up. You always know who's signed.",
        },
        {
          title: 'Payment logging',
          body: 'A Venmo payment comes in, it gets matched to the client and logged. The money trail keeps itself.',
        },
        {
          title: 'End-of-day rollup',
          body: 'One email at 6pm: who came in, who signed, who paid. Close the laptop knowing nothing slipped.',
        },
      ],
    },
    included: {
      label: "What's included",
      title: 'What do you get?',
      items: [
        'A 1-1 mapping session to walk your current flow: intake, paperwork, payments.',
        'The 5-automation system, built for you and wired to your forms, email, and a clean pipeline sheet.',
        'A live test run with you watching before anything touches a real client.',
        'A plain-language cheat sheet so you own it after I leave.',
      ],
    },
    receipt: {
      label: 'The receipt',
      quote: "I built this for a San Diego birth educator running her whole client pipeline by hand. It's in pilot with her now. Everything lands in a spreadsheet you already know how to read.",
      attribution: 'In pilot now',
    },
    howItWorks: {
      label: 'How it works',
      title: 'How does it work?',
      body: "One 20-minute call. You talk, I map. If it's a fit, I build. If it's not, you leave with a clear picture of your own flow. More than fair.",
    },
    price: {
      label: 'Founding rate · first 3',
      amount: '$1,500 flat',
      optional: 'Optional $49/mo and I keep it running. Pay in full, or split it into two.',
      cta: { label: 'Get Client Admin Autopilot', href: '/contact?about=client-admin-autopilot' },
    },
    tagline: 'Build it so it runs.',
  },

  finalCta: {
    label: 'Book it',
    title: "Let's find where your revenue is leaking.",
    body: '$500 flat. A 60 to 90 minute live session by video. A written report in about a week. Credited toward setup if you move forward.',
  },

  footer: {
    tagline: 'Build it so it runs.',
    about:
      'NILE GrowthWorks is Next In Line Enterprises. Revenue operations and automation for service businesses in San Diego County and across California.',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Services', href: '/services' },
      { label: 'Book', href: '/book' },
      { label: 'Blog', href: '/blog' },
      { label: 'About', href: '/about' },
    ],
    location: 'San Diego, CA',
    copyright: `© ${new Date().getFullYear()} NILE GrowthWorks. All rights reserved.`,
  },
} as const
