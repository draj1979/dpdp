import type { Metadata } from "next";
import { SITE } from "./site";

export function pageMeta(o: { title: string; description: string; path: string; type?: "website" | "article" }): Metadata {
  const url = `${SITE.url}${o.path}`;
  return {
    title: o.title,
    description: o.description,
    alternates: { canonical: url },
    openGraph: { title: o.title, description: o.description, url, siteName: SITE.name, type: o.type ?? "website", locale: "en_IN", images: [{ url: `${SITE.url}/og.svg`, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: o.title, description: o.description },
  };
}
