import { pageMeta } from "@/lib/seo";
import { DIFFERENTIATORS, CAPABILITIES } from "@/lib/content";
import { Disclaimer, FinalCta, IconBox, PageHero, Section, SectionHead } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata = pageMeta({
  title: "Why Kartavya Technology | DPDP Implementation Partner",
  description: "Enterprise architecture expertise and AI-first implementation for DPDP compliance: integration with CRM, ERP, HRMS and cloud, delivered as working technology.",
  path: "/why-kartavya",
});

export default function Why() {
  return (
    <>
      <PageHero eyebrow="Why Kartavya" title="Enterprise Architecture Expertise. AI-First Implementation." text="We are a technology partner that builds the systems behind compliance, and we say plainly where legal advice, not technology, is what you need." />
      <Section>
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {DIFFERENTIATORS.map((d) => (
            <div key={d.title}><IconBox icon={d.icon} /><h2 className="mt-4 text-lg font-semibold text-navy-900">{d.title}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{d.text}</p></div>
          ))}
        </div>
      </Section>
      <Section tone="mist">
        <SectionHead eyebrow="Technology foundation" title="Capabilities we bring to DPDP programmes" />
        <ul className="grid gap-3 sm:grid-cols-2">
          {CAPABILITIES.map((c) => <li key={c.title} className="card !p-4 text-sm"><strong className="text-navy-900">{c.title}.</strong> <span className="text-slate-600">{c.text}</span></li>)}
        </ul>
      </Section>
      <Section>
        <SectionHead eyebrow="Platforms we build on" title="Technology we work with" text="Kartavya builds AI products and automation on platforms including Anthropic and OpenAI models, Meta's WhatsApp Business Platform, AWS and Google Cloud, as described on kartavyatech.com. These are technology platforms we use; they are not certifications or endorsements of DPDP services." />
        <div className="grid gap-8 md:grid-cols-2">
          <div className="card">
            <h3 className="font-semibold text-navy-900">About the company</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">Kartavya Technology is the trade name of {SITE.legalName}, based in Bengaluru, India. Our work to date is in AI-led automation products across voice, WhatsApp, education and compliance. Our founder, Dharam Tiwari, is an AI architect with experience across enterprise technology programmes.</p>
          </div>
          <div className="card">
            <h3 className="font-semibold text-navy-900">What we do not claim</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">We do not issue DPDP certifications, we do not guarantee compliance, and we do not provide legal opinions. Client references and case studies will be published here when clients have agreed to be named.</p>
          </div>
        </div>
        <div className="mt-8"><Disclaimer /></div>
      </Section>
      <FinalCta />
    </>
  );
}
