export interface Project {
  id: number;
  name: string;
  category: string;
  stack: string;
  description: string;
  features: string[];
  url: string;
  repo?: string;
  shot?: string;
  featured?: boolean;
  /** Producto en producción (no es una demo). */
  live?: boolean;
}

export const projects: Project[] = [
  {
    id: 8,
    name: "OVS — Shopify Image Optimizer",
    category: "SaaS propio",
    stack: "Next.js · Firebase · Vertex AI · Shopify API",
    description:
      "SaaS propio para tiendas Shopify: conversión masiva de imágenes a WebP y alt text generado con IA, con backups automáticos y rollback de un clic.",
    features: ["WebP Bulk", "AI Alt Text", "Auto-backup", "Rollback"],
    url: "https://ovs.3xerries.tech",
    shot: "/images/projects/live-ovs.webp",
    featured: true,
    live: true
  },
  {
    id: 9,
    name: "NovaTrade Journal",
    category: "SaaS propio",
    stack: "Trading Journal SaaS — MT4/MT5/cTrader + crypto exchanges",
    description:
      "SaaS propio de trading journal: auto-sync read-only de operaciones, Radar con 52 checks de leaks, backtesting con replay y ROI real por prop firm. Bilingüe EN/ES.",
    features: ["Auto-sync", "Radar", "Backtesting", "Prop Firms"],
    url: "https://www.novatradejournal.com",
    shot: "/images/projects/live-novatrade.webp",
    live: true
  },
  {
    id: 1,
    name: "Plataforma HUD Poker",
    category: "Dashboard",
    stack: "C# .NET + MongoDB",
    description:
      "Dashboard en tiempo real para análisis de juego de poker con estadísticas avanzadas y reproductor de manos.",
    features: ["Real-time", "Analytics", "Data Visualization", "Desktop App"],
    url: "https://hud-rcr.web.app",
    repo: "https://github.com/rcrdevelop/rcr-poker-hud",
    shot: "/images/projects/live-hud.webp"
  },
  {
    id: 2,
    name: "Sistema Inmobiliario",
    category: "Dashboard",
    stack: "PHP + MariaDB + DocuSign",
    description:
      "Plataforma para gestión de propiedades con firma digital de contratos integrada.",
    features: ["CRUD", "DocuSign", "PDF Generation", "Email Automation"],
    url: "https://real-state-rcr.web.app",
    repo: "https://github.com/rcrdevelop/rcr-real-estate",
    shot: "/images/projects/live-real-estate.webp"
  },
  {
    id: 3,
    name: "Tienda Shopify",
    category: "Ecommerce",
    stack: "Shopify Liquid + Dawn Theme",
    description:
      "Tema personalizado para tienda online con carrito optimizado y checkout mejorado.",
    features: [
      "Responsive",
      "Fast Checkout",
      "Product Filters",
      "SEO Optimized"
    ],
    url: "https://headless-rcr.web.app",
    repo: "https://github.com/rcrdevelop/rcr-shopify-headless",
    shot: "/images/projects/live-headless.webp"
  },
  {
    id: 4,
    name: "Plataforma de Telefonía",
    category: "Dashboard",
    stack: "Angular + Spring Boot + MariaDB",
    description:
      "Sistema completo de números temporales con integración de múltiples pasarelas de pago.",
    features: [
      "Multi-payment",
      "SMS Integration",
      "User Management",
      "Billing"
    ],
    url: "https://rcr-phone.web.app",
    repo: "https://github.com/rcrdevelop/rcr-telephony",
    shot: "/images/projects/live-phone.webp"
  },
  {
    id: 5,
    name: "App Migo - Niños",
    category: "Web App",
    stack: "Vue.js + Vuetify + Node.js + MongoDB",
    description:
      "Aplicación web interactiva para que niños expresen sus emociones a través de juegos.",
    features: [
      "Interactive UI",
      "Gamification",
      "Progress Tracking",
      "Responsive"
    ],
    url: "https://migo-rcr.web.app",
    repo: "https://github.com/rcrdevelop/rcr-migo-kids",
    shot: "/images/projects/live-migo.webp"
  },
  {
    id: 6,
    name: "Sistema de Aerolínea",
    category: "Dashboard",
    stack: "React + Node.js + MongoDB",
    description:
      "Plataforma de búsqueda y reserva de vuelos con sistema de paginación avanzado.",
    features: ["Flight Search", "Booking System", "Pagination", "Filters"],
    url: "https://skybook-rcr.web.app",
    repo: "https://github.com/rcrdevelop/rcr-airline-booking",
    shot: "/images/projects/live-skybook.webp"
  },
  {
    id: 7,
    name: "Buscador de Videos",
    category: "Web App",
    stack: "Vue.js + Vuetify + MongoDB",
    description: "Plataforma de búsqueda con respuestas tipo YouTube.",
    features: ["Search Engine", "Video Player", "Recommendations", "Comments"],
    url: "https://video-hub-rcr.web.app",
    repo: "https://github.com/rcrdevelop/rcr-video-hub",
    shot: "/images/projects/live-video.webp"
  }
];

export function initials(name: string): string {
  return name
    .split(" ")
    .filter(w => /^[A-ZÁÉÍÓÚ]/.test(w))
    .slice(0, 2)
    .map(w => w[0])
    .join("");
}
