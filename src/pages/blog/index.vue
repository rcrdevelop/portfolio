<template>
  <main id="main" class="wrap">
    <div class="bhead">
      <div class="eyebrow fd">BLOG</div>
      <h1 class="h1-lg fd" style="animation-delay: 0.1s"
        >Notas desde el <em>backend.</em></h1
      >
      <p class="lede fd" style="animation-delay: 0.2s; max-width: 640px">
        Aprendizajes sobre arquitectura, integraciones, cloud y la vida como dev
        freelance. Estos son los primeros temas que vienen en camino.
      </p>
    </div>

    <div class="bfilters" role="group" aria-label="Filtrar por categoría">
      <button
        v-for="c in cats"
        :key="c"
        type="button"
        class="btn btn--ghost"
        :aria-pressed="c === cat"
        @click="cat = c"
      >
        {{ c }}
      </button>
    </div>

    <div class="bgrid">
      <component
        :is="p.published ? 'router-link' : 'div'"
        v-for="(p, i) in list"
        :key="p.slug"
        v-bind="p.published ? { to: `/blog/${p.slug}` } : {}"
        class="tile bcard fd"
        :style="{ animationDelay: `${i * 0.07}s` }"
      >
        <div class="bcard__art">
          <PostCover :slug="p.slug" :label="p.title" />
        </div>
        <div class="bcard__body">
          <div class="bcard__meta mono">
            <span>{{ p.category }}</span>
            <span class="bcard__soon">{{
              p.published ? `${p.readMin} MIN` : "PRÓXIMAMENTE"
            }}</span>
          </div>
          <h2 class="bcard__title">{{ p.title }}</h2>
          <p class="bcard__ex">{{ p.excerpt }}</p>
        </div>
      </component>
    </div>

    <CtaBand
      title="¿Sobre qué te gustaría leer?"
      subtitle="Propón un tema y lo convierto en el próximo artículo."
      label="Proponer un tema"
    />
  </main>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import PostCover from "@/components/PostCover.vue";
import CtaBand from "@/components/CtaBand.vue";
import { SITE } from "@/config/site";
import { usePageMeta, webPageLd } from "@/composables/seo";
import { categories, visiblePosts } from "@/data/blog";

usePageMeta(
  "Blog",
  "Notas sobre backend, arquitectura, integraciones, cloud y la vida como desarrollador freelance, por Ricardo Contreras.",
  "/blog",
  {
    jsonLd: [
      webPageLd(
        "Blog",
        "Blog",
        "/blog",
        "Notas sobre backend, arquitectura, integraciones y cloud."
      ),
      {
        "@type": "ItemList",
        itemListElement: visiblePosts().map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE.url}/blog/${p.slug}`,
          name: p.title
        }))
      }
    ]
  }
);

const cats = ["Todos", ...categories];
const cat = ref("Todos");
const list = computed(() =>
  visiblePosts().filter(p => cat.value === "Todos" || p.category === cat.value)
);
</script>

<style scoped lang="scss">
.bhead {
  padding-top: 36px;
  padding-bottom: 24px;
}
.bfilters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 8px;
  padding-bottom: 32px;
}
.bgrid {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  padding-bottom: 88px;
}
.bcard {
  display: block;
  flex: 1 1 320px;
  max-width: 370px;
  min-width: 0;
  border-radius: 20px;
  overflow: hidden;
  color: var(--body);
}
.bcard__art {
  height: 150px;
  background: linear-gradient(135deg, #1b3a94, #0d0d10);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--f-serif);
  font-weight: 900;
  font-size: 80px;
  color: #ffffff30;
  letter-spacing: -3px;
}
.bcard__art.alt {
  background: linear-gradient(135deg, #14307a, #0d0d10);
}
.bcard__body {
  padding: 24px;
}
.bcard__meta {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  color: var(--ac);
}
.bcard__soon {
  color: var(--muted);
}
.bcard__title {
  font-family: var(--f-serif);
  font-size: 23px;
  line-height: 1.25;
  font-weight: 700;
  color: #fff;
  margin: 12px 0 10px;
}
.bcard__ex {
  font-size: 15px;
  line-height: 1.6;
  color: #b9b3a7;
  margin: 0;
}
// Móvil: mismo margen a ambos lados.
@media (max-width: 599px) {
  .bfilters {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
  }
  .bfilters .btn {
    min-width: 0;
    padding-inline: 6px;
  }
  .bcard {
    flex-basis: 100%;
    max-width: none;
  }
}
</style>
