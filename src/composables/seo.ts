import { useMeta } from "quasar";
import { SITE } from "@/config/site";

export const OG_IMAGE = `${SITE.url}/images/hero/og-image.jpg`;

const MONTHS: Record<string, string> = {
  enero: "01",
  febrero: "02",
  marzo: "03",
  abril: "04",
  mayo: "05",
  junio: "06",
  julio: "07",
  agosto: "08",
  septiembre: "09",
  octubre: "10",
  noviembre: "11",
  diciembre: "12"
};

/** "11 de diciembre de 2026" → "2026-12-11" */
export function isoDate(es: string): string {
  const m = es.match(/(\d{1,2}) de (\w+) de (\d{4})/);
  if (!m) return es;
  return `${m[3]}-${MONTHS[m[2]!.toLowerCase()] ?? "01"}-${m[1]!.padStart(2, "0")}`;
}

export const personLd = {
  "@type": "Person",
  "@id": `${SITE.url}/#person`,
  name: SITE.name,
  url: SITE.url,
  image: `${SITE.url}${SITE.photo}`,
  jobTitle: "Desarrollador fullstack freelance",
  email: SITE.email,
  sameAs: [SITE.social.github, SITE.social.linkedin]
};

export function webPageLd(
  type: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "Blog",
  name: string,
  path: string,
  description: string
): Record<string, unknown> {
  return {
    "@type": type,
    "@id": `${SITE.url}${path}#page`,
    url: `${SITE.url}${path}`,
    name,
    description,
    inLanguage: "es",
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: { "@id": `${SITE.url}/#person` }
  };
}

export interface PageMetaOptions {
  noindex?: boolean;
  image?: string;
  type?: "website" | "article";
  published?: string | undefined;
  jsonLd?: Record<string, unknown>[] | undefined;
}

export function usePageMeta(
  title: string,
  description: string,
  path = "/",
  options: PageMetaOptions = {}
) {
  const fullTitle = `${title} | RCR Develop`;
  const url = `${SITE.url}${path}`;
  const image = options.image ?? OG_IMAGE;
  const meta: Record<
    string,
    { name?: string; property?: string; content: string }
  > = {
    description: { name: "description", content: description },
    robots: {
      name: "robots",
      content: options.noindex ? "noindex, nofollow" : "index, follow"
    },
    ogTitle: { property: "og:title", content: fullTitle },
    ogDescription: { property: "og:description", content: description },
    ogUrl: { property: "og:url", content: url },
    ogType: { property: "og:type", content: options.type ?? "website" },
    ogImage: { property: "og:image", content: image },
    ogLocale: { property: "og:locale", content: "es_ES" },
    twitterCard: { name: "twitter:card", content: "summary_large_image" },
    twitterTitle: { name: "twitter:title", content: fullTitle },
    twitterDescription: { name: "twitter:description", content: description },
    twitterImage: { name: "twitter:image", content: image }
  };
  if (options.published) {
    meta.articlePublished = {
      property: "article:published_time",
      content: options.published
    };
  }
  const script: Record<string, { type: string; innerHTML: string }> = {};
  if (options.jsonLd?.length) {
    script.jsonld = {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": options.jsonLd
      })
    };
  }
  useMeta({
    title: fullTitle,
    meta,
    link: { canonical: { rel: "canonical", href: url } },
    script
  });
}
