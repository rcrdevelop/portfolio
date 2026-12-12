<template>
  <div>
    <a
      v-if="featured"
      :href="featured.url"
      target="_blank"
      rel="noopener"
      class="tile feat"
    >
      <span class="sr-only">Visitar</span>
      <div class="feat__art" aria-hidden="true">
        <img
          v-if="featured.shot"
          :src="featured.shot"
          :srcset="srcset(featured.shot)"
          sizes="(max-width: 599px) calc(100vw - 40px), 560px"
          alt=""
          width="1200"
          height="750"
          :loading="priority ? 'eager' : 'lazy'"
          :fetchpriority="priority ? 'high' : undefined"
        />
        <template v-else>OVS</template>
      </div>
      <div class="feat__body">
        <span class="feat__badge">SaaS PROPIO · DESTACADO</span>
        <component :is="detailed ? 'h2' : 'h3'" class="feat__title">{{
          featured.name
        }}</component>
        <p class="feat__desc">{{ featured.description }}</p>
        <div class="feat__stack" lang="en">{{ featured.stack }}</div>
        <div class="feat__tags">
          <span v-for="f in featured.features" :key="f" class="chip">{{
            f
          }}</span>
        </div>
        <span class="feat__cta">Visitar {{ host(featured.url) }} →</span>
      </div>
    </a>

    <div class="pgrid">
      <article v-for="(p, i) in rest" :key="p.id" class="tile pcard">
        <div class="pcard__art" :class="{ alt: i % 2 }">
          <img
            v-if="p.shot"
            :src="p.shot"
            :srcset="srcset(p.shot)"
            sizes="(max-width: 599px) calc(100vw - 40px), 360px"
            :alt="`Portada de ${p.name}`"
            width="1200"
            height="750"
            loading="lazy"
          />
          <span v-else aria-hidden="true">{{ initials(p.name) }}</span>
        </div>
        <div class="pcard__body">
          <div class="pcard__cat">{{ p.category.toUpperCase() }}</div>
          <component :is="detailed ? 'h2' : 'h3'" class="pcard__name">{{
            p.name
          }}</component>
          <p class="pcard__desc">{{ p.description }}</p>
          <div class="pcard__stack" lang="en">{{ p.stack }}</div>
          <div v-if="detailed" class="pcard__tags">
            <span v-for="f in p.features" :key="f" class="chip chip--sm">{{
              f
            }}</span>
          </div>
          <div class="pcard__links">
            <a
              :href="p.url"
              target="_blank"
              rel="noopener"
              :aria-label="`${p.live ? 'Visitar sitio' : 'Ver demo'} de ${p.name}`"
              >{{ p.live ? "Visitar sitio" : "Ver demo" }} ↗</a
            >
            <a
              v-if="p.repo"
              :href="p.repo"
              target="_blank"
              rel="noopener"
              :aria-label="`Ver código de ${p.name}`"
              >Código ↗</a
            >
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { initials, projects } from "@/data/projects";

const props = defineProps<{
  detailed?: boolean;
  limit?: number;
  priority?: boolean;
}>();

const featured = computed(() => projects.find(p => p.featured));
const rest = computed(() => {
  const r = projects.filter(p => !p.featured);
  // limit = total de tarjetas visibles (destacado incluido)
  return props.limit
    ? r.slice(0, Math.max(props.limit - (featured.value ? 1 : 0), 0))
    : r;
});
const host = (u: string) => new URL(u).host;
const srcset = (shot: string) =>
  `${shot.replace(/\.webp$/, "-400.webp")} 400w, ${shot.replace(/\.webp$/, "-800.webp")} 800w, ${shot} 1200w`;
</script>

<style scoped lang="scss">
.feat {
  display: flex;
  flex-wrap: wrap;
  overflow: hidden;
  border-color: var(--ac);
  border-radius: 22px;
  margin-bottom: 20px;
  color: var(--body);
}
.feat__art img,
.pcard__art img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
  display: block;
}
.feat__art {
  overflow: hidden;
  flex: 1 1 340px;
  min-height: 260px;
  background: linear-gradient(135deg, var(--ac2), #0b1a44 70%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--f-serif);
  font-weight: 900;
  font-size: 110px;
  color: #ffffff33;
  letter-spacing: -4px;
}
.feat__body {
  flex: 1 1 400px;
  min-width: 0;
  padding: 32px;
}
.feat__badge {
  display: inline-block;
  font-family: var(--f-mono);
  font-size: 12px;
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--ac);
  color: #08080b;
  font-weight: 700;
}
.feat__title {
  font-family: var(--f-serif);
  font-size: 32px;
  font-weight: 900;
  color: #fff;
  margin: 14px 0 8px;
}
.feat__desc {
  font-size: 16px;
  line-height: 1.6;
  margin: 0;
}
.feat__stack {
  font-family: var(--f-mono);
  font-size: 13px;
  color: var(--ac);
  margin: 14px 0;
}
.feat__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}
.feat__cta {
  font-weight: 700;
  color: #fff;
}
.chip--sm {
  font-size: 12px;
  padding: 5px 10px;
}
.pgrid {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
}
.pcard {
  flex: 1 1 260px;
  min-width: 0;
  border-radius: 18px;
  overflow: hidden;
}
.pcard__art {
  height: 170px;
  overflow: hidden;
  background: linear-gradient(135deg, #1b3a94, #0d0d10);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--f-serif);
  font-weight: 900;
  font-size: 56px;
  color: #ffffff30;
  letter-spacing: -2px;
}
.pcard__art.alt {
  background: linear-gradient(135deg, #14307a, #0d0d10);
}
.pcard__body {
  padding: 20px;
}
.pcard__cat {
  font-family: var(--f-mono);
  font-size: 12px;
  color: var(--ac);
}
.pcard__name {
  font-family: var(--f-serif);
  font-size: 22px;
  font-weight: 700;
  color: #fff;
  margin: 6px 0;
}
.pcard__desc {
  font-size: 14.5px;
  color: var(--muted);
  line-height: 1.55;
  margin: 0 0 10px;
}
.pcard__stack {
  font-family: var(--f-mono);
  font-size: 12px;
  color: var(--body);
}
.pcard__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
}
.pcard__links {
  display: flex;
  gap: 18px;
  margin-top: 14px;
  font-weight: 700;
  font-size: 14px;
}
.pcard__links a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--ac);
}
</style>
