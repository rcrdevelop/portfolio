<template>
  <LegalPage
    title="Términos y condiciones"
    intro="Reglas claras para trabajar juntos. Léelas con calma; si algo no queda claro, escríbeme antes de empezar."
    cta-title="¿Dudas sobre estos términos?"
    :sections="termsSections"
  />
</template>

<script setup lang="ts">
import LegalPage from "@/components/LegalPage.vue";
import { usePageMeta } from "@/composables/seo";
import { termsSections } from "@/data/legal";

usePageMeta(
  "Términos y condiciones",
  "Términos y condiciones para contratar servicios de desarrollo con Ricardo Contreras: alcance, pagos, revisiones, propiedad intelectual y garantía.",
  "/terms"
);
</script>
