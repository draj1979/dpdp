// Where an enquiry goes. Every configured destination gets every lead.
//   Boliye      POST {BOLIYE_INTAKE_URL}      bearer BOLIYE_INTAKE_TOKEN       -> a lead in the Boliye business
//   SmartLeads  POST {SMARTLEADS_INTAKE_URL}  bearer SMARTLEADS_INTAKE_TOKEN   -> a lead in the SmartLeads business
//   Webhook     POST {LEAD_WEBHOOK_URL}       optional generic JSON copy (CRM, Zapier, ...)
// The receiving side decides which business owns the lead; this site never sends a business or tenant id.

export type Lead = Record<string, string> & { externalId: string };

/** One place a lead is sent. `run` resolves true when the destination holds the lead (never throws). */
export type Destination = { name: string; run: () => Promise<boolean> };

const line = (label: string, value: string) => (value ? `${label}: ${value}` : "");

/** One readable summary, used as the lead's "interest" / "need" text. Kept under SmartLeads' 1,000-character limit. */
export function summary(l: Record<string, string>): string {
  const head = `${l.kind === "consultation" ? "DPDP consultation" : "DPDP readiness assessment"}: ${l.industry}`;
  const parts = [head, `${l.company} (${l.designation})`, `${l.size} employees`, `Status: ${l.status}`, l.help && `Needs: ${l.help}`, l.message && `Message: ${l.message}`];
  return parts.filter(Boolean).join(" | ").slice(0, 1000);
}

export function configuredDestinations(l: Lead, env: NodeJS.ProcessEnv = process.env): Destination[] {
  const out: Destination[] = [];
  const bearer = (t?: string): Record<string, string> => (t ? { Authorization: `Bearer ${t}` } : {});

  if (env.BOLIYE_INTAKE_URL) {
    out.push(http("boliye", env.BOLIYE_INTAKE_URL, bearer(env.BOLIYE_INTAKE_TOKEN), {
        name: l.name, phone: l.phone, externalId: l.externalId,
        interest: summary(l).slice(0, 300),
        notes: [line("Email", l.email), line("Company", l.company), line("Designation", l.designation), line("Industry", l.industry), line("Company size", l.size),
          line("DPDP status", l.status), line("Help needed", l.help), line("Message", l.message), "Source: DPDP website"].filter(Boolean).join("\n"),
    }));
  }
  if (env.SMARTLEADS_INTAKE_URL) {
    out.push(http("smartleads", env.SMARTLEADS_INTAKE_URL, bearer(env.SMARTLEADS_INTAKE_TOKEN), { name: l.name, phone: l.phone, contact: l.email, need: summary(l), externalId: l.externalId }));
  }
  if (env.LEAD_WEBHOOK_URL) {
    out.push(http("webhook", env.LEAD_WEBHOOK_URL, bearer(env.LEAD_WEBHOOK_SECRET), { ...l, source: "dpdp-website" }));
  }
  return out;
}

export type Delivery = { name: string; ok: boolean };

function http(name: string, url: string, headers: Record<string, string>, body: unknown): Destination {
  return {
    name,
    async run() {
      try {
        const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body), signal: AbortSignal.timeout(8000) });
        return res.ok; // 200 (already stored) and 201 (created) both count
      } catch {
        return false;
      }
    },
  };
}

/** Sends to every destination, trying each failed one once more. The shared externalId makes a repeat harmless. */
export async function deliver(dests: Destination[]): Promise<Delivery[]> {
  return Promise.all(dests.map(async (d) => ({ name: d.name, ok: (await d.run()) || (await d.run()) })));
}
