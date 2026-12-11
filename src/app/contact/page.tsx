import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { LeadForm } from "@/components/LeadForm";
import { Disclaimer, PageHero, Section } from "@/components/ui";

export const metadata = pageMeta({
  title: "Book a DPDP Readiness Assessment | Contact Kartavya",
  description: "Book a DPDP readiness assessment or request a consultation with Kartavya Technology's DPDP implementation team.",
  path: "/contact",
});

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Book a DPDP Readiness Assessment." text="Tell us about your organisation and where you need help. We will respond to your business email to schedule a structured assessment or consultation." />
      <Section id="assessment" className="scroll-mt-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="card !p-7 sm:!p-8">
            <h2 className="text-xl font-semibold text-navy-900">Schedule your assessment</h2>
            <p className="mb-6 mt-1 text-sm text-slate-600">Fields marked * are required. For a general consultation, use the same form and mention it in the message.</p>
            <LeadForm />
          </div>
          <aside className="space-y-6">
            <div className="card">
              <h2 className="font-semibold text-navy-900">Reach us directly</h2>
              <ul className="mt-4 space-y-4 text-sm text-slate-700">
                <li className="flex gap-3"><Mail size={18} className="shrink-0 text-teal-700" /><a href={`mailto:${SITE.email}`} className="underline underline-offset-2">{SITE.email}</a></li>
                <li className="flex gap-3"><Phone size={18} className="shrink-0 text-teal-700" /><a href={`tel:${SITE.phone}`} className="underline underline-offset-2">{SITE.phone}</a></li>
                <li className="flex gap-3"><MessageCircle size={18} className="shrink-0 text-teal-700" /><a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">WhatsApp</a></li>
                <li className="flex gap-3"><MapPin size={18} className="shrink-0 text-teal-700" /><span>{SITE.office}</span></li>
              </ul>
            </div>
            <div className="card">
              <h2 className="font-semibold text-navy-900">What happens next</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-600">
                <li>We review your request and reply by email.</li>
                <li>A short call to scope systems, industry and goals.</li>
                <li>We agree the assessment plan and timeline.</li>
              </ol>
            </div>
            <Disclaimer />
          </aside>
        </div>
      </Section>
    </>
  );
}
