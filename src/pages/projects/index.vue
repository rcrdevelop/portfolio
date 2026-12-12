<template>
  <main id="main" class="wrap">
    <div class="phead">
      <div class="eyebrow fd">PORTAFOLIO</div>
      <h1 class="h1-lg fd" style="animation-delay: 0.1s"
        >Proyectos <em>reales.</em></h1
      >
      <p class="lede fd" style="animation-delay: 0.2s; max-width: 640px">
        Proyectos desplegados a lo largo de 6+ años: SaaS propios, dashboards,
        e-commerce, telefonía y apps web. Cada tarjeta enlaza a su demo y,
        cuando es público, a su código.
      </p>
    </div>
    <section class="section"><ProjectCards detailed priority /></section>
    <CtaBand
      title="¿Tienes algo en mente?"
      subtitle="Cuéntame tu idea y te respondo con un plan claro."
    />
  </main>
</template>

<script setup lang="ts">
import CtaBand from "@/components/CtaBand.vue";
import ProjectCards from "@/components/ProjectCards.vue";
import { usePageMeta, webPageLd } from "@/composables/seo";
import { SITE } from "@/config/site";
import { projects } from "@/data/projects";

usePageMeta(
  "Proyectos",
  "Proyectos reales desplegados por Ricardo Contreras: SaaS propios, dashboards, e-commerce, telefonía y apps web sobre Firebase.",
  "/projects",
  {
    jsonLd: [
      webPageLd(
        "CollectionPage",
        "Proyectos",
        "/projects",
        "Proyectos reales desplegados por Ricardo Contreras."
      ),
      {
        "@type": "ItemList",
        itemListElement: projects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "CreativeWork",
            name: p.name,
            description: p.description,
            url: p.url,
            keywords: p.stack,
            creator: { "@id": `${SITE.url}/#person` }
          }
        }))
      }
    ]
  }
);
</script>

<style scoped>
.phead {
  padding-top: 36px;
  padding-bottom: 40px;
}
</style>
