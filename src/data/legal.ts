export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
}

type Raw = [string, string, string[]][];

function toSections(raw: Raw): LegalSection[] {
  return raw.map(([id, title, paragraphs]) => ({ id, title, paragraphs }));
}

// NOTA: plantilla orientativa, no es asesoría legal. Revisar los marcadores
// [ENTRE CORCHETES] y validar el contenido antes de publicar.
const termsRaw: Raw = [
  [
    "aceptacion",
    "Aceptación y alcance",
    [
      "Al contratar mis servicios, solicitar una cotización o usar este sitio (rcrdevelop.dev) aceptas estos términos. Ricardo Contreras (“yo”) presta servicios de desarrollo de software como profesional independiente; tú eres la persona o empresa que contrata (“el cliente”).",
      "Estos términos aplican a todo trabajo, salvo que una propuesta o contrato firmado por ambas partes diga algo distinto; en ese caso, prevalece lo acordado por escrito."
    ]
  ],
  [
    "servicios",
    "Servicios",
    [
      "Ofrezco desarrollo fullstack: APIs y backends (Node.js, .NET, Spring Boot), interfaces web (Vue, Angular, React), bases de datos, integraciones con pasarelas de pago y plataformas de telefonía, y despliegue en la nube.",
      "Los servicios exactos de cada proyecto se describen en la propuesta aprobada."
    ]
  ],
  [
    "propuesta",
    "Propuesta, alcance y cambios",
    [
      "Cada proyecto empieza con una conversación y una propuesta escrita con alcance, entregables, precio y calendario estimado. El trabajo inicia cuando aceptas la propuesta y, si corresponde, pagas el anticipo.",
      "Todo lo que no esté en el alcance acordado es un cambio. Los cambios se cotizan por separado y solo se ejecutan con tu aprobación escrita (un correo es suficiente)."
    ]
  ],
  [
    "pagos",
    "Precios, anticipos y pagos",
    [
      "Salvo que la propuesta indique otra cosa: 50 % de anticipo para iniciar y 50 % contra entrega. Los proyectos largos pueden dividirse en hitos con pagos intermedios.",
      "Las facturas se pagan dentro de los 7 días siguientes a su emisión. Pasado ese plazo puedo pausar el trabajo hasta regularizar el pago. Los precios se expresan en USD (Dólares Estadounidenses) y los métodos de pago aceptados se indican en la propuesta. Comisiones bancarias o de plataformas de pago corren por cuenta del cliente."
    ]
  ],
  [
    "plazos",
    "Plazos y colaboración del cliente",
    [
      "Los plazos son estimados y dependen de que entregues a tiempo contenidos, accesos, credenciales y decisiones. Si hay retrasos de tu parte, el calendario se ajusta en la misma medida.",
      "Me comprometo a avisarte con anticipación si preveo un retraso por mi parte."
    ]
  ],
  [
    "revisiones",
    "Revisiones y aceptación",
    [
      "Cada entregable incluye dos rondas de revisión, salvo que la propuesta indique otra cantidad. Las revisiones corrigen o ajustan lo acordado; no son nuevas funciones.",
      "Si no recibo comentarios en 10 días hábiles tras una entrega, el entregable se considera aceptado."
    ]
  ],
  [
    "propiedad",
    "Propiedad intelectual",
    [
      "Cuando el pago total esté completo, te cedo los derechos de uso y explotación del código y materiales desarrollados específicamente para tu proyecto.",
      "Conservo la titularidad de mis herramientas, librerías, componentes y conocimientos previos o reutilizables. Las librerías y servicios de terceros mantienen sus propias licencias.",
      "Salvo que lo pidas por escrito, puedo mencionar el proyecto en mi portafolio de forma general, sin revelar información confidencial."
    ]
  ],
  [
    "confidencial",
    "Confidencialidad",
    [
      "Trato como confidencial toda la información no pública que me compartas (datos, accesos, procesos, código). Solo la uso para prestar el servicio y no la comparto con terceros sin tu permiso.",
      "Esta obligación continúa después de terminado el proyecto. No aplica a información que sea pública o que la ley me obligue a revelar."
    ]
  ],
  [
    "garantia",
    "Garantía y soporte",
    [
      "Después de la entrega final, corrijo sin costo los errores atribuibles a mi trabajo que reportes durante 30 días.",
      "La garantía no cubre nuevas funciones, cambios de alcance, fallos causados por servicios de terceros, modificaciones hechas por otras personas ni problemas de infraestructura ajena. El soporte posterior se puede contratar por horas."
    ]
  ],
  [
    "terceros",
    "Servicios de terceros y cuentas",
    [
      "Los proyectos pueden depender de servicios externos (hosting, nube, pasarelas de pago, plataformas de telefonía, APIs, dominios). Sus costos, licencias y condiciones son responsabilidad del cliente, y las cuentas deben estar a tu nombre.",
      "No controlo la disponibilidad ni los cambios de esos servicios, y no respondo por interrupciones o modificaciones que ocurran en ellos."
    ]
  ],
  [
    "horas",
    "Modalidad por horas o retainer",
    [
      "En esta modalidad se acuerda una tarifa por hora o una bolsa de horas mensual. Te comparto un reporte con las horas utilizadas y las tareas realizadas.",
      "Las horas no consumidas en un mes no se acumulan, salvo acuerdo escrito. Cualquiera de las partes puede terminar el acuerdo con 15 días de aviso por escrito."
    ]
  ],
  [
    "cancelacion",
    "Cancelación y reembolsos",
    [
      "Puedes cancelar un proyecto en cualquier momento por escrito. Facturaré el trabajo realizado hasta la fecha, y el anticipo cubre primero ese trabajo.",
      "Una vez iniciado el proyecto, el anticipo no es reembolsable, salvo que yo incumpla gravemente lo acordado. Si cancelo yo, devolveré la parte del anticipo correspondiente al trabajo no realizado."
    ]
  ],
  [
    "responsabilidad",
    "Limitación de responsabilidad",
    [
      "Hago mi mejor trabajo con buenas prácticas profesionales, pero no puedo garantizar que el software esté libre de todo error ni que logre resultados de negocio específicos.",
      "En la medida que la ley lo permita, mi responsabilidad total por cualquier reclamo se limita al monto que hayas pagado por el servicio que originó el reclamo. No respondo por lucro cesante, pérdida de datos ni daños indirectos."
    ]
  ],
  [
    "datos",
    "Protección de datos",
    [
      "Los datos personales que me compartas (nombre, correo, información del proyecto) se usan únicamente para responderte, preparar propuestas y prestar el servicio. No los vendo ni los cedo a terceros.",
      "Si el proyecto implica tratar datos de tus usuarios, tú eres responsable de contar con las bases legales y avisos de privacidad que correspondan; yo aplicaré medidas razonables de seguridad en mi trabajo. Puedes pedirme acceso, corrección o eliminación de tus datos escribiendo a contact@rcrdevelop.dev."
    ]
  ],
  [
    "ley",
    "Ley aplicable y disputas",
    [
      "Estos términos se rigen por las leyes de Venezuela. Antes de acudir a instancias formales, intentaremos resolver cualquier desacuerdo hablando de buena fe durante al menos 15 días.",
      "Si no hay acuerdo, las partes se someten a los tribunales competentes de Caracas, Venezuela."
    ]
  ],
  [
    "cambios",
    "Cambios a estos términos",
    [
      "Puedo actualizar estos términos. La versión vigente es la publicada en este sitio, con su fecha de actualización. Los cambios no afectan a proyectos ya aceptados, que se rigen por la versión vigente al momento de la propuesta."
    ]
  ],
  [
    "contacto",
    "Contacto",
    [
      "Para cualquier consulta sobre estos términos escríbeme a contact@rcrdevelop.dev."
    ]
  ]
];

