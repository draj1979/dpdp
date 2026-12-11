import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { SERVICES } from "@/lib/content";
import { JsonLd } from "@/components/JsonLd";
import { Disclaimer, FinalCta, IconBox, PageHero, Section } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata = pageMeta({
  title: "DPDP Compliance Services India | Implementation & Automation",
  description: "DPDP implementation services: readiness assessment, data discovery, consent management, privacy engineering, rights management, breach workflows and AI-powered compliance automation.",
  path: "/services",
});

export default function Services() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "DPDP compliance services", itemListElement: SERVICES.map((s, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Service", name: s.title, description: s.summary, provider: { "@type": "Organization", name: SITE.name }, areaServed: "IN" } })) }} />
      <PageHero eyebrow="DPDP compliance services" title="End-to-End DPDP Implementation Services." text="From the first gap assessment to automated, evidence-ready operations. We build the technology and workflows your legal and compliance teams rely on.">
        <Link href="/contact#assessment" className="btn btn-primary">Book a DPDP Readiness Assessment</Link>
      </PageHero>
      <Section>
        <div className="space-y-6">
          {SERVICES.map((s) => (
            <article key={s.id} id={s.id} className="card scroll-mt-24 grid gap-6 !p-8 md:grid-cols-[1fr_1.1fr]">
              <div>
                <div className="flex items-center gap-4"><IconBox icon={s.icon} /><span className="text-sm font-semibold text-slate-400">Service {s.letter}</span></div>
                <h2 className="mt-4 text-2xl font-semibold tracking-tight text-navy-900">{s.title}</h2>
                <p className="mt-2 leading-7 text-slate-600">{s.summary}</p>
              </div>
              <ul className="space-y-2.5 self-center border-t border-line pt-5 text-[0.95rem] text-slate-700 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                {s.points.map((p) => <li key={p} className="flex gap-3"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />{p}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-10"><Disclaimer /></div>
      </Section>
      <FinalCta />
    </>
  );
}
