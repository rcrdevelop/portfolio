<template>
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
</script>
