"use strict";

const { onRequest } = require("firebase-functions/v2/https");
const { defineSecret, defineString } = require("firebase-functions/params");

// Secreto: firebase functions:secrets:set RESEND_API_KEY
const RESEND_API_KEY = defineSecret("RESEND_API_KEY");
// Parámetros opcionales (se piden en el deploy o van en functions/.env)
const CONTACT_TO = defineString("CONTACT_TO", {
  default: "contact@rcrdevelop.dev"
});
// El dominio del remitente debe estar verificado en Resend.
const CONTACT_FROM = defineString("CONTACT_FROM", {
  default: "RCR Develop <onboarding@resend.dev>"
});

const ALLOWED_ORIGINS = [
  "https://rcrdevelop.dev",
  "https://www.rcrdevelop.dev"
];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TYPES = ["", "Proyecto cerrado", "Horas / retainer"];

// Límite best-effort por IP (por instancia): 5 envíos / hora.
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < 3600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = s =>
  String(s).replace(
    /[&<>"']/g,
    c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]
  );
const oneLine = s =>
  String(s)
    .replace(/[\r\n]+/g, " ")
    .trim();

exports.contact = onRequest(
  {
    secrets: [RESEND_API_KEY],
    region: "us-central1",
    cors: ALLOWED_ORIGINS,
    maxInstances: 5,
    timeoutSeconds: 15
  },
  async (req, res) => {
    if (req.method !== "POST") {
      res.status(405).json({ error: "Método no permitido." });
      return;
    }

    const body = typeof req.body === "object" && req.body ? req.body : {};
    // Honeypot: si un bot lo rellena, respondemos OK sin enviar nada.
    if (body.website) {
      res.status(200).json({ ok: true });
      return;
    }

    const name = oneLine(body.name || "").slice(0, 120);
    const email = oneLine(body.email || "").slice(0, 200);
    const type = TYPES.includes(body.type) ? body.type : "";
    const message = String(body.message || "")
      .trim()
      .slice(0, 5000);

    if (!name || !EMAIL_RE.test(email) || message.length < 10) {
      res.status(400).json({ error: "Revisa los datos del formulario." });
      return;
    }
    if (limited(req.ip || "unknown")) {
      res
        .status(429)
        .json({ error: "Demasiados envíos. Inténtalo más tarde." });
      return;
    }

    const html = `
      <h2>Nuevo mensaje desde rcrdevelop.dev</h2>
      <p><strong>Nombre:</strong> ${esc(name)}<br>
      <strong>Correo:</strong> ${esc(email)}<br>
      <strong>Modalidad:</strong> ${esc(type || "Sin definir")}</p>
      <p style="white-space:pre-wrap">${esc(message)}</p>`;
    const text = `Nombre: ${name}\nCorreo: ${email}\nModalidad: ${type || "Sin definir"}\n\n${message}`;

    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY.value()}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: CONTACT_FROM.value(),
          to: [CONTACT_TO.value()],
          reply_to: email,
          subject: `Contacto web: ${name}`.slice(0, 150),
          html,
          text
        })
      });
      if (!r.ok) {
        console.error("Resend error", r.status, await r.text());
        res.status(502).json({ error: "No se pudo enviar el mensaje." });
        return;
      }
      res.status(200).json({ ok: true });
    } catch (err) {
      console.error("Resend request failed", err);
      res.status(502).json({ error: "No se pudo enviar el mensaje." });
    }
  }
);
