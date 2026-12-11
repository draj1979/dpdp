import { NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { configuredDestinations, deliver, type Destination } from "@/lib/destinations";
import { validateLead } from "@/lib/validate";

export const runtime = "nodejs";

// Best-effort limiter. State is per server instance; behind multiple instances or
// serverless, add an edge/WAF rate limit or a shared store for stronger protection.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60_000;
const MAX_HITS = 5;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  return recent.length > MAX_HITS;
}

const FIELDS = ["name", "email", "company", "designation", "industry", "size", "status", "phone", "help", "message", "consent"] as const;

export async function POST(req: Request) {
  // Same-origin only: browsers send Origin on POST.
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host")) {
    return NextResponse.json({ error: "Request not allowed." }, { status: 403 });
  }
  if (Number(req.headers.get("content-length") ?? 0) > 20_000) {
    return NextResponse.json({ error: "Request too large." }, { status: 413 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many submissions. Please try again later." }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Spam traps: filled honeypot or implausibly fast submission. Reply as if it worked so bots learn nothing.
  if (typeof body.website === "string" && body.website.trim() !== "") return NextResponse.json({ ok: true });
  if (typeof body.elapsedMs === "number" && body.elapsedMs < 2500) return NextResponse.json({ ok: true });

  const lead: Record<string, string> = {};
  for (const f of FIELDS) lead[f] = typeof body[f] === "string" ? (body[f] as string).trim().slice(0, 1500) : "";
  const fieldErrors = validateLead(lead);
  if (Object.keys(fieldErrors).length) return NextResponse.json({ error: "Please correct the highlighted fields.", fieldErrors }, { status: 422 });

  const record = { ...lead, kind: body.kind === "consultation" ? "consultation" : "assessment", receivedAt: new Date().toISOString(), externalId: `dpdp-${randomUUID()}` };

  const dests: Destination[] = [...configuredDestinations(record)];
  if (dests.length) {
    const results = await deliver(dests);
    const failed = results.filter((r) => !r.ok).map((r) => r.name);
    // Log which destination failed, never the lead's details.
    if (failed.length) console.error(`[leads] delivery failed for: ${failed.join(", ")}${failed.length < results.length ? " (stored elsewhere)" : ""}`);
    // The visitor is told it worked if at least one destination holds the lead.
    if (failed.length === results.length) return NextResponse.json({ error: "We could not record your request." }, { status: 502 });
    return NextResponse.json({ ok: true });
  }

  // No integration configured. Local development only: keep a file so the flow can be tested end to end.
  if (process.env.NODE_ENV !== "production") {
    const dir = path.join(process.cwd(), ".data");
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, "leads.jsonl"), JSON.stringify(record) + "\n");
    return NextResponse.json({ ok: true });
  }

  // Production without a configured destination: fail loudly rather than pretending the lead was stored.
  console.error("[leads] email and webhook delivery are not configured; enquiry was not stored.");
  return NextResponse.json({ error: "Our enquiry system is temporarily unavailable." }, { status: 503 });
}
