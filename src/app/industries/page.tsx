import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { INDUSTRIES } from "@/lib/content";
import { Disclaimer, FinalCta, IconBox, PageHero, Section } from "@/components/ui";

export const metadata = pageMeta({
  title: "DPDP Compliance for Industries | BFSI, Healthcare, EdTech, SaaS",
  description: "DPDP implementation for financial services, healthcare, education, e-commerce, SaaS and telecommunications: sector-specific data, consent and security considerations.",
  path: "/industries",
});

export default function Industries() {
  return (
    <>
      <PageHero eyebrow="Industries" title="DPDP Implementation Across Industries." text="The same Act applies across sectors, but data, systems and parallel regulation differ. We start from how your industry actually processes personal data." />
      <Section>
        <div className="space-y-6">
          {INDUSTRIES.map((i) => (
            <article key={i.slug} id={i.slug} className="card scroll-mt-24 grid gap-6 !p-8 md:grid-cols-[1fr_1.1fr]">
              <div>
                <IconBox icon={i.icon} />
                <h2 className="mt-4 text-2xl font-semibold tracking-tight text-navy-900">{i.title}</h2>
                <p className="mt-2 leading-7 text-slate-600">{i.text}</p>
              </div>
              <div className="border-t border-line pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                <h3 className="text-sm font-semibold text-navy-900">Typical considerations</h3>
                <ul className="mt-3 space-y-2.5 text-[0.95rem] text-slate-700">
                  {i.considerations.map((c) => <li key={c} className="flex gap-3"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />{c}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm text-slate-600">Other sectors, including pharma, logistics, travel and media, follow the same approach. <Link href="/contact" className="text-teal-700 underline">Tell us about yours.</Link></p>
        <div className="mt-8"><Disclaimer /></div>
      </Section>
      <FinalCta />
    </>
  );
}
