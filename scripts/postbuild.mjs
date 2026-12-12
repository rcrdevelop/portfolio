// Post-build (SSG): inlinea el CSS (elimina el recurso que bloquea el render)
// y precarga las fuentes latin con los nombres hasheados reales.
import {
  readFileSync,
  writeFileSync,
  readdirSync,
  statSync,
  mkdirSync
} from "node:fs";
import { createHash } from "node:crypto";
import { PurgeCSS } from "purgecss";
import { join } from "node:path";
import { posts } from "../src/data/blog.ts";
import { projects } from "../src/data/projects.ts";

const DIST = new URL("../dist/ssg/", import.meta.url).pathname;
const assets = readdirSync(join(DIST, "assets"));
const fonts = ["inter-latin-wght-normal", "playfair-display-latin-wght-normal"]
  .map(n => assets.find(a => a.startsWith(n) && a.endsWith(".woff2")))
  .filter(Boolean);

// Contenido para el purgado: plantillas/TS del proyecto + HTML generado (sin <style>).
const SRC = new URL("../src/", import.meta.url).pathname;
const walkFiles = (d, skip = []) =>
  readdirSync(d).flatMap(f => {
    const p = join(d, f);
    if (statSync(p).isDirectory())
      return skip.includes(f) ? [] : walkFiles(p, skip);
    return /\.(vue|ts|html)$/.test(f) ? [p] : [];
  });
const content = [...walkFiles(SRC), ...walkFiles(DIST, ["assets"])].map(f => ({
  raw: readFileSync(f, "utf8").replace(/<style[\s\S]*?<\/style>/g, ""),
  extension: f.split(".").pop()
}));
const purged = new Map();
for (const name of assets.filter(a => a.endsWith(".css"))) {
  const [r] = await new PurgeCSS().purge({
    content,
    css: [{ raw: readFileSync(join(DIST, "assets", name), "utf8") }],
    safelist: {
      standard: [
        /^body--/,
        /^q-body/,
        /^desktop$/,
        /^mobile$/,
        /^touch$/,
        /^no-touch$/,
        /^platform-/,
        /^has-cursor/,
        /^is-/
      ]
    },
    keyframes: true,
    fontFace: false
  });
  purged.set(name, r.css);
}

const cssCache = new Map();
const css = name => {
  if (!cssCache.has(name)) {
    let c = purged.get(name);
    c = c.replace(
      /url\((['"]?)(?!data:|https?:|\/)([^)'"]+)\1\)/g,
      "url(/assets/$2)"
    );
    cssCache.set(name, c);
  }
  return cssCache.get(name);
};

const walk = dir =>
  readdirSync(dir, { withFileTypes: true }).flatMap(e =>
    e.isDirectory()
      ? e.name === "assets" || e.name === "images" || e.name === "icons"
        ? []
        : walk(join(dir, e.name))
      : e.name.endsWith(".html")
        ? [join(dir, e.name)]
        : []
  );

let n = 0;
for (const f of walk(DIST)) {
  let h = readFileSync(f, "utf8");
  h = h.replace(
    /<link rel="?stylesheet"?[^>]*href="?\/?assets\/([^">\s]+\.css)"?[^>]*>/g,
    (_, name) => `<style>${css(name)}</style>`
  );
  // CSP (script-src 'self'): los scripts inline se externalizan a /_q/<hash>.js
  h = h.replace(/<script id="?qmeta-init"?>([\s\S]*?)<\/script>/, (_, code) => {
    const name = createHash("sha256").update(code).digest("hex").slice(0, 12);
    mkdirSync(join(DIST, "_q"), { recursive: true });
    writeFileSync(join(DIST, "_q", `${name}.js`), code);
    return `<script id="qmeta-init" src="/_q/${name}.js"></script>`;
  });
  const pre = fonts
    .map(
      x =>
        `<link rel="preload" as="font" type="font/woff2" href="/assets/${x}" crossorigin>`
    )
    .join("");
  h = h.replace("</head>", `${pre}</head>`);
  writeFileSync(f, h);
  n++;
}
console.log(
  `postbuild: ${n} html, css inline, ${fonts.length} fuentes precargadas`
);

// llms-full.txt: todo el contenido relevante en markdown para agentes de IA.
const md = b => {
  switch (b.type) {
    case "h2":
      return `\n## ${b.text}\n`;
    case "lead":
      return `**${b.text}**\n`;
    case "list":
      return (b.items ?? []).map(i => `- ${i}`).join("\n") + "\n";
    case "code":
      return "```\n" + (b.code ?? "") + "\n```\n";
    case "quote":
      return `> ${b.text}\n`;
    case "callout":
      return `> ${b.text}\n`;
    default:
      return `${b.text ?? ""}\n`;
  }
};
const full = [
  "# RCR Develop — Ricardo Contreras (contenido completo)",
  "",
  "> Desarrollador fullstack freelance de Venezuela (GMT-4), +6 años de experiencia, fuerte en backend. Contacto: contact@rcrdevelop.dev · https://rcrdevelop.dev",
  "",
  "# Proyectos",
  ...projects.map(
    p =>
      `\n## ${p.name}\n- Categoría: ${p.category}\n- Stack: ${p.stack}\n- URL: ${p.url}${p.repo ? `\n- Código: ${p.repo}` : ""}\n\n${p.description}\n\n${p.features.map(f => `- ${f}`).join("\n")}`
  ),
  "",
  "# Blog",
  ...posts
    .filter(p => p.published)
    .map(
      p =>
        `\n# ${p.title}\nURL: https://rcrdevelop.dev/blog/${p.slug}\nFecha: ${p.date} · Categoría: ${p.category}\n\n${(p.blocks ?? []).map(md).join("\n")}`
    )
].join("\n");
writeFileSync(join(DIST, "llms-full.txt"), full);
console.log(`llms-full.txt: ${full.length} bytes`);
