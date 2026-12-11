// Post-build: genera un index.html por ruta con title/description/OG/canonical
// propios + contenido en <noscript>, para crawlers que no ejecutan JS.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { posts } from "../src/data/blog.ts";

const DIST = new URL("../dist/spa/", import.meta.url);
const BASE = "https://rcrdevelop.dev";
const tpl = readFileSync(new URL("index.html", DIST), "utf8");
const esc = s =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const pages = [
  {
    path: "/projects",
    title: "Proyectos",
    desc: "Proyectos reales de Ricardo Contreras: plataformas en producción, integraciones de pagos y herramientas a medida.",
    h1: "Proyectos"
  },
  {
    path: "/about",
    title: "Sobre mí",
    desc: "Ricardo Contreras: desarrollador fullstack freelance de Venezuela, +6 años de experiencia, fuerte en backend.",
    h1: "Sobre mí"
  },
  {
    path: "/blog",
    title: "Blog",
    desc: "Artículos técnicos sobre backend, pagos, cloud y arquitectura.",
    h1: "Blog"
  },
  {
    path: "/contact",
    title: "Contacto",
    desc: "Escríbeme para tu próximo proyecto web o móvil.",
    h1: "Contacto"
  },
  {
    path: "/privacy",
    title: "Política de privacidad",
    desc: "Política de privacidad de rcrdevelop.dev.",
    h1: "Política de privacidad"
  },
  {
    path: "/terms",
    title: "Términos de uso",
    desc: "Términos de uso de rcrdevelop.dev.",
    h1: "Términos de uso"
  },
  ...posts
    .filter(p => p.published)
    .map(p => ({
      path: `/blog/${p.slug}`,
      title: p.title,
      desc: p.excerpt,
      h1: p.title,
      article: true,
      body: postHtml(p)
    }))
];

function postHtml(post) {
  return (post.blocks ?? [])
    .map(b => {
      switch (b.type) {
        case "h2":
          return `<h2>${esc(b.text ?? "")}</h2>`;
        case "list":
          return `<ul>${(b.items ?? []).map(i => `<li>${esc(i)}</li>`).join("")}</ul>`;
        case "code":
          return `<pre><code>${esc(b.code ?? "")}</code></pre>`;
        case "quote":
          return `<blockquote>${esc(b.text ?? "")}</blockquote>`;
        default:
          return `<p>${esc(b.text ?? "")}</p>`;
      }
    })
    .join("");
}

const set = (html, re, rep) => (re.test(html) ? html.replace(re, rep) : html);

for (const p of pages) {
  const title = `${p.title} | RCR Develop`;
  const url = BASE + p.path;
  let h = tpl;
  h = set(h, /<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  h = set(
    h,
    /(<meta\s+name="description"\s+content=")[^"]*"/,
    `$1${esc(p.desc)}"`
  );
  h = set(
    h,
    /(<meta\s+property="og:title"\s+content=")[^"]*"/,
    `$1${esc(title)}"`
  );
  h = set(
    h,
    /(<meta\s+property="og:description"\s+content=")[^"]*"/,
    `$1${esc(p.desc)}"`
  );
  h = set(h, /(<meta\s+property="og:url"\s+content=")[^"]*"/, `$1${url}"`);
  h = set(
    h,
    /(<meta\s+name="twitter:title"\s+content=")[^"]*"/,
    `$1${esc(title)}"`
  );
  h = set(
    h,
    /(<meta\s+name="twitter:description"\s+content=")[^"]*"/,
    `$1${esc(p.desc)}"`
  );
  h = set(h, /(<link\s+rel="canonical"\s+href=")[^"]*"/, `$1${url}"`);
  if (p.article)
    h = set(
      h,
      /(<meta\s+property="og:type"\s+content=")website"/,
      `$1article"`
    );
  h = h.replace(
    /<body([^>]*)>/,
    `<body$1><noscript><main><h1>${esc(p.h1)}</h1><p>${esc(p.desc)}</p>${p.body ?? ""}<p><a href="/">RCR Develop — Ricardo Contreras</a></p></main></noscript>`
  );
  const dir = new URL(`.${p.path}/`, DIST);
  mkdirSync(dir, { recursive: true });
  writeFileSync(new URL("index.html", dir), h);
}
console.log(`prerender: ${pages.length} rutas`);
