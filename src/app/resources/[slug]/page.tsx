import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ARTICLES, getArticle } from "@/lib/articles";
import { pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Disclaimer, FinalCta } from "@/components/ui";
import { SITE } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => ARTICLES.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return pageMeta({ title: a.title, description: a.description, path: `/resources/${a.slug}`, type: "article" });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const others = ARTICLES.filter((x) => x.slug !== a.slug);
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.description,
        author: { "@type": "Organization", name: SITE.name }, publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: `${SITE.url}/logo.png` } },
        mainEntityOfPage: `${SITE.url}/resources/${a.slug}`, inLanguage: "en-IN",
      }} />
      <div className="bg-navy-900 text-white">
        <div className="container-x max-w-4xl py-16 sm:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-400"><Link href="/resources" className="hover:text-white">Resources</Link> <span aria-hidden>/</span> {a.tag}</nav>
          <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{a.title}</h1>
          <p className="mt-4 text-sm text-slate-400">{a.readTime} · Reviewed {a.updated} · Kartavya Technology</p>
        </div>
      </div>
      <article className="container-x max-w-4xl py-12">
        <div className="prose-dpdp">
          {a.blocks.map((b, i) => {
            switch (b.t) {
              case "h2": return <h2 key={i}>{b.text}</h2>;
              case "h3": return <h3 key={i}>{b.text}</h3>;
              case "p": return <p key={i}>{b.text}</p>;
              case "ul": return <ul key={i}>{b.items.map((x) => <li key={x}>{x}</li>)}</ul>;
              case "note": return <p key={i} className="rounded-lg border-l-4 border-teal-500 bg-mist p-4 text-[0.95rem]">{b.text}</p>;
              case "table": return (
                <div key={i} className="overflow-x-auto">
                  <table><thead><tr>{b.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                    <tbody>{b.rows.map((r) => <tr key={r[0]}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody></table>
                </div>
              );
            }
          })}
        </div>
        <div className="mt-12"><Disclaimer /></div>
        <aside className="mt-12 border-t border-line pt-8">
          <h2 className="text-lg font-semibold text-navy-900">Continue reading</h2>
          <ul className="mt-3 space-y-2">{others.map((o) => <li key={o.slug}><Link className="text-teal-700 underline underline-offset-2" href={`/resources/${o.slug}`}>{o.title}</Link></li>)}</ul>
        </aside>
      </article>
      <FinalCta />
    </>
  );
}
