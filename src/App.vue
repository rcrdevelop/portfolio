<template>
  <a class="skip" href="#main" @click.prevent="skipToMain"
    >Saltar al contenido</a
  >
  <q-layout view="hHh lpR fFf" class="rcr">
    <q-page-container>
      <SiteHeader />
      <router-view />
      <SiteFooter />
    </q-page-container>
  </q-layout>
  <CursorChip />
</template>

<script setup lang="ts">
import "@fontsource-variable/inter";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import SiteHeader from "@/components/SiteHeader.vue";
import SiteFooter from "@/components/SiteFooter.vue";
import CursorChip from "@/components/CursorChip.vue";

function skipToMain() {
  const m = document.querySelector("main");
  if (!m) return;
  m.setAttribute("tabindex", "-1");
  m.focus();
  m.scrollIntoView();
}
</script>

<style lang="scss">
.skip {
  position: fixed;
  left: 16px;
  top: -80px;
  z-index: 10000;
  padding: 14px 20px;
  min-height: 44px;
  background: #fff;
  color: #0a0a0a;
  font-weight: 600;
  border-radius: 10px;
  text-decoration: none;
  transition: top 0.15s;
}
.skip:focus {
  top: 16px;
  outline: 3px solid #1b3a94;
}
main:focus {
  outline: none;
}
</style>
