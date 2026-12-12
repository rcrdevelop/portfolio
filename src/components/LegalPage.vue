<template>
  <main id="main">
    <div class="wrap lhead">
      <div class="eyebrow fd">LEGAL</div>
      <h1 class="h1-lg fd" style="animation-delay: 0.1s">{{ title }}</h1>
      <p class="lede fd" style="animation-delay: 0.2s; max-width: 720px">{{
        intro
      }}</p>
      <div class="lhead__date mono fd" style="animation-delay: 0.3s">
        Última actualización: {{ SITE.legalUpdated }}
      </div>
    </div>

    <div class="wrap lbody">
      <nav class="toc lbody__toc" aria-label="Índice">
        <div class="lbody__toc-h mono">ÍNDICE</div>
        <a v-for="(s, i) in sections" :key="s.id" :href="`#${s.id}`"
          >{{ i + 1 }}. {{ s.title }}</a
        >
      </nav>
      <div class="lbody__txt prose">
        <section v-for="(s, i) in sections" :id="s.id" :key="s.id" class="lsec">
          <h2 class="lsec__h">
            <span class="lsec__n mono">{{ i + 1 }}</span
            >{{ s.title }}
          </h2>
          <p v-for="(p, j) in s.paragraphs" :key="j">{{ p }}</p>
        </section>
      </div>
    </div>

    <div class="wrap">
      <CtaBand :title="ctaTitle" label="Escríbeme" />
    </div>
  </main>
</template>

<script setup lang="ts">
import CtaBand from "@/components/CtaBand.vue";
import { SITE } from "@/config/site";
import type { LegalSection } from "@/data/legal";

defineProps<{
  title: string;
  intro: string;
  ctaTitle: string;
  sections: LegalSection[];
}>();
</script>

<style scoped lang="scss">
.lhead {
  padding-top: 36px;
  padding-bottom: 8px;
}
.lhead__date {
  font-size: 13px;
  color: var(--muted);
  margin-top: 18px;
}
.lbody {
  display: flex;
  flex-wrap: wrap;
  gap: 56px;
  padding-top: 48px;
  padding-bottom: 72px;
  align-items: flex-start;
}
.lbody__toc {
  flex: 0 1 270px;
  min-width: 220px;
  position: sticky;
  top: 24px;
}
.lbody__toc-h {
  font-size: 12px;
  letter-spacing: 2px;
  color: var(--muted);
  margin-bottom: 12px;
}
.lbody__txt {
  flex: 1 1 560px;
  min-width: 0;
}
.lsec {
  padding: 0 0 38px;
  scroll-margin-top: 24px;
}
.lsec__h {
  font-family: var(--f-serif);
  font-size: 30px;
  letter-spacing: -0.5px;
  margin: 0 0 14px;
  color: #fff;
}
.lsec__n {
  color: var(--ac);
  font-size: 18px;
  margin-right: 10px;
}
@media (max-width: 859px) {
  .lbody__toc {
    position: static;
  }
}
</style>
