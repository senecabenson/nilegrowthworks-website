# NILE GrowthWorks Website

Marketing site for NILE GrowthWorks, built with Next.js 14 App Router and Tailwind CSS.

## Where things live

- `src/content/` holds every word, price and preset. Start there for copy changes.
- `src/content/booking.ts` holds the booking price, link and refund rules.
- `src/components/site/` holds the shared page pieces. `src/app/globals.css` holds the light and dark tokens.
- Vercel previews switch booking and the contact form off. To see that locally: `SITE_PREVIEW=1 npm run build && npm start`

## E2E Testing

The test suite uses [Stagehand](https://github.com/browserbasehq/stagehand) (AI-driven Playwright wrapper) for end-to-end verification.

**Prerequisite:** `ANTHROPIC_API_KEY` must be set before running e2e tests. Stagehand uses it for AI-driven selector resolution.

```bash
export ANTHROPIC_API_KEY=your-key-here
npm run test:e2e
# or headed (opens browser window):
HEADLESS=false npm run test:e2e
```

Screenshots are saved to `tests/e2e/screenshots/` (gitignored).

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
