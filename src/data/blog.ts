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
    readMin: 6,
    tags: ["backend", "nodejs", "pagos"],
    blocks: [
      {
        type: "lead",
        text: "Cobrar es la parte del producto donde un bug cuesta dinero real. La buena noticia: casi todos los problemas con pasarelas de pago se evitan con tres hábitos."
      },
      {
        type: "h2",
        id: "idempotencia",
        text: "1. Idempotencia en cada cobro"
      },
      {
        type: "p",
        text: "Las redes fallan y los clientes hacen doble clic. Si tu servidor reintenta una petición de cobro sin protección, el cliente paga dos veces. La solución es enviar una clave de idempotencia única por intención de pago: si la pasarela ve la misma clave, devuelve el resultado original en lugar de cobrar de nuevo."
      },
      {
        type: "code",
        file: "cobro.ts",
        code: 'import { randomUUID } from "node:crypto";\n\nasync function crearCobro(pedidoId: string, monto: number) {\n  // La clave se guarda con el pedido: si reintentas, reutilizas la misma.\n  const clave = await obtenerOCrearClave(pedidoId, () => randomUUID());\n\n  return pasarela.cobros.crear(\n    { monto, moneda: "USD", referencia: pedidoId },\n    { idempotencyKey: clave }\n  );\n}'
      },
      {
        type: "callout",
        text: "Una clave de idempotencia por intención de pago, guardada junto al pedido. Nunca generes una nueva en cada reintento."
      },
      {
        type: "h2",
        id: "webhooks",
        text: "2. Los webhooks son la fuente de verdad"
      },
      {
        type: "p",
        text: "La respuesta de tu llamada HTTP no basta: el pago puede confirmarse minutos después, o fallar tras redirigir al cliente. Marca el pedido como pagado solo cuando llegue el webhook de confirmación, y verifica siempre su firma antes de confiar en él."
      },
      {
        type: "code",
        file: "webhook.ts",
        code: 'app.post("/webhooks/pagos", express.raw({ type: "*/*" }), async (req, res) => {\n  const firma = req.header("x-signature") ?? "";\n  if (!firmaValida(req.body, firma, process.env.WEBHOOK_SECRET!)) {\n    return res.sendStatus(401);\n  }\n\n  const evento = JSON.parse(req.body.toString());\n  // Los webhooks se reenvían: procesa cada evento una sola vez.\n  if (await yaProcesado(evento.id)) return res.sendStatus(200);\n\n  await aplicarEvento(evento);\n  await marcarProcesado(evento.id);\n  res.sendStatus(200);\n});'
      },
      {
        type: "p",
        text: "Responde 200 rápido y procesa lo pesado aparte. Si tardas, la pasarela reintentará y tendrás eventos duplicados; por eso el chequeo de eventos ya procesados es obligatorio."
      },
      {
        type: "h2",
        id: "estados",
        text: "3. Modela el pedido como una máquina de estados"
      },
      {
        type: "list",
        items: [
          "pendiente → pagado → cumplido (o cancelado / reembolsado).",
          "Define qué transiciones son válidas y rechaza el resto: un evento viejo no debe reabrir un pedido cerrado.",
          "Guarda cada evento recibido; te salvará en una disputa o una conciliación."
        ]
      },
      {
        type: "h2",
        id: "conciliacion",
        text: "4. Concilia, no confíes a ciegas"
      },
      {
        type: "p",
        text: "Programa una tarea que compare tus pedidos con lo que reporta la pasarela. Los pagos que se quedaron «en el limbo» aparecen ahí antes de que los reporte un cliente molesto."
      },
      {
        type: "quote",
        text: "Un cobro bien integrado es aburrido: pasa una vez, se registra una vez y se puede auditar siempre."
      },
      {
        type: "h2",
        id: "conclusion",
        text: "Conclusión"
      },
      {
        type: "p",
        text: "Idempotencia, webhooks verificados y estados explícitos cubren la gran mayoría de los problemas. Si estás integrando pagos en tu producto y quieres revisarlo con otra mirada, escríbeme."
      }
    ],
    date: "11 de diciembre de 2026",
    published: true
  },
  {
    slug: "de-csharp-desktop-a-api-web",
    title: "De C# .NET de escritorio a una API web: lo que aprendí",
    excerpt: "El salto de aplicaciones desktop a servicios que escalan.",
    category: "Backend",
    readMin: 5,
    tags: ["dotnet", "api", "arquitectura"],
    blocks: [
      {
        type: "lead",
        text: "Empecé construyendo aplicaciones de escritorio en C# .NET. Pasar de ahí a APIs web cambia menos de lo que parece… y más de lo que imaginas."
      },
      {
        type: "h2",
        id: "logica",
        text: "1. Saca la lógica de la interfaz"
      },
      {
        type: "p",
        text: "En muchas apps de escritorio la lógica vive en los eventos de los formularios. Antes de pensar en web, mueve las reglas de negocio a clases que no sepan nada de la pantalla. Esas clases son las que reutilizarás tal cual detrás de una API."
      },
      {
        type: "code",
        file: "PedidoService.cs",
        code: 'public class PedidoService\n{\n    private readonly IPedidoRepo _repo;\n    public PedidoService(IPedidoRepo repo) => _repo = repo;\n\n    public async Task<Pedido> CrearAsync(NuevoPedido dto)\n    {\n        if (dto.Items.Count == 0)\n            throw new ReglaDeNegocioException("El pedido no tiene items.");\n        return await _repo.GuardarAsync(Pedido.Desde(dto));\n    }\n}'
      },
      {
        type: "h2",
        id: "sin-estado",
        text: "2. Piensa sin estado"
      },
      {
        type: "p",
        text: "Una app de escritorio recuerda al usuario mientras está abierta. Una API recibe peticiones sueltas, posiblemente en varias instancias. Todo lo que necesites entre peticiones va a la base de datos o a un token, no a la memoria del proceso."
      },
      {
        type: "callout",
        text: "Si dos instancias de tu API tendrían que «ponerse de acuerdo» sobre algo en memoria, ese dato está en el lugar equivocado."
      },
      {
        type: "h2",
        id: "contrato",
        text: "3. Define un contrato claro"
      },
      {
        type: "list",
        items: [
          "Usa DTOs para entrada y salida; no expongas tus entidades de base de datos.",
          "Devuelve códigos HTTP coherentes y errores con un formato estándar.",
          "Versiona la API desde el inicio: los clientes viejos existirán más tiempo del que crees."
        ]
      },
      {
        type: "code",
        file: "Program.cs",
        code: 'var app = WebApplication.CreateBuilder(args).Build();\n\napp.MapPost("/v1/pedidos", async (NuevoPedido dto, PedidoService svc) =>\n{\n    var pedido = await svc.CrearAsync(dto);\n    return Results.Created($"/v1/pedidos/{pedido.Id}", pedido);\n});\n\napp.Run();'
      },
      {
        type: "h2",
        id: "operar",
        text: "4. Ahora tienes que operar el servicio"
      },
      {
        type: "p",
        text: "En escritorio entregas un instalador. En web, el servicio corre en tu infraestructura: necesitas logs, métricas, healthchecks y despliegues repetibles. Es el cambio de mentalidad más grande y el que más te hace crecer como desarrollador."
      },
      {
        type: "quote",
        text: "Lo que aprendes en escritorio —modelar datos y estructurar código— sigue valiendo. Lo nuevo es operar lo que construyes."
      },
      {
        type: "h2",
        id: "conclusion",
        text: "Conclusión"
      },
      {
        type: "p",
        text: "Si tienes una aplicación de escritorio que quieres llevar a la web sin empezar de cero, el camino empieza por separar la lógica de la interfaz. Hablamos cuando quieras."
      }
    ],
    date: "11 de diciembre de 2026",
    published: true
  },
  {
    slug: "cloud-run-o-servidor-propio",
    title: "Cloud Run o servidor propio: cuándo conviene cada uno",
    excerpt: "Costos, escalado y operación, explicados sin humo.",
    category: "Cloud",
    readMin: 5,
    tags: ["cloud", "docker", "cloud-run"],
    blocks: [
      {
        type: "lead",
        text: "No hay una respuesta universal. Hay preguntas que, contestadas con honestidad, te dicen qué te conviene hoy."
      },
      {
        type: "h2",
        id: "cloud-run",
        text: "Qué ofrece Cloud Run"
      },
      {
        type: "p",
        text: "Cloud Run ejecuta contenedores sin que administres servidores. Escala según las peticiones —incluso a cero— y pagas por el tiempo en que se atienden. Tú entregas una imagen Docker; Google se encarga del resto."
      },
      {
        type: "code",
        file: "Dockerfile",
        code: 'FROM node:22-slim\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nENV PORT=8080\nCMD ["node", "server.js"]'
      },
      {
        type: "h2",
        id: "servidor",
        text: "Qué ofrece un servidor propio"
      },
      {
        type: "p",
        text: "Una máquina virtual o dedicada te da control total y costos predecibles. A cambio, te toca parchear el sistema, asegurar el acceso, configurar copias de seguridad y escalar a mano."
      },
      {
        type: "h2",
        id: "criterios",
        text: "Cómo decidir"
      },
      {
        type: "list",
        items: [
          "Tráfico irregular o aún incierto → Cloud Run: no pagas por el tiempo ocioso.",
          "Tráfico alto y constante → un servidor puede salir más barato.",
          "Procesos largos, conexiones persistentes o software con licencias especiales → servidor.",
          "Equipo pequeño sin tiempo para operar infraestructura → Cloud Run."
        ]
      },
      {
        type: "callout",
        text: "Si no tienes quien opere servidores, el servidor «barato» sale caro."
      },
      {
        type: "h2",
        id: "costos",
        text: "El costo real no es solo la factura"
      },
      {
        type: "p",
        text: "Compara también las horas de mantenimiento, el riesgo de caídas y el tiempo para lanzar. Para un MVP o un producto en crecimiento, la velocidad de despliegue suele pesar más que unos dólares de diferencia."
      },
      {
        type: "h2",
        id: "conclusion",
        text: "Conclusión"
      },
      {
        type: "p",
        text: "Empieza simple, mide y migra cuando los datos lo justifiquen. Contenerizar tu app desde el inicio te deja ambas puertas abiertas. Si quieres ayuda para elegir y desplegar, escríbeme."
      }
    ],
    date: "11 de diciembre de 2026",
    published: true
  },
  {
    slug: "vue3-quasar-mvp",
    title: "Vue 3 y Quasar: un frontend rápido para tu producto",
    excerpt: "Cómo elegir y estructurar el frontend de un MVP.",
    category: "Frontend",
    readMin: 5,
    tags: ["vue", "quasar", "mvp"],
    blocks: [
      {
        type: "lead",
        text: "Un MVP necesita salir rápido sin convertirse en un código imposible de mantener. Vue 3 con Quasar es una combinación que lo permite."
      },
      {
        type: "h2",
        id: "por-que",
        text: "Por qué Vue 3 + Quasar"
      },
      {
        type: "list",
        items: [
          "Componentes listos (formularios, tablas, diálogos) que ahorran semanas.",
          "Un solo código para web, y con extensión posible a móvil o escritorio.",
          "Composition API y TypeScript: lógica reutilizable y tipada.",
          "Buena accesibilidad y rendimiento de base."
        ]
      },
      {
        type: "h2",
        id: "estructura",
        text: "Estructura que escala"
      },
      {
        type: "p",
        text: "Separa por responsabilidad: páginas, componentes, datos y lógica reutilizable. Con enrutado por archivos, cada archivo dentro de pages/ se convierte en una ruta, y no mantienes un router a mano."
      },
      {
        type: "code",
        file: "estructura",
        code: "src/\n  pages/        # una ruta por archivo\n  components/   # piezas reutilizables\n  composables/  # lógica compartida (useX)\n  data/         # contenido y constantes\n  stores/       # estado global (Pinia)"
      },
      {
        type: "h2",
        id: "composables",
        text: "Composables: lógica fuera del componente"
      },
      {
        type: "p",
        text: "Si dos pantallas necesitan lo mismo, extrae un composable. Tus componentes se quedan en lo visual y la lógica se prueba por separado."
      },
      {
        type: "code",
        file: "useContador.ts",
        code: 'import { ref } from "vue";\n\nexport function useContador(inicial = 0) {\n  const valor = ref(inicial);\n  const sumar = () => valor.value++;\n  return { valor, sumar };\n}'
      },
      {
        type: "callout",
        text: "Primero valida con usuarios reales; después optimiza. Un MVP pulido que nadie usa no sirve."
      },
      {
        type: "h2",
        id: "errores",
        text: "Errores comunes en un MVP"
      },
      {
        type: "list",
        items: [
          "Estado global para todo: empieza local y sube solo lo necesario.",
          "Diseñar sin pensar en móvil: prueba en pantalla pequeña desde el primer día.",
          "Ignorar la accesibilidad: es más barato hacerla desde el inicio."
        ]
      },
      {
        type: "h2",
        id: "conclusion",
        text: "Conclusión"
      },
      {
        type: "p",
        text: "Con una buena estructura y componentes reutilizables, un MVP puede estar en manos de usuarios en semanas. Este mismo sitio está construido con Vue 3 y Quasar."
      }
    ],
    date: "11 de diciembre de 2026",
    published: true
  },
  {
    slug: "alt-text-ia-shopify-ovs",
    title: "Alt text con IA para Shopify: cómo lo resolvimos en OVS",
    excerpt: "Del problema a la solución con Vertex AI y la API de Shopify.",
    category: "Proyectos",
    readMin: 6,
    tags: ["shopify", "ia", "ovs"],
    blocks: [
      {
        type: "lead",
        text: "Las tiendas Shopify suelen cargar imágenes pesadas y sin texto alternativo. OVS nace para arreglar ambas cosas de forma masiva y segura."
      },
      {
        type: "h2",
        id: "problema",
        text: "El problema"
      },
      {
        type: "p",
        text: "Un catálogo con cientos de imágenes pesadas ralentiza la tienda y perjudica el SEO. Además, sin alt text las imágenes son invisibles para lectores de pantalla y buscadores. Corregirlo a mano, imagen por imagen, no es realista."
      },
      {
        type: "h2",
        id: "enfoque",
        text: "El enfoque de OVS"
      },
      {
        type: "p",
        text: "OVS es un SaaS propio que conecta con tu tienda a través de la API de Shopify y trabaja en tres frentes:"
      },
      {
        type: "list",
        items: [
          "Conversión masiva a WebP, para reducir el peso de las imágenes.",
          "Alt text generado con IA (Vertex AI), describiendo lo que realmente muestra cada imagen.",
          "Backups automáticos y rollback de un clic, para poder deshacer cualquier cambio."
        ]
      },
      {
        type: "callout",
        text: "Regla de oro: nunca modifiques un catálogo sin tener antes una copia de lo original."
      },
      {
        type: "h2",
        id: "flujo",
        text: "Un flujo seguro de principio a fin"
      },
      {
        type: "p",
        text: "Este es el esquema simplificado del proceso, no el código real del producto:"
      },
      {
        type: "code",
        file: "flujo.txt",
        code: "1. Leer imágenes de la tienda (API de Shopify)\n2. Guardar el original como respaldo\n3. Convertir a WebP\n4. Generar el alt text con IA a partir de la imagen\n5. Escribir los cambios en la tienda\n6. Registrar el lote para poder revertirlo"
      },
      {
        type: "h2",
        id: "ia",
        text: "Alt text con IA: buenas prácticas"
      },
      {
        type: "list",
        items: [
          "Describe lo que se ve, de forma breve y concreta.",
          "Evita empezar con «imagen de…»: el lector de pantalla ya lo anuncia.",
          "Revisa muestras: la IA acelera, pero la calidad se valida."
        ]
      },
      {
        type: "h2",
        id: "resultados",
        text: "Lo que se gana"
      },
      {
        type: "p",
        text: "Tiendas más ligeras, mejor accesibilidad y una base de SEO más sólida, sin pasar semanas editando imágenes a mano. Y con la tranquilidad de poder revertir."
      },
      {
        type: "h2",
        id: "conclusion",
        text: "Conclusión"
      },
      {
        type: "p",
        text: "Si tienes una tienda Shopify, puedes probar OVS en ovs.3xerries.tech. Y si necesitas automatizar algo similar en tu catálogo, hablemos."
      }
    ],
    date: "11 de diciembre de 2026",
    published: true
  },
  {
    slug: "riesgo-trading-arquitectura",
    title: "Gestión del riesgo: lo que el trading me enseñó de arquitectura",
    excerpt: "Decidir con incertidumbre también aplica al software.",
    category: "Personal",
    readMin: 4,
    tags: ["trading", "arquitectura", "opinión"],
    blocks: [
      {
        type: "lead",
        text: "El trading es uno de mis pasatiempos y, sin proponérmelo, me enseñó a diseñar mejor software. La razón: ambos van de decidir con información incompleta."
      },
      {
        type: "h2",
        id: "pierdes",
        text: "1. Vas a equivocarte: limita el daño"
      },
      {
        type: "p",
        text: "En trading nadie acierta siempre; lo que separa a quien dura es cuánto pierde cuando falla. En arquitectura pasa igual: no puedes evitar todos los errores, pero sí limitar su alcance con timeouts, límites de reintentos, aislamiento de fallos y despliegues graduales."
      },
      {
        type: "callout",
        text: "No se trata de no fallar, sino de que cada fallo sea pequeño y recuperable."
      },
      {
        type: "h2",
        id: "stop",
        text: "2. Define tu salida antes de entrar"
      },
      {
        type: "p",
        text: "Un buen operador decide dónde cortar la pérdida antes de abrir la operación. En software: antes de lanzar, define cómo revertir. Un plan de rollback escrito antes del despliegue vale más que mil explicaciones durante la caída."
      },
      {
        type: "h2",
        id: "tamano",
        text: "3. El tamaño de la posición"
      },
      {
        type: "p",
        text: "Apostar todo a una sola idea es la forma más rápida de salir del juego. En un proyecto, eso es reescribir todo de una vez o depender de una única tecnología sin plan B. Avanza en pasos pequeños que puedas verificar."
      },
      {
        type: "h2",
        id: "emocion",
        text: "4. Las decisiones sin emoción"
      },
      {
        type: "list",
        items: [
          "Escribe tus criterios antes: qué datos te harán cambiar de rumbo.",
          "Mide en lugar de opinar: métricas, logs y errores.",
          "Revisa decisiones pasadas sin culpar: ¿el proceso fue bueno aunque el resultado no?"
        ]
      },
      {
        type: "quote",
        text: "Una buena decisión se juzga por el proceso, no solo por el resultado."
      },
      {
        type: "h2",
        id: "conclusion",
        text: "Conclusión"
      },
      {
        type: "p",
        text: "Cabeza fría, riesgo acotado y salida definida: tres ideas que sirven igual en un gráfico de precios que en un diagrama de arquitectura."
      }
    ],
    date: "11 de diciembre de 2026",
    published: true
  },
  {
    slug: "formulario-contacto-serverless",
    title: "Un formulario de contacto serverless sin abrirle la puerta al spam",
    excerpt:
      "Cloud Functions, validación en el servidor y secretos fuera del código.",
    category: "Cloud",
    readMin: 5,
    tags: ["serverless", "firebase", "seguridad"],
    blocks: [
      {
        type: "lead",
        text: "Un formulario de contacto parece lo más simple de un sitio. También es un punto público que cualquiera puede llamar, así que merece las mismas reglas que cualquier otra API."
      },
      { type: "h2", id: "arquitectura", text: "La arquitectura" },
      {
        type: "p",
        text: "En un sitio estático no hay servidor propio al que enviar el formulario. La solución es pequeña: el navegador hace un POST a una ruta del mismo dominio, Firebase Hosting la redirige a una Cloud Function y la función envía el correo con un proveedor como Resend."
      },
      {
        type: "code",
        file: "flujo.txt",
        code: "Navegador → POST /api/contact\nHosting   → Cloud Function\nFunción   → valida, limita y escapa\nResend    → correo a tu bandeja"
      },
      { type: "h2", id: "validacion", text: "1. Valida en el servidor" },
      {
        type: "p",
        text: "La validación del navegador es comodidad para quien escribe, no seguridad. Todo lo que llega a la función se trata como texto desconocido."
      },
      {
        type: "list",
        items: [
          "Acepta solo el método POST.",
          "Recorta cada campo a una longitud máxima.",
          "Quita los saltos de línea de lo que vaya a una cabecera, como el asunto.",
          "Escapa el contenido antes de meterlo en el HTML del correo."
        ]
      },
      { type: "h2", id: "spam", text: "2. Frena a los bots" },
      {
        type: "p",
        text: "Un campo oculto, llamado honeypot, atrapa a muchos bots sin pedirle nada a las personas: si llega relleno, respondes que todo fue bien y no envías nada. Súmale un límite de envíos por IP."
      },
      {
        type: "code",
        file: "contact.js",
        code: "if (body.website) {\n  return res.status(200).json({ ok: true });\n}"
      },
      {
        type: "callout",
        text: "Un límite guardado en memoria vale por instancia: ayuda, pero no es una garantía. Si el abuso importa, guárdalo en un almacén compartido."
      },
      {
        type: "h2",
        id: "secretos",
        text: "3. Los secretos, fuera del repositorio"
      },
      {
        type: "p",
        text: "La clave del proveedor de correo nunca va en el frontend ni en Git. Guárdala en el gestor de secretos de la plataforma y léela solo dentro de la función."
      },
      { type: "h2", id: "conclusion", text: "Conclusión" },
      {
        type: "p",
        text: "Validar, limitar y esconder las claves: tres hábitos que convierten un formulario en una API pequeña y bien cuidada."
      }
    ],
    date: "12 de diciembre de 2026",
    published: true
  },
  {
    slug: "sincronizar-datos-api-sin-duplicados",
    title: "Sincronizar datos de una API externa sin duplicar ni perder nada",
    excerpt:
      "Cursores, claves únicas y reintentos para sincronizaciones que se pueden repetir.",
    category: "Backend",
    readMin: 5,
    tags: ["integraciones", "apis", "backend"],
    blocks: [
      {
        type: "lead",
        text: "Traer datos de otro servicio es fácil la primera vez. Lo difícil es hacerlo cada pocos minutos, con fallos de red de por medio, y que tu base de datos siga diciendo la verdad."
      },
      { type: "h2", id: "repetible", text: "1. Que repetir no haga daño" },
      {
        type: "p",
        text: "Una sincronización va a ejecutarse dos veces sobre los mismos datos. Guarda el identificador que da el proveedor, ponle una restricción única y usa un upsert: si el registro existe, se actualiza; si no, se crea."
      },
      {
        type: "code",
        file: "upsert.sql",
        code: "INSERT INTO operaciones (cuenta_id, externo_id, importe, actualizado_en)\nVALUES ($1, $2, $3, $4)\nON CONFLICT (cuenta_id, externo_id)\nDO UPDATE SET importe = EXCLUDED.importe,\n              actualizado_en = EXCLUDED.actualizado_en;"
      },
      { type: "h2", id: "cursor", text: "2. Avanza con un cursor" },
      {
        type: "p",
        text: "Pedir todo el historial en cada pasada es lento y gasta tu cuota. Guarda hasta dónde llegaste y pide solo lo nuevo o lo modificado."
      },
      {
        type: "list",
        items: [
          "Avanza el cursor después de guardar la página, no antes.",
          "Pide un pequeño solape hacia atrás: el upsert absorbe los repetidos.",
          "Recorre todas las páginas antes de dar la pasada por terminada."
        ]
      },
      { type: "h2", id: "errores", text: "3. Espera los errores" },
      {
        type: "p",
        text: "Habrá límites de peticiones, tiempos de espera y respuestas a medias. Reintenta con esperas crecientes, respeta la cabecera Retry-After y distingue un fallo temporal de una credencial revocada, que no se arregla insistiendo."
      },
      {
        type: "callout",
        text: "Pide siempre el permiso mínimo. Si solo necesitas leer, usa credenciales de solo lectura."
      },
      { type: "h2", id: "conciliar", text: "4. Concilia de vez en cuando" },
      {
        type: "p",
        text: "El cursor no ve todo: algunos servicios borran o corrigen registros antiguos. Una tarea periódica que compare totales y rangos recientes detecta las diferencias antes que tu usuario."
      },
      { type: "h2", id: "conclusion", text: "Conclusión" },
      {
        type: "p",
        text: "Identificadores únicos, cursor prudente y reintentos con criterio. Con eso, una sincronización puede fallar a medias y recuperarse sola en la siguiente pasada."
      }
    ],
    date: "12 de diciembre de 2026",
    published: true
  },
  {
    slug: "programar-con-ia-devin-claude-jarvis",
    title: "Programar con IA: Devin, Claude y mi propio Jarvis",
    excerpt:
      "Cómo encajo la IA en el desarrollo sin soltar el criterio, y por qué estoy construyendo mi propio asistente.",
    category: "Proyectos",
    readMin: 4,
    tags: ["ia", "claude", "devin"],
    blocks: [
      {
        type: "lead",
        text: "La IA ya forma parte de mi forma de trabajar: uso Devin y Claude, y además estoy desarrollando mi propio asistente al estilo Jarvis."
      },
      {
        type: "h2",
        id: "herramientas",
        text: "Dos herramientas, una misma regla"
      },
      {
        type: "p",
        text: "Claude es el modelo de Anthropic; Devin, el agente de ingeniería de software de Cognition. Sirven para conversar sobre un problema, explorar código o encargar una tarea. La regla es la misma en todos los casos: lo que sale de ahí es una propuesta, y la responsabilidad sigue siendo de quien la entrega."
      },
      { type: "callout", text: "Delegar una tarea no es delegar el criterio." },
      {
        type: "h2",
        id: "encargar",
        text: "1. Encarga como a un compañero nuevo"
      },
      {
        type: "p",
        text: "Un agente no conoce tu proyecto ni lo que tienes en la cabeza. Cuanto más claro el encargo, menos hay que rehacer."
      },
      {
        type: "list",
        items: [
          "Explica el objetivo y el porqué, no solo el cambio.",
          "Di qué no debe tocar.",
          "Define cómo se comprueba que está terminado."
        ]
      },
      { type: "h2", id: "revisar", text: "2. Revisa antes de confiar" },
      {
        type: "p",
        text: "El código que compila puede estar mal. Lee el diff, ejecuta las pruebas y mira el resultado en la pantalla donde lo verá el usuario. Y cuida los permisos: una herramienta no necesita acceso a producción ni a tus claves para ayudarte a escribir una función."
      },
      { type: "h2", id: "jarvis", text: "3. Mi propio Jarvis" },
      {
        type: "p",
        text: "Además de usar asistentes de otros, estoy construyendo el mío. Sigue en desarrollo. Hacer uno propio obliga a responder preguntas que como usuario casi no te haces: qué puede hacer por su cuenta, a qué datos llega y cuándo tiene que pedir confirmación."
      },
      { type: "h2", id: "conclusion", text: "Conclusión" },
      {
        type: "p",
        text: "La IA acelera mucho, pero no decide qué vale la pena construir ni responde por ello. Si quieres integrar IA en tu producto o en tu forma de trabajar, hablemos."
      }
    ],
    date: "12 de diciembre de 2026",
    published: true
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
