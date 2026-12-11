export interface PostBlock {
  type: "p" | "lead" | "h2" | "callout" | "code" | "quote" | "list";
  text?: string;
  items?: string[];
  code?: string;
  file?: string;
  id?: string;
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readMin: number;
  tags: string[];
  /** Sin contenido todavía: se muestra como "Próximamente" y no tiene página. */
  published: boolean;
  blocks?: PostBlock[];
}

export const categories = [
  "Backend",
  "Frontend",
  "Cloud",
  "Proyectos",
  "Personal"
] as const;

/**
 * Para publicar un artículo: pasa `published` a true y rellena `blocks`.
 * `plantilla` es el modelo de referencia; solo es visible en desarrollo.
 */
export const posts: Post[] = [
  {
    slug: "pasarela-de-pagos-nodejs",
    title: "Integrar una pasarela de pagos en Node.js sin perder el sueño",
    excerpt:
      "Idempotencia, reintentos y webhooks: lo que evita cobros duplicados.",
    category: "Backend",
    date: "",
    readMin: 0,
    tags: ["backend", "nodejs", "pagos"],
    published: false
  },
  {
    slug: "de-csharp-desktop-a-api-web",
    title: "De C# .NET de escritorio a una API web: lo que aprendí",
    excerpt: "El salto de aplicaciones desktop a servicios que escalan.",
    category: "Backend",
    date: "",
    readMin: 0,
    tags: ["dotnet", "api", "arquitectura"],
    published: false
  },
  {
    slug: "cloud-run-o-servidor-propio",
    title: "Cloud Run o servidor propio: cuándo conviene cada uno",
    excerpt: "Costos, escalado y operación, explicados sin humo.",
    category: "Cloud",
    date: "",
    readMin: 0,
    tags: ["cloud", "docker", "cloud-run"],
    published: false
  },
  {
    slug: "vue3-quasar-mvp",
    title: "Vue 3 y Quasar: un frontend rápido para tu producto",
    excerpt: "Cómo elegir y estructurar el frontend de un MVP.",
    category: "Frontend",
    date: "",
    readMin: 0,
    tags: ["vue", "quasar", "mvp"],
    published: false
  },
  {
    slug: "alt-text-ia-shopify-ovs",
    title: "Alt text con IA para Shopify: cómo lo resolvimos en OVS",
    excerpt: "Del problema a la solución con Vertex AI y la API de Shopify.",
    category: "Proyectos",
    date: "",
    readMin: 0,
    tags: ["shopify", "ia", "ovs"],
    published: false
  },
  {
    slug: "riesgo-trading-arquitectura",
    title: "Gestión del riesgo: lo que el trading me enseñó de arquitectura",
    excerpt: "Decidir con incertidumbre también aplica al software.",
    category: "Personal",
    date: "",
    readMin: 0,
    tags: ["trading", "arquitectura"],
    published: false
  },
  {
    slug: "plantilla",
    title: "[TÍTULO DEL ARTÍCULO: claro y con la palabra clave]",
    excerpt:
      "[Resumen en 1–2 frases: qué problema resuelve el artículo y qué se lleva el lector.]",
    category: "Backend",
    date: "[FECHA]",
    readMin: 5,
    tags: ["backend", "nodejs", "arquitectura"],
    published: false,
    blocks: [
      {
        type: "lead",
        text: "[Introducción: plantea la situación en 2–3 frases y promete lo que el lector aprenderá.]"
      },
      { type: "h2", id: "problema", text: "El problema" },
      {
        type: "p",
        text: "[Describe el problema con un caso real. Qué pasaba, por qué importaba para el negocio y qué se intentó antes.]"
      },
      {
        type: "callout",
        text: "[Resume en una frase lo más importante de esta sección.]"
      },
      { type: "h2", id: "solucion", text: "La solución" },
      {
        type: "p",
        text: "[Explica el enfoque elegido y por qué. Menciona el stack: Node.js, .NET, Vue, Cloud Run…]"
      },
      {
        type: "code",
        file: "ejemplo.ts",
        code: "// Ejemplo de bloque de código\nasync function ejemplo() {\n  const resultado = await servicio.procesar(datos);\n  return resultado;\n}"
      },
      { type: "h2", id: "pasos", text: "Pasos clave" },
      {
        type: "list",
        items: [
          "[Paso 1: acción concreta.]",
          "[Paso 2: acción concreta.]",
          "[Paso 3: acción concreta.]"
        ]
      },
      {
        type: "quote",
        text: "[Frase destacada del artículo: la idea que quieres que el lector recuerde.]"
      },
      { type: "h2", id: "conclusion", text: "Conclusión" },
      {
        type: "p",
        text: "[Cierra con lo aprendido y un siguiente paso para el lector.]"
      }
    ]
  }
];

export function visiblePosts(): Post[] {
  return posts.filter(p => p.slug !== "plantilla");
}

export function findPost(slug: string): Post | undefined {
  const p = posts.find(x => x.slug === slug);
  if (!p || !p.blocks) return undefined;
  if (p.published) return p;
  // Borradores solo en desarrollo.
  return import.meta.env.DEV ? p : undefined;
}
