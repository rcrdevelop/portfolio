export const SITE = {
  brand: "rcrdevelop",
  name: "Ricardo Contreras",
  url: "https://rcrdevelop.dev",
  email: "contact@rcrdevelop.dev",
  location: { city: "Venezuela", tz: "GMT-4" },
  photo: "/images/ricardo.jpg",
  photo2: "/images/ricardo-2.jpg",
  photo3: "/images/ricardo-3.jpg",
  social: {
    github: "https://github.com/rcrdevelop",
    linkedin: "https://www.linkedin.com/in/rcrdevelop"
  },
  /** Endpoint que envía el formulario de contacto a Resend (ver /functions). */
  contactEndpoint: "/api/contact",
  legalUpdated: "11 de diciembre de 2026"
} as const;

export const NAV = [
  { label: "Inicio", to: "/" },
  { label: "Proyectos", to: "/projects" },
  { label: "Sobre mí", to: "/about" },
  { label: "Blog", to: "/blog" }
] as const;
