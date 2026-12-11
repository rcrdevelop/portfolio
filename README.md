# rcrdevelop (rcrdevelop)

## Install the dependencies

```bash
pnpm install
# or: yarn/npm/bun install
```

### Start the app in development mode (HMR, error reporting, etc.)

```bash
quasar dev
```

### Format & Lint the files

```bash
pnpm run lint
# or: yarn/npm/bun run lint
```

...or just check formatting & linting:

```bash
pnpm run lint:check
# or: yarn/npm/bun run lint:check
```

### Build the app for production

```bash
quasar build
```

### Customize the configuration

See [Configuring quasar.config.js](https://v2.quasar.dev/quasar-cli-vite/quasar-config-file).

## Formulario de contacto (Resend)

El formulario (`src/components/ContactForm.vue`) hace `POST /api/contact`. Firebase
Hosting reescribe esa ruta a la Cloud Function `contact` (`functions/index.js`),
que valida los datos y envía el correo con la API de [Resend](https://resend.com).

```bash
# 1. Guardar la API key como secreto (no va en el repo)
firebase functions:secrets:set RESEND_API_KEY

# 2. (Opcional) functions/.env — destinatario y remitente
#    CONTACT_TO=contact@rcrdevelop.dev
#    CONTACT_FROM=RCR Develop <contact@rcrdevelop.dev>   # dominio verificado en Resend

# 3. Desplegar hosting + función
pnpm deploy   # o: quasar build && firebase deploy
```

Incluye honeypot anti-bots, límite de 5 envíos/hora por IP y `reply_to` con el
correo de quien escribe. Si ya tienes otro endpoint, cambia `contactEndpoint` en
`src/config/site.ts`.
