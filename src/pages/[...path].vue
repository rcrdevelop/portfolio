<template>
  <main id="main" class="wrap nf">
    <div class="nf__code serif" aria-hidden="true">404</div>
    <h1 class="h1-lg">Esta mano no existe.</h1>
    <p class="lede"
      >La página que buscas no está aquí. Vuelve al inicio y sigue
      explorando.</p
    >
    <router-link to="/" class="btn btn--primary">Ir al inicio</router-link>
  </main>
</template>

<script setup lang="ts">
import { usePageMeta } from "@/composables/seo";

usePageMeta("Página no encontrada", "La página que buscas no existe.", "/404", {
  noindex: true
});
</script>

<style scoped>
.nf {
  text-align: center;
  padding-top: 80px;
  padding-bottom: 120px;
}
.nf__code {
  font-weight: 900;
  font-size: clamp(5rem, 20vw, 11rem);
  line-height: 1;
  color: var(--ac);
}
</style>
