import { useMeta } from "quasar";
import { SITE } from "@/config/site";

export function usePageMeta(
  title: string,
  description: string,
  path = "/",
  options: { noindex?: boolean } = {}
) {
  const fullTitle = `${title} | RCR Develop`;
  const url = `${SITE.url}${path}`;
  useMeta({
    title: fullTitle,
    meta: {
      description: { name: "description", content: description },
      robots: {
        name: "robots",
        content: options.noindex ? "noindex, nofollow" : "index, follow"
      },
      ogTitle: { property: "og:title", content: fullTitle },
      ogDescription: { property: "og:description", content: description },
      ogUrl: { property: "og:url", content: url }
    },
    link: { canonical: { rel: "canonical", href: url } }
  });
}
