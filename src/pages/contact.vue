<template>
  <main id="main" class="wrap">
    <div class="chead">
      <div class="eyebrow fd">CONTACTO</div>
      <h1 class="h1-lg fd" style="animation-delay: 0.1s">
        Hablemos de tu <em>proyecto.</em>
      </h1>
    </div>
    <ContactSection />
  </main>
</template>

<script setup lang="ts">
import ContactSection from "@/components/ContactSection.vue";
import { usePageMeta, webPageLd } from "@/composables/seo";

usePageMeta(
  "Contacto",
  "Cuéntame qué quieres construir. Respondo en menos de 24 horas con un plan claro.",
  "/contact",
  {
    jsonLd: [
      webPageLd(
        "ContactPage",
        "Contacto",
        "/contact",
        "Contacto con Ricardo Contreras."
      )
    ]
  }
);
</script>

<style scoped>
.chead {
  padding-top: 36px;
  padding-bottom: 8px;
}
</style>
