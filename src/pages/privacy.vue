<template>
  <LegalPage
    title="Política de privacidad"
    intro="Qué datos tuyos uso, para qué y cómo puedes controlarlos. Sin letra pequeña."
    cta-title="¿Dudas sobre tus datos?"
    :sections="privacySections"
  />
</template>

<script setup lang="ts">
import LegalPage from "@/components/LegalPage.vue";
import { usePageMeta } from "@/composables/seo";
import { privacySections } from "@/data/legal";

usePageMeta(
  "Política de privacidad",
  "Cómo trato los datos personales que compartes al contactarme o contratar mis servicios: finalidad, conservación, derechos y seguridad.",
  "/privacy"
);
</script>
