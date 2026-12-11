"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";
import { HELP_OPTIONS, INDUSTRY_OPTIONS, SIZE_OPTIONS, STATUS_OPTIONS } from "@/lib/content";
import { SITE } from "@/lib/site";
import { validateLead, type LeadErrors } from "@/lib/validate";

type State = "idle" | "submitting" | "success" | "error";

const field = "mt-1.5 w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-[0.95rem] text-ink placeholder:text-slate-400 focus:border-teal-600 aria-[invalid=true]:border-red-500";

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-navy-900">{label}</label>
      {children}
      {error && <p id={`${id}-err`} role="alert" className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}

export function LeadForm({ kind = "assessment" }: { kind?: "assessment" | "consultation" }) {
  const [state, setState] = useState<State>("idle");
  const [errors, setErrors] = useState<LeadErrors>({});
  const [serverMsg, setServerMsg] = useState("");
  const renderedAt = useRef(0);
  useEffect(() => { renderedAt.current = Date.now(); }, []);

  const props = (id: string) => ({ id, name: id, "aria-invalid": errors[id] ? true : undefined, "aria-describedby": errors[id] ? `${id}-err` : undefined });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const values = Object.fromEntries(fd.entries()) as Record<string, string>;
    values.help = fd.getAll("help").join(", ");
    const errs = validateLead(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }
    setState("submitting");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, kind, elapsedMs: Date.now() - renderedAt.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; fieldErrors?: LeadErrors };
      if (res.ok) { setState("success"); return; }
      if (data.fieldErrors) setErrors(data.fieldErrors);
      setServerMsg(data.error ?? "Something went wrong.");
      setState("error");
    } catch {
      setServerMsg("We could not reach the server.");
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div role="status" className="rounded-xl border border-teal-600/30 bg-teal-500/10 p-8 text-center">
        <CheckCircle2 className="mx-auto text-teal-700" size={40} />
        <h3 className="mt-4 text-xl font-semibold text-navy-900">Thank you. We have received your request.</h3>
        <p className="mt-2 text-slate-600">A member of our team will contact you at the business email you provided to schedule your {kind === "assessment" ? "assessment" : "consultation"}.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label={kind === "assessment" ? "DPDP readiness assessment request" : "Consultation request"}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name *" error={errors.name}><input {...props("name")} autoComplete="name" className={field} /></Field>
        <Field id="email" label="Business email *" error={errors.email}><input {...props("email")} type="email" autoComplete="email" className={field} /></Field>
        <Field id="company" label="Company *" error={errors.company}><input {...props("company")} autoComplete="organization" className={field} /></Field>
        <Field id="designation" label="Designation *" error={errors.designation}><input {...props("designation")} autoComplete="organization-title" className={field} /></Field>
        <Field id="industry" label="Industry *" error={errors.industry}>
          <select {...props("industry")} defaultValue="" className={field}><option value="" disabled>Select industry</option>{INDUSTRY_OPTIONS.map((o) => <option key={o}>{o}</option>)}</select>
        </Field>
        <Field id="size" label="Company size (employees) *" error={errors.size}>
          <select {...props("size")} defaultValue="" className={field}><option value="" disabled>Select size</option>{SIZE_OPTIONS.map((o) => <option key={o}>{o}</option>)}</select>
        </Field>
        <Field id="status" label="Current DPDP compliance status *" error={errors.status}>
          <select {...props("status")} defaultValue="" className={field}><option value="" disabled>Select status</option>{STATUS_OPTIONS.map((o) => <option key={o}>{o}</option>)}</select>
        </Field>
        <Field id="phone" label="Contact number *" error={errors.phone}><input {...props("phone")} type="tel" autoComplete="tel" placeholder="+91 98xxx xxxxx" className={field} /></Field>
      </div>

      <fieldset>
        <legend className="text-sm font-medium text-navy-900">Areas where assistance is required</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {HELP_OPTIONS.map((o) => (
            <label key={o} className="flex items-center gap-2.5 text-sm text-slate-700"><input type="checkbox" name="help" value={o} className="h-4 w-4 accent-teal-600" />{o}</label>
          ))}
        </div>
      </fieldset>

      <Field id="message" label="Anything else we should know? (optional)" error={errors.message}>
        <textarea {...props("message")} rows={3} maxLength={1500} className={field} />
      </Field>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
          <input type="checkbox" name="consent" value="yes" id="consent" aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? "consent-err" : undefined} className="mt-1 h-4 w-4 shrink-0 accent-teal-600" />
          <span>I agree that Kartavya Technology may use these details to respond to my request and contact me about it, as described in the <a href="/privacy" className="text-teal-700 underline">Privacy Policy</a>. I can withdraw consent at any time by writing to {SITE.email}. *</span>
        </label>
        {errors.consent && <p id="consent-err" role="alert" className="mt-1 text-sm text-red-600">{errors.consent}</p>}
      </div>

      {state === "error" && (
        <div role="alert" className="flex gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertTriangle size={18} className="mt-0.5 shrink-0" />
          <p>{serverMsg} Please try again, or email us at <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
        </div>
      )}

      <button type="submit" disabled={state === "submitting"} className="btn btn-dark w-full sm:w-auto disabled:opacity-60">
        {state === "submitting" ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : kind === "assessment" ? "Schedule Your Assessment" : "Request a Consultation"}
      </button>
    </form>
  );
}
