import type { Metadata } from "next";
import { SITE } from "@/content/site";

/** The generated site-wide preview image (app/opengraph-image.tsx). Pages that set
 * their own openGraph must list it, or the preview image disappears for that page. */
export const DEFAULT_OG_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: `${SITE.name} — Sunnyvale, CA` };

export type Faq = { q: string; a: string };

/**
 * Standard per-page metadata: a self-referencing canonical and Open Graph URL.
 * Every page should set its own canonical — without one, a page inherits nothing
 * and search engines must guess which URL is the original.
 */
export function pageMeta(path: string, title: Metadata["title"], description: string): Metadata {
  const url = `${SITE.url}${path}`;
  const ogTitle = typeof title === "string" ? title : title && "absolute" in title ? title.absolute : undefined;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE.name,
      url,
      title: ogTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

/**
 * JSON-LD for a service page: the page itself (MedicalWebPage), its breadcrumb,
 * and — when the page shows FAQs — an FAQPage with the same questions and answers
 * that are visible on the page. Keep the faqs array identical to the on-page text.
 */
export function servicePageSchema(opts: {
  path: string;
  name: string;
  description: string;
  specialty?: string;
  faqs?: Faq[];
}) {
  const url = `${SITE.url}${opts.path}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "MedicalWebPage",
      "@id": `${url}#webpage`,
      url,
      name: opts.name,
      description: opts.description,
      inLanguage: "en-US",
      isPartOf: { "@id": `${SITE.url}/#website` },
      about: { "@id": `${SITE.url}/#organization` },
      publisher: { "@id": `${SITE.url}/#organization` },
      ...(opts.specialty ? { specialty: opts.specialty } : {}),
      audience: { "@type": "Patient" },
      lastReviewed: new Date().toISOString().slice(0, 10),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE.url}/services` },
        { "@type": "ListItem", position: 3, name: opts.name, item: url },
      ],
    },
  ];
  if (opts.faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: opts.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
