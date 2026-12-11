<template>
  <form class="cf" novalidate @submit.prevent="submit">
    <p class="cf__req"><span aria-hidden="true">*</span> Campo obligatorio</p>
    <div class="cf__row">
      <div class="field">
        <label for="cf-name"
          >NOMBRE <span aria-hidden="true" class="req">*</span></label
        >
        <input
          id="cf-name"
          v-model.trim="form.name"
          type="text"
          autocomplete="name"
          maxlength="120"
          required
          :aria-invalid="!!errors.name"
          :aria-describedby="errors.name ? 'cf-name-err' : undefined"
        />
        <span v-if="errors.name" id="cf-name-err" class="field__err">{{
          errors.name
        }}</span>
      </div>
      <div class="field">
        <label for="cf-email"
          >CORREO <span aria-hidden="true" class="req">*</span></label
        >
        <input
          id="cf-email"
          v-model.trim="form.email"
          type="email"
          autocomplete="email"
          maxlength="200"
          required
          :aria-invalid="!!errors.email"
          :aria-describedby="errors.email ? 'cf-email-err' : undefined"
        />
        <span v-if="errors.email" id="cf-email-err" class="field__err">{{
          errors.email
        }}</span>
      </div>
    </div>

    <div class="field">
      <label for="cf-type">¿CÓMO QUIERES TRABAJAR?</label>
      <select id="cf-type" v-model="form.type">
        <option value="">Aún no lo sé</option>
        <option>Proyecto cerrado</option>
        <option>Horas / retainer</option>
      </select>
    </div>

    <div class="field">
      <label for="cf-msg"
        >MENSAJE <span aria-hidden="true" class="req">*</span></label
      >
      <textarea
        id="cf-msg"
        v-model.trim="form.message"
        maxlength="5000"
        required
        :aria-invalid="!!errors.message"
        :aria-describedby="errors.message ? 'cf-msg-err' : undefined"
      ></textarea>
      <span v-if="errors.message" id="cf-msg-err" class="field__err">{{
        errors.message
      }}</span>
    </div>

    <!-- Honeypot: los humanos no lo ven ni lo rellenan -->
    <div class="cf__hp" aria-hidden="true">
      <label for="cf-web">No rellenar</label>
      <input
        id="cf-web"
        v-model="form.website"
        type="text"
        tabindex="-1"
        autocomplete="off"
      />
    </div>

    <div class="cf__consent">
      <input
        id="cf-consent"
        v-model="form.consent"
        type="checkbox"
        :aria-invalid="!!errors.consent"
        :aria-describedby="errors.consent ? 'cf-consent-err' : undefined"
        aria-required="true"
      />
      <label for="cf-consent">
        He leído la
        <router-link to="/privacy">política de privacidad</router-link> y acepto
        que use estos datos para responderte.
      </label>
    </div>
    <span v-if="errors.consent" id="cf-consent-err" class="field__err">{{
      errors.consent
    }}</span>

    <div class="cf__actions">
      <button
        class="btn btn--primary"
        type="submit"
        :disabled="status === 'sending'"
      >
        {{ status === "sending" ? "Enviando…" : "Enviar mensaje" }}
      </button>
      <span class="cf__alt"
        >o escribe a
        <a :href="`mailto:${SITE.email}`">{{ SITE.email }}</a></span
      >
    </div>

    <p v-if="status === 'ok'" class="cf__msg cf__msg--ok" role="status">
      ¡Mensaje enviado! Te respondo en menos de 24 horas.
    </p>
    <p v-if="status === 'error'" class="cf__msg cf__msg--err" role="alert">
      {{ serverError }}
    </p>
  </form>
</template>

<script setup lang="ts">
import { nextTick, reactive, ref } from "vue";
import { SITE } from "@/config/site";

const form = reactive({
  name: "",
  email: "",
  type: "",
  message: "",
  website: "",
  consent: false
});
const errors = reactive({ name: "", email: "", message: "", consent: "" });
const status = ref<"idle" | "sending" | "ok" | "error">("idle");
const serverError = ref("");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(): boolean {
  errors.name = form.name ? "" : "Escribe tu nombre.";
  errors.email = EMAIL_RE.test(form.email) ? "" : "Escribe un correo válido.";
  errors.message =
    form.message.length >= 10
      ? ""
      : "Cuéntame un poco más (mínimo 10 caracteres).";
  errors.consent = form.consent
    ? ""
    : "Necesito tu consentimiento para responderte.";
  const first = (
    [
      ["name", "cf-name"],
      ["email", "cf-email"],
      ["message", "cf-msg"],
      ["consent", "cf-consent"]
    ] as const
  ).find(([k]) => errors[k]);
  if (first) void nextTick(() => document.getElementById(first[1])?.focus());
  return !first;
}

async function submit() {
  if (status.value === "sending" || !validate()) return;
  status.value = "sending";
  serverError.value = "";
  try {
    const res = await fetch(SITE.contactEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        type: form.type,
        message: form.message,
        website: form.website
      })
    });
    const data = (await res.json().catch(() => null)) as {
      ok?: boolean;
      error?: string;
    } | null;
    if (!res.ok || !data?.ok) {
      throw new Error(data?.error || "No se pudo enviar el mensaje.");
    }
    status.value = "ok";
    form.name = form.email = form.type = form.message = "";
    form.consent = false;
  } catch (e) {
    status.value = "error";
    serverError.value = `${
      e instanceof Error ? e.message : "No se pudo enviar."
    } Inténtalo de nuevo o escríbeme a ${SITE.email}.`;
  }
}
</script>

<style scoped lang="scss">
.cf__req {
  margin: 0 0 4px;
  font-size: 13px;
  color: var(--muted);
}
.req {
  color: var(--ac);
}
.cf {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.cf__row {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}
.cf__row > .field {
  flex: 1 1 240px;
}
.cf__hp {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}
.cf__consent {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  font-size: 15px;
  line-height: 1.5;
  color: var(--body);
}
.cf__consent input {
  width: 22px;
  height: 22px;
  margin-top: 2px;
  accent-color: #7cc4ff;
  flex: none;
}
.cf__consent a {
  color: var(--ac);
  text-decoration: underline;
}
.cf__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}
.cf__alt {
  font-size: 15px;
  color: var(--muted);
}
.cf__alt a {
  color: var(--ac);
}
.cf__msg {
  margin: 0;
  padding: 14px 18px;
  border-radius: 10px;
  font-size: 16px;
}
.cf__msg--ok {
  background: #0f2a1d;
  border: 1px solid #6ee7a8;
  color: #c9f7de;
}
.cf__msg--err {
  background: #2a1010;
  border: 1px solid #ff8a8a;
  color: #ffd4d4;
}
</style>
