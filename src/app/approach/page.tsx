import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { Process } from "@/components/Process";
import { Disclaimer, FinalCta, PageHero, Section, SectionHead } from "@/components/ui";

export const metadata = pageMeta({
  title: "Our DPDP Implementation Approach | Discover to Monitor",
  description: "Kartavya's six-stage DPDP implementation framework: discover, assess, architect, implement, automate and monitor, built around your existing enterprise systems.",
  path: "/approach",
});

const DETAIL = [
  { t: "Discover", out: "System and data-source landscape, processing activity register draft, stakeholder map.", w: "Workshops with IT, security, legal and business owners; scanning and interviews to find where personal data lives, including vendors." },
  { t: "Assess", out: "Gap analysis against applicable DPDP requirements, risk-ranked findings.", w: "Map current practices to the Act and Rules as your counsel interprets them, and identify where technology can close each gap." },
  { t: "Architect", out: "Target-state architecture and a phased delivery plan.", w: "Design consent, governance, rights, security and monitoring components that fit your existing CRM, ERP, HRMS and cloud." },
  { t: "Implement", out: "Working integrations, workflows and controls in your environment.", w: "Build and integrate; test with real scenarios such as consent withdrawal, erasure and breach drills." },
  { t: "Automate", out: "AI agents and workflows for requests, evidence and document review, with human approval points.", w: "Automate the repetitive work while keeping people accountable for decisions." },
  { t: "Monitor", out: "Dashboards, periodic reviews and audit-ready evidence.", w: "Keep controls effective as systems, vendors and regulations change." },
];

export default function Approach() {
  return (
    <>
      <PageHero eyebrow="Our approach" title="A Structured Journey from Assessment to Compliance." text="A six-stage framework that turns regulatory requirements into working technology, with legal interpretation staying with your counsel." />
      <Section><Process /></Section>
      <Section tone="mist">
        <SectionHead title="What happens in each stage" />
        <div className="grid gap-5 md:grid-cols-2">
          {DETAIL.map((d, i) => (
            <div key={d.t} className="card">
              <p className="text-xs font-semibold text-slate-400">Stage {i + 1}</p>
              <h3 className="mt-1 text-lg font-semibold text-navy-900">{d.t}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600"><strong className="text-navy-900">Activities.</strong> {d.w}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600"><strong className="text-navy-900">Outputs.</strong> {d.out}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section>
        <SectionHead title="How we work with your teams" />
        <div className="grid gap-8 md:grid-cols-3">
          {[
            ["Alongside legal and compliance", "Your counsel decides how the law applies to you. We translate those decisions into systems, workflows and evidence."],
            ["Inside your existing stack", "We integrate with the applications and data platforms you already run, instead of adding a parallel system."],
            ["Phased and measurable", "Prioritised by risk and by the dates that matter, with a clear owner and metric for each control."],
          ].map(([h, p]) => <div key={h}><h3 className="font-semibold text-navy-900">{h}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{p}</p></div>)}
        </div>
        <div className="mt-10 space-y-6"><Disclaimer /><Link href="/contact#assessment" className="btn btn-dark">Start with a readiness assessment</Link></div>
      </Section>
      <FinalCta />
    </>
  );
}
