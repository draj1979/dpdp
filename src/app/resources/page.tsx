import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { ARTICLES, UPCOMING_TOPICS } from "@/lib/articles";
import { Disclaimer, FinalCta, PageHero, Section, SectionHead } from "@/components/ui";

export const metadata = pageMeta({
  title: "DPDP Act Insights & Resources | Guides and Checklists",
  description: "Guides on India's DPDP Act, the DPDP Rules 2025 timeline, an enterprise compliance checklist and Data Principal rights.",
  path: "/resources",
});

export default function Resources() {
  return (
    <>
      <PageHero eyebrow="Resources and insights" title="Clear guidance on the DPDP Act and Rules." text="Written for technology, security and compliance leaders. Each article states when it was last reviewed and what it does not cover." />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {ARTICLES.map((a) => (
            <Link key={a.slug} href={`/resources/${a.slug}`} className="card group flex flex-col !p-8 transition-shadow hover:shadow-md">
              <span className="eyebrow">{a.tag}</span>
              <h2 className="mt-3 text-xl font-semibold leading-snug text-navy-900">{a.title}</h2>
              <p className="mt-3 flex-1 leading-7 text-slate-600">{a.description}</p>
              <span className="mt-5 flex items-center justify-between text-sm"><span className="text-slate-500">{a.readTime} · Reviewed {a.updated}</span><span className="inline-flex items-center gap-1 font-medium text-teal-700">Read <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></span></span>
            </Link>
          ))}
        </div>
        <div className="mt-14">
          <SectionHead title="In preparation" />
          <ul className="grid gap-3 sm:grid-cols-2">{UPCOMING_TOPICS.map((t) => <li key={t} className="rounded-lg border border-dashed border-line px-4 py-3 text-sm text-slate-600">{t}</li>)}</ul>
        </div>
        <div className="mt-12"><Disclaimer /></div>
      </Section>
      <FinalCta />
    </>
  );
}
