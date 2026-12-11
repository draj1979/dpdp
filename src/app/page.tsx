import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { CAPABILITIES, CHALLENGES, DIFFERENTIATORS, INDUSTRIES, SERVICES } from "@/lib/content";
import { ARTICLES } from "@/lib/articles";
import { HeroVisual } from "@/components/HeroVisual";
import { Process } from "@/components/Process";
import { LeadForm } from "@/components/LeadForm";
import { Disclaimer, FinalCta, IconBox, Section, SectionHead } from "@/components/ui";

export const metadata = pageMeta({
  title: "DPDP Compliance Services India | Implementation Partner",
  description: "Kartavya Technology helps Indian enterprises operationalise the DPDP Act through data governance, consent management, privacy engineering, security controls and AI-powered automation.",
  path: "/",
});

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <div className="relative overflow-hidden bg-navy-900 text-white on-dark">
        <div aria-hidden className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
        <div className="container-x relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="eyebrow eyebrow-dark">Your Technology Partner for DPDP Compliance</p>
            <h1 className="h-display mt-4">Make Your Enterprise DPDP Ready.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">From regulatory requirements to real-world implementation. Kartavya helps enterprises operationalise DPDP compliance through data governance, privacy engineering, security controls and AI-powered automation.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact#assessment" className="btn btn-primary">Book a DPDP Readiness Assessment <ArrowRight size={16} /></Link>
              <Link href="/services" className="btn btn-ghost-dark">Explore Our Services</Link>
            </div>
            <p className="mt-6 max-w-xl text-sm text-slate-400">We work alongside your legal, compliance, information security and IT teams. We are a technology and implementation partner, not a law firm.</p>
          </div>
          <HeroVisual />
        </div>
      </div>

      {/* Regulatory timeline strip */}
      <div className="border-b border-line bg-mist">
        <div className="container-x flex flex-col gap-2 py-4 text-sm text-slate-700 sm:flex-row sm:items-center sm:gap-4">
          <span className="inline-flex items-center gap-2 font-semibold text-navy-900"><ShieldCheck size={16} className="text-teal-700" /> Timeline</span>
          <span>The DPDP Rules, 2025 are being phased in. The main operational obligations on Data Fiduciaries are scheduled to commence on <strong>13 May 2027</strong>. <Link href="/resources/dpdp-rules-2025-explained" className="text-teal-700 underline underline-offset-2">What applies when</Link></span>
        </div>
      </div>

      {/* 2. Challenge */}
      <Section>
        <SectionHead eyebrow="The DPDP compliance challenge" title="DPDP Compliance Is More Than a Privacy Policy." text="Compliance needs coordinated change across technology, processes, people and governance. A policy document alone does not stop a vendor from keeping data too long or make a consent withdrawal reach your CRM." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CHALLENGES.map((c, i) => (
            <div key={c.title} className="card">
              <IconBox icon={c.icon} />
              <p className="mt-5 text-xs font-semibold text-slate-400">0{i + 1}</p>
              <h3 className="mt-1 text-base font-semibold text-navy-900">{c.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{c.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 3. Services */}
      <Section tone="mist">
        <SectionHead eyebrow="Our DPDP compliance services" title="End-to-End DPDP Implementation Services." text="Eight service lines that can be engaged individually or as a single programme." />
        <div className="grid gap-5 md:grid-cols-2">
          {SERVICES.map((s) => (
            <Link key={s.id} href={`/services#${s.id}`} className="card group flex gap-5 transition-shadow hover:shadow-md">
              <IconBox icon={s.icon} />
              <div>
                <h3 className="font-semibold text-navy-900">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">{s.summary}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-teal-700">Details <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* 4. Framework */}
      <Section>
        <SectionHead eyebrow="Our implementation framework" title="A Structured Journey from Assessment to Compliance." text="Six stages that take you from understanding your data to operating and evidencing your controls." />
        <Process />
        <div className="mt-10"><Link href="/approach" className="btn btn-outline">See how each stage works <ArrowRight size={16} /></Link></div>
      </Section>

      {/* 5. Capabilities */}
      <Section tone="navy">
        <SectionHead dark eyebrow="Enterprise technology capabilities" title="Built on Deep Enterprise Technology Expertise." text="DPDP obligations land in your existing systems: CRM, ERP, HRMS, data platforms and cloud. We use these capabilities to implement controls inside that ecosystem instead of asking you to replace it." />
        <div className="grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((c) => (
            <div key={c.title} className="bg-navy-900 p-6">
              <IconBox icon={c.icon} dark />
              <h3 className="mt-5 font-semibold text-white">{c.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">{c.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 6. Industries */}
      <Section>
        <SectionHead eyebrow="Industry solutions" title="DPDP Implementation Across Industries." text="The obligations are common. How they show up in your systems depends on your sector." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((i) => (
            <Link key={i.slug} href={`/industries#${i.slug}`} className="card transition-shadow hover:shadow-md">
              <IconBox icon={i.icon} />
              <h3 className="mt-5 font-semibold text-navy-900">{i.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{i.text}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* 7. Why Kartavya */}
      <Section tone="mist">
        <SectionHead eyebrow="Why Kartavya Technology" title="Enterprise Architecture Expertise. AI-First Implementation." />
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {DIFFERENTIATORS.map((d) => (
            <div key={d.title} className="flex gap-4">
              <IconBox icon={d.icon} />
              <div><h3 className="font-semibold text-navy-900">{d.title}</h3><p className="mt-1.5 text-sm leading-6 text-slate-600">{d.text}</p></div>
            </div>
          ))}
        </div>
        <p className="mt-10 text-sm text-slate-500"><Link href="/why-kartavya" className="text-teal-700 underline underline-offset-2">More on how we work</Link></p>
      </Section>

      {/* 8. Assessment */}
      <Section id="assessment">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">DPDP compliance readiness assessment</p>
            <h2 className="h-section mt-3 text-navy-900">Do You Know Where Your Enterprise Stands on DPDP Compliance?</h2>
            <p className="lead mt-4">Get a structured assessment of your current data practices, technology controls and compliance readiness.</p>
            <ul className="mt-6 space-y-2 text-sm text-slate-700">
              <li>• Gap view against applicable DPDP requirements</li>
              <li>• Systems and data-flow hotspots</li>
              <li>• Prioritised remediation roadmap</li>
            </ul>
            <div className="mt-8"><Disclaimer /></div>
          </div>
          <div className="card !p-7 sm:!p-8"><LeadForm /></div>
        </div>
      </Section>

      {/* 9. Insights */}
      <Section tone="mist">
        <SectionHead eyebrow="Insights and resources" title="Plain-language guidance on the DPDP Act and Rules." text="Reviewed against the Act and the Rules. Each article states its review date and is general information, not legal advice." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {ARTICLES.map((a) => (
            <Link key={a.slug} href={`/resources/${a.slug}`} className="card flex flex-col transition-shadow hover:shadow-md">
              <span className="eyebrow">{a.tag}</span>
              <h3 className="mt-3 font-semibold leading-snug text-navy-900">{a.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{a.description}</p>
              <span className="mt-4 text-xs text-slate-500">{a.readTime}</span>
            </Link>
          ))}
        </div>
        <div className="mt-8"><Link href="/resources" className="btn btn-outline">All resources <ArrowRight size={16} /></Link></div>
      </Section>

      <FinalCta />
    </>
  );
}
