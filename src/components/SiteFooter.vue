<template>
  <footer class="wrap ftr">
    <span
      >© {{ year }} rcrdevelop.dev · {{ SITE.location.city }} ({{
        SITE.location.tz
      }})</span
    >
    <nav class="ftr__links" aria-label="Pie de página">
      <router-link to="/">Inicio</router-link>
      <router-link to="/about">Sobre mí</router-link>
      <router-link to="/terms">Términos y condiciones</router-link>
      <router-link to="/privacy">Política de privacidad</router-link>
      <a :href="SITE.social.github" target="_blank" rel="noopener">GitHub</a>
      <a :href="SITE.social.linkedin" target="_blank" rel="noopener"
        >LinkedIn</a
      >
    </nav>
  </footer>
</template>

<script setup lang="ts">
import { SITE } from "@/config/site";

const year = new Date().getFullYear();
</script>

<style scoped lang="scss">
.ftr {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 16px;
  padding-top: 8px;
  padding-bottom: 40px;
  font-size: 14px;
  color: var(--muted);
}
.ftr__links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
}
.ftr__links a {
  color: var(--muted);
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}
.ftr__links a:hover {
  color: #fff;
}
</style>
