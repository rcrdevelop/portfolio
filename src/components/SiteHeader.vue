<template>
  <header class="hdr wrap">
    <router-link to="/" class="hdr__brand">
      <RcrLogo :size="42" />
      <span class="hdr__name">RCR<span>develop</span></span>
    </router-link>

    <button
      class="hdr__toggle"
      type="button"
      :aria-expanded="open"
      aria-controls="main-nav"
      @click="open = !open"
      ref="toggleEl"
    >
      <span class="sr-only">Menú</span>
      <svg
        class="hdr__icon"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        aria-hidden="true"
      >
        <path v-if="open" d="M5 5l14 14M19 5L5 19" />
        <path v-else d="M4 7h16M4 12h16M4 17h16" />
      </svg>
    </button>

    <div id="main-nav" class="hdr__menu" :class="{ 'is-open': open }">
      <nav class="hdr__nav" aria-label="Principal">
        <router-link
          v-for="n in NAV"
          :key="n.to"
          :to="n.to"
          class="nl"
          :active-class="n.to === '/' ? '' : 'router-link-exact-active'"
          >{{ n.label }}</router-link
        >
      </nav>
      <router-link to="/contact" class="btn btn--primary">Hablemos</router-link>
    </div>
  </header>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import RcrLogo from "@/components/RcrLogo.vue";
import { NAV } from "@/config/site";

const open = ref(false);
const toggleEl = ref<HTMLButtonElement | null>(null);
function onKey(e: KeyboardEvent) {
  if (e.key === "Escape" && open.value) {
    open.value = false;
    toggleEl.value?.focus();
  }
}
onMounted(() => document.addEventListener("keydown", onKey));
onBeforeUnmount(() => document.removeEventListener("keydown", onKey));
const route = useRoute();
watch(
  () => route.fullPath,
  () => (open.value = false)
);
</script>

<style scoped lang="scss">
.hdr {
  position: relative;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  padding-top: 26px;
  padding-bottom: 26px;
}
.hdr__brand {
  display: flex;
  align-items: center;
  gap: 12px;
}
.hdr__name {
  font-family: "Inter Variable", Inter, system-ui, sans-serif;
  font-weight: 800;
  letter-spacing: -0.01em;
  font-size: 24px;
  color: #fff;
}
.hdr__name span {
  color: var(--ac);
}
.hdr__menu {
  display: flex;
  align-items: center;
  gap: 28px;
}
.hdr__nav {
  display: flex;
  align-items: center;
  gap: 24px;
  font-size: 15px;
}
.hdr__toggle {
  display: none;
  background: none;
  border: 1px solid var(--line-hi);
  border-radius: 10px;
  color: #fff;
  width: 48px;
  height: 48px;
  cursor: pointer;
  align-items: center;
  justify-content: center;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
@media (max-width: 859px) {
  .hdr__toggle {
    display: inline-flex;
  }
  .hdr__menu {
    display: none;
    position: absolute;
    top: calc(100% - 10px);
    left: 32px;
    right: 32px;
    box-shadow: 0 24px 60px #000c;
    flex-direction: column;
    align-items: stretch;
    gap: 18px;
    padding: 20px;
    background: #0e0e15;
    border: 1px solid var(--line-hi);
    border-radius: 16px;
  }
  .hdr__menu.is-open {
    display: flex;
    animation: fade 0.3s both;
  }
  .hdr__nav {
    flex-direction: column;
    align-items: flex-start;
    gap: 18px;
    font-size: 17px;
  }
}
</style>

<style lang="scss">
@media (max-width: 599px) {
  .hdr__menu {
    left: 20px !important;
    right: 20px !important;
  }
}
</style>
