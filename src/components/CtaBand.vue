<template>
  <section class="cta-band rv">
    <div style="flex: 1 1 360px">
      <div class="cta-band__title" style="flex: none">{{ title }}</div>
      <div v-if="subtitle" class="cta-band__sub">{{ subtitle }}</div>
    </div>
    <router-link :to="to" class="btn btn--dark">{{ label }}</router-link>
  </section>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string;
    subtitle?: string;
    label?: string;
    to?: string;
  }>(),
  { subtitle: "", label: "Escríbeme", to: "/contact" }
);
</script>

<style scoped>
.cta-band__sub {
  font-size: 17px;
  color: #fff;
  margin-top: 10px;
}
</style>
