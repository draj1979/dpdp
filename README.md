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
Every validated enquiry is sent to **every configured destination**: Boliye (voice AI), SmartLeads (WhatsApp AI) and an optional webhook. Each failed destination is retried once; the visitor sees success if at least one holds the lead, and a failure is logged by destination name only. Boliye and SmartLeads each need their own intake settings; see `.env.example` and `src/lib/destinations.ts`.
- Set `BOLIYE_INTAKE_URL`/`BOLIYE_INTAKE_TOKEN` and `SMARTLEADS_INTAKE_URL`/`SMARTLEADS_INTAKE_TOKEN`. `LEAD_WEBHOOK_URL` (and optionally `LEAD_WEBHOOK_SECRET`, sent as a Bearer token) can deliver an extra JSON copy to a CRM or integration.
- Production with no destination configured returns 503; leads are never silently dropped.
- Development without email or a webhook writes to `.data/leads.jsonl` (git-ignored).
- Spam controls: honeypot field, minimum fill time, same-origin check, payload size cap, per-IP rate limit (in-memory, per instance: add a WAF/edge limit if you run several instances), server-side validation shared with the client.

## Deploy
Any Node host or Vercel: set `NEXT_PUBLIC_SITE_URL` and the lead destinations above, run `npm run build`, then `npm start` (or import into Vercel).

## Content to maintain
- `src/lib/content.ts`: services, industries, capabilities.
- `src/lib/articles.ts`: article text. Regulatory statements reflect the DPDP Act 2023 and Rules 2025 as reviewed in December 2026; re-verify against the official Gazette text and update `regReviewed` in `src/lib/site.ts`.
- `src/lib/site.ts`: contact details, disclaimer.
