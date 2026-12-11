import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { DISCLAIMER, NAV, SITE } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo dark />
          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">Your technology partner for DPDP compliance: data governance, privacy engineering, security controls and AI-powered automation.</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-white">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV.map((n) => <li key={n.href}><Link className="hover:text-white" href={n.href}>{n.label}</Link></li>)}
            <li><Link className="hover:text-white" href="/contact">Book Assessment</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-white">Company</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a className="hover:text-white" href={SITE.mainSite}>kartavyatech.com</a></li>
            <li><Link className="hover:text-white" href="/privacy">Privacy Policy</Link></li>
            <li><a className="hover:text-white" href={SITE.linkedin} rel="noopener noreferrer" target="_blank">LinkedIn</a></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-white">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2"><Mail size={16} className="mt-0.5 shrink-0 text-teal-400" /><a className="hover:text-white" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li className="flex gap-2"><Phone size={16} className="mt-0.5 shrink-0 text-teal-400" /><a className="hover:text-white" href={`tel:${SITE.phone}`}>{SITE.phone}</a></li>
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-teal-400" /><span>{SITE.office}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x py-6 text-xs leading-6 text-slate-400">
          <p><strong className="font-semibold text-slate-300">Regulatory disclaimer.</strong> {DISCLAIMER}</p>
          <p className="mt-3">© {new Date().getFullYear()} {SITE.legalName}. Kartavya Technology is the trade name of {SITE.legalName}.</p>
        </div>
      </div>
    </footer>
  );
}
