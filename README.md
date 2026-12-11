# Kartavya Technology – DPDP Compliance Services Website

Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + Lucide icons. No paid dependencies.

## Run
```bash
npm install
npm run dev          # http://localhost:3000
npm run lint && npm run typecheck && npm run build
npm start
```

## Lead handling (`src/app/api/leads/route.ts`)
The site has no existing backend, so delivery is an explicit integration point:
- Set `LEAD_WEBHOOK_URL` (and optionally `LEAD_WEBHOOK_SECRET`, sent as a Bearer token) on the server. Each validated lead is POSTed as JSON to it (CRM, Zapier/Make, internal API).
- **Production without `LEAD_WEBHOOK_URL` returns 503** and the form shows an error with the email fallback. Leads are never silently dropped.
- Development without a webhook writes to `.data/leads.jsonl` (git-ignored).
- Spam controls: honeypot field, minimum fill time, same-origin check, payload size cap, per-IP rate limit (in-memory, per instance: add a WAF/edge limit if you run several instances), server-side validation shared with the client.

## Deploy
Any Node host or Vercel: set `NEXT_PUBLIC_SITE_URL` and `LEAD_WEBHOOK_URL`, run `npm run build`, then `npm start` (or import into Vercel).

## Content to maintain
- `src/lib/content.ts`: services, industries, capabilities.
- `src/lib/articles.ts`: article text. Regulatory statements reflect the DPDP Act 2023 and Rules 2025 as reviewed in December 2026; re-verify against the official Gazette text and update `regReviewed` in `src/lib/site.ts`.
- `src/lib/site.ts`: contact details, disclaimer.
