"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV } from "@/lib/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const active = (href: string) => path === href || path.startsWith(href + "/");
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" aria-label="Kartavya Technology home" onClick={() => setOpen(false)}><Logo /></Link>
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined}
              className={`rounded-md px-3 py-2 text-sm font-medium hover:text-navy-900 ${active(n.href) ? "text-navy-900" : "text-slate-600"}`}>{n.label}</Link>
          ))}
          <Link href="/contact" className="btn btn-dark ml-3 !py-2.5">Book Assessment</Link>
        </nav>
        <button type="button" className="rounded-md p-2 lg:hidden" aria-expanded={open} aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-white lg:hidden">
          <div className="container-x flex flex-col py-3">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-line py-3 text-base font-medium text-navy-900">{n.label}</Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-dark mt-4">Book a DPDP Readiness Assessment</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
