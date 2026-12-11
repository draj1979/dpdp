import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import type { ReactNode } from "react";
import { DISCLAIMER } from "@/lib/site";

export function Section({ children, tone = "white", id, className = "" }: { children: ReactNode; tone?: "white" | "mist" | "navy"; id?: string; className?: string }) {
  const bg = tone === "navy" ? "bg-navy-900 text-white on-dark" : tone === "mist" ? "bg-mist" : "bg-white";
  return <section id={id} className={`${bg} py-20 sm:py-24 ${className}`}><div className="container-x">{children}</div></section>;
}

export function SectionHead({ eyebrow, title, text, dark = false, center = false }: { eyebrow?: string; title: string; text?: string; dark?: boolean; center?: boolean }) {
  return (
    <div className={`mb-12 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className={`eyebrow ${dark ? "eyebrow-dark" : ""}`}>{eyebrow}</p>}
      <h2 className={`h-section mt-3 ${dark ? "text-white" : "text-navy-900"}`}>{title}</h2>
      {text && <p className={`lead mt-4 ${dark ? "!text-slate-300" : ""}`}>{text}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, text, children }: { eyebrow: string; title: string; text: string; children?: ReactNode }) {
  return (
    <div className="relative overflow-hidden bg-navy-900 text-white">
      <div aria-hidden className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
      <div className="container-x relative py-20 sm:py-24">
        <p className="eyebrow eyebrow-dark">{eyebrow}</p>
        <h1 className="h-display mt-4 max-w-3xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{text}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </div>
  );
}

export function IconBox({ icon: Icon, dark = false }: { icon: React.ComponentType<{ size?: number; strokeWidth?: number }>; dark?: boolean }) {
  return (
    <span className={`grid h-11 w-11 place-items-center rounded-lg ${dark ? "bg-white/10 text-teal-400" : "bg-navy-900 text-teal-400"}`}>
      <Icon size={22} strokeWidth={1.75} />
    </span>
  );
}

export function Disclaimer() {
  return (
    <aside className="flex gap-3 rounded-lg border border-line bg-mist p-4 text-sm leading-6 text-slate-600" aria-label="Regulatory disclaimer">
      <Info size={18} className="mt-1 shrink-0 text-teal-700" />
      <p><strong className="text-navy-900">Regulatory disclaimer.</strong> {DISCLAIMER}</p>
    </aside>
  );
}

export function FinalCta({ title = "Turn DPDP Compliance into an Operational Capability.", text = "Let's build a privacy-ready, secure and AI-enabled enterprise.", cta = "Talk to Our DPDP Experts" }: { title?: string; text?: string; cta?: string }) {
  return (
    <section className="bg-navy-950 py-20 text-white on-dark">
      <div className="container-x text-center">
        <h2 className="h-section mx-auto max-w-3xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">{text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="btn btn-primary">{cta} <ArrowRight size={16} /></Link>
          <Link href="/contact#assessment" className="btn btn-ghost-dark">Book a DPDP Readiness Assessment</Link>
        </div>
      </div>
    </section>
  );
}