const privacyRaw: Raw = [
  [
    "responsable",
    "Quién es el responsable",
    [
      "El responsable del tratamiento de tus datos es Ricardo Contreras, desarrollador freelance, titular de rcrdevelop.dev. Puedes contactarme en contact@rcrdevelop.dev."
    ]
  ],
  [
    "datos",
    "Qué datos recopilo",
    [
      "Solo los que tú me das: nombre, correo electrónico y la información que incluyas al escribirme sobre un proyecto (descripción, presupuesto, plazos, enlaces).",
      "Durante un proyecto también puedo recibir accesos, credenciales y datos de tu negocio. Los trato como información confidencial según los Términos y condiciones.",
      "Este sitio es informativo y no pide registro ni crea cuentas de usuario. [CONFIRMAR: cookies o analítica que use el sitio]"
    ]
  ],
  [
    "finalidad",
    "Para qué los uso",
    [
      "Responder tus mensajes, preparar propuestas, prestar el servicio contratado, facturar y cumplir obligaciones legales.",
      "No uso tus datos para publicidad de terceros, no los vendo y no los cedo a terceros con fines comerciales."
    ]
  ],
  [
    "base",
    "Base legal",
    [
      "Trato tus datos porque me los entregas voluntariamente para pedir información o contratar un servicio, y porque son necesarios para ejecutar el contrato o cumplir obligaciones legales aplicables."
    ]
  ],
  [
    "conservacion",
    "Cuánto tiempo los conservo",
    [
      "Mensajes de consulta sin contratación: hasta 12 meses. Datos de clientes: durante la relación contractual y el tiempo que exija la ley para facturación y obligaciones fiscales. Pasado ese tiempo los elimino o anonimizo."
    ]
  ],
  [
    "terceros",
    "Con quién los comparto",
    [
      "Solo con proveedores necesarios para prestar el servicio: correo electrónico, almacenamiento, hosting y herramientas de gestión de proyectos. Cada uno trata los datos según sus propias políticas.",
      "Podría compartir datos con autoridades si la ley me lo exige."
    ]
  ],
  [
    "seguridad",
    "Cómo los protejo",
    [
      "Uso medidas razonables: cuentas con contraseñas robustas, autenticación en dos pasos cuando está disponible, acceso limitado y comunicaciones cifradas. Ningún sistema es 100 % infalible; si ocurre un incidente que te afecte, te avisaré sin demora indebida."
    ]
  ],
  [
    "derechos",
    "Tus derechos",
    [
      "Puedes pedirme acceso, rectificación, eliminación u oposición al tratamiento de tus datos, así como una copia de ellos. Escríbeme a contact@rcrdevelop.dev y respondo en un plazo máximo de 30 días."
    ]
  ],
  [
    "menores",
    "Menores de edad",
    [
      "Mis servicios están dirigidos a personas y empresas adultas. No recopilo conscientemente datos de menores."
    ]
  ],
  [
    "internacional",
    "Transferencias internacionales",
    [
      "Trabajo en remoto y algunos proveedores pueden estar en otros países. Procuro elegir proveedores con medidas de seguridad adecuadas."
    ]
  ],
  [
    "cambios",
    "Cambios a esta política",
    [
      "Puedo actualizarla. La versión vigente es la publicada aquí, con su fecha de actualización."
    ]
  ],
  [
    "contacto",
    "Contacto",
    [
      "Para cualquier consulta sobre privacidad escríbeme a contact@rcrdevelop.dev."
    ]
  ]
];

export const termsSections = toSections(termsRaw);
export const privacySections = toSections(privacyRaw);
