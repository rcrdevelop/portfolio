<template>
  <main id="main">
    <section class="wrap ahero">
      <div class="ahero__txt">
        <div class="eyebrow fd">SOBRE MÍ</div>
        <h1 class="h1-lg fd" style="animation-delay: 0.1s">
          Hola, soy Ricardo. Construyo software que <em>sostiene negocios.</em>
        </h1>
        <p class="lede fd" style="animation-delay: 0.25s; max-width: 560px">
          Desarrollador fullstack freelance con 6+ años de experiencia y el
          backend como mi mejor carta. Trabajo en remoto desde Venezuela, en
          español e inglés.
        </p>
        <div class="ahero__pills fd" style="animation-delay: 0.4s">
          <span class="pill">Venezuela · GMT-4</span>
          <span class="pill">Español + English</span>
          <span class="pill">100% remoto</span>
          <span class="pill">Papá</span>
        </div>
      </div>
      <img
        :src="photoSrc('ricardo-2')"
        :srcset="photoSrcset('ricardo-2')"
        sizes="(max-width: 600px) 90vw, 380px"
        alt="Ricardo Contreras con lentes de sol frente al mar"
        class="ahero__img fd"
        width="380"
        height="475"
        fetchpriority="high"
        decoding="async"
      />
    </section>

    <section class="wrap section rv astory">
      <div class="astory__h">
        <div class="sec-label"><span class="suit">♠</span> MI HISTORIA</div>
        <h2 class="h2-xl">De escritorio a la nube</h2>
      </div>
      <div class="astory__t">
        <p
          >Mi camino mezcla estudio formal y mucha práctica autodidacta. Empecé
          construyendo aplicaciones de escritorio en C# .NET, donde aprendí las
          bases: modelar datos, estructurar el código y entregar software que la
          gente usa todos los días.</p
        >
        <p
          >Con los años pasé al desarrollo fullstack: interfaces con Vue,
          Angular y React, y servicios con Node.js, .NET y Spring Boot. Cada
          proyecto me empujó a aprender algo nuevo, y de ahí sale mi stack de
          hoy.</p
        >
        <p
          >Ahora me enfoco en arquitecturas que integran telefonía, pasarelas de
          pago y servicios en la nube, y en productos propios como OVS, un SaaS
          para tiendas Shopify.</p
        >
      </div>
    </section>

    <section class="wrap section rv amove">
      <img
        :src="photoSrc('ricardo-3')"
        :srcset="photoSrcset('ricardo-3')"
        sizes="(max-width: 600px) 90vw, 380px"
        alt="Ricardo Contreras abrazando a su hijo"
        class="amove__img"
        width="380"
        height="475"
        loading="lazy"
      />
      <div class="amove__txt">
        <div class="sec-label"><span class="suit">♥</span> LO QUE ME MUEVE</div>
        <h2 class="h2-xl">Soy papá, y eso lo cambia todo.</h2>
        <p class="lede">
          Ser papá es una de mis mayores motivaciones. Quiero construir un
          futuro sólido para mi familia y enseñar con el ejemplo: constancia,
          disciplina y trabajo bien hecho.
        </p>
        <p class="lede">
          Por eso cuido cada proyecto como si fuera propio: detrás de cada
          entrega hay alguien a quien le debo un buen resultado.
        </p>
      </div>
    </section>

    <section class="wrap section rv">
      <div class="sec-label"><span class="suit">♥</span> CÓMO TRABAJO</div>
      <h2 class="h2-xl section__head">Cuatro reglas de la mesa</h2>
      <div class="grid">
        <div v-for="p in pillars" :key="p.n" class="tile" style="padding: 26px">
          <div class="tile__num">{{ p.n }}</div>
          <h3 class="tile__title">{{ p.t }}</h3>
          <div class="tile__text">{{ p.d }}</div>
        </div>
      </div>
    </section>

    <section class="wrap section rv">
      <div class="sec-label"><span class="suit">♦</span> MODALIDADES</div>
      <h2 class="h2-xl section__head">Tú eliges cómo trabajamos</h2>
      <div class="tabs" role="tablist" aria-label="Modalidad de trabajo">
        <button
          v-for="(m, i) in modes"
          :key="m.name"
          :id="`tab-${i}`"
          class="btn btn--ghost"
          role="tab"
          :aria-selected="i === tab"
          :aria-controls="`tabpanel-${i}`"
          :tabindex="i === tab ? 0 : -1"
          type="button"
          @click="tab = i"
          @keydown="onTabKey($event, i)"
        >
          {{ m.name }}
        </button>
      </div>
      <div
        :id="`tabpanel-${tab}`"
        :key="tab"
        class="mode"
        role="tabpanel"
        :aria-labelledby="`tab-${tab}`"
      >
        <div class="mode__l">
          <div class="mode__t fd">{{ mode.t }}</div>
          <div class="mode__d fd">{{ mode.d }}</div>
        </div>
        <ul class="mode__list">
          <li
            v-for="(it, i) in mode.list"
            :key="it"
            class="fd"
            :style="{ animationDelay: `${i * 0.08}s` }"
          >
            <span aria-hidden="true">✓</span> {{ it }}
          </li>
        </ul>
      </div>
    </section>

    <section class="wrap section rv">
      <div class="sec-label"><span class="suit">♣</span> FUERA DEL CÓDIGO</div>
      <h2 class="h2-xl section__head">Lo que el juego me enseñó</h2>
      <div class="grid">
        <div
          v-for="h in hobbies"
          :key="h.t"
          class="tile"
          style="padding: 28px; flex-basis: 280px"
        >
          <h3
            class="tile__title"
            style="font-size: 26px; margin-top: 0; font-weight: 900"
            >{{ h.t }}</h3
          >
          <div class="tile__text" style="font-size: 15px">{{ h.d }}</div>
        </div>
      </div>
    </section>

    <div class="wrap">
      <CtaBand
        title="¿Trabajamos juntos?"
        subtitle="Cuéntame tu idea y te respondo con un plan claro."
      />
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed, nextTick, ref } from "vue";
import CtaBand from "@/components/CtaBand.vue";
import { personLd, usePageMeta, webPageLd } from "@/composables/seo";
import { photoSrc, photoSrcset } from "@/config/site";

usePageMeta(
  "Sobre mí",
  "Ricardo Contreras: desarrollador fullstack freelance desde Venezuela. Mi historia, cómo trabajo y las modalidades de colaboración: proyecto cerrado u horas / retainer.",
  "/about",
  {
    jsonLd: [
      webPageLd(
        "AboutPage",
        "Sobre mí",
        "/about",
        "Historia y modalidades de trabajo de Ricardo Contreras."
      ),
      personLd
    ]
  }
);

const modes = [
  {
    name: "Proyecto cerrado",
    t: "Alcance, precio y fecha definidos",
    d: "Ideal cuando ya sabes qué necesitas construir. Acordamos el alcance antes de empezar y sabes desde el día uno cuánto cuesta y cuándo se entrega.",
    list: [
      "Propuesta con alcance, precio y calendario",
      "Pago por hitos: anticipo y entrega",
      "Avances visibles durante el desarrollo",
      "Rondas de revisión incluidas"
    ]
  },
  {
    name: "Horas / retainer",
    t: "Desarrollo y soporte continuo",
    d: "Ideal para productos que evolucionan: nuevas funciones, mantenimiento y soporte con un equipo de confianza a tu lado.",
    list: [
      "Bolsa de horas o dedicación mensual",
      "Prioridades que cambian según tu negocio",
      "Reporte claro de horas y avances",
      "Flexibilidad para ajustar el ritmo"
    ]
  }
];
const tab = ref(0);
function onTabKey(e: KeyboardEvent, i: number) {
  const n = modes.length;
  const next =
    e.key === "ArrowRight"
      ? (i + 1) % n
      : e.key === "ArrowLeft"
        ? (i - 1 + n) % n
        : e.key === "Home"
          ? 0
          : e.key === "End"
            ? n - 1
            : -1;
  if (next < 0) return;
  e.preventDefault();
  tab.value = next;
  void nextTick(() => document.getElementById(`tab-${next}`)?.focus());
}
const mode = computed(() => modes[tab.value]!);

const pillars = [
  {
    n: "01",
    t: "Confianza técnica",
    d: "Backend sólido, arquitecturas claras e integraciones que no se caen en producción."
  },
  {
    n: "02",
    t: "Trato cercano",
    d: "Comunicación directa y honesta. Siempre sabes en qué estoy y qué sigue."
  },
  {
    n: "03",
    t: "Mentalidad de negocio",
    d: "Primero entiendo el problema que resuelves; después elijo la tecnología."
  },
  {
    n: "04",
    t: "Cabeza fría",
    d: "Decido con datos, mido el riesgo y no complico lo que puede ser simple."
  }
];
const hobbies = [
  {
    t: "Póker",
    d: "Decidir con información incompleta y aceptar que no todo se controla."
  },
  {
    t: "Trading",
    d: "Gestionar el riesgo y mantener la disciplina cuando el mercado aprieta."
  },
  {
    t: "League of Legends",
    d: "Coordinar con un equipo y comunicar rápido bajo presión."
  }
];
</script>

<style scoped lang="scss">
.ahero {
  display: flex;
  flex-wrap: wrap;
  gap: 56px;
  align-items: center;
  padding-top: 56px;
  padding-bottom: 88px;
}
.ahero__txt {
  flex: 1 1 480px;
  min-width: 0;
}
.ahero__pills {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
}
.ahero__img {
  flex: 0 1 380px;
  min-width: 260px;
  width: 100%;
  max-width: 380px;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  object-position: 50% 30%;
  border-radius: 24px;
  border: 1px solid #3d3d50;
  box-shadow: 14px 14px 0 var(--ac2);
}
.amove {
  display: flex;
  flex-wrap: wrap-reverse;
  gap: 48px;
  align-items: center;
}
.amove__img {
  flex: 0 1 380px;
  min-width: 260px;
  width: 100%;
  max-width: 380px;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  object-position: 50% 30%;
  border-radius: 24px;
  border: 1px solid #3d3d50;
  box-shadow: -14px 14px 0 var(--ac2);
}
.amove__txt {
  flex: 1 1 420px;
  min-width: 0;
}
.amove__txt .lede {
  margin: 0 0 16px;
}
.astory {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
.astory__h {
  flex: 1 1 300px;
  min-width: 0;
}
.astory__t {
  flex: 1 1 520px;
  min-width: 0;
  font-size: 18px;
  line-height: 1.75;
  color: var(--body);
}
.astory__t p {
  margin: 0 0 20px;
}
.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 18px;
}
.mode {
  background: #0e0e15;
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: 32px;
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
}
.mode__l {
  flex: 1 1 320px;
  min-width: 0;
}
.mode__t {
  font-family: var(--f-serif);
  font-size: 30px;
  font-weight: 900;
  color: #fff;
}
.mode__d {
  font-size: 17px;
  line-height: 1.65;
  color: var(--body);
  margin-top: 10px;
}
.mode__list {
  flex: 1 1 300px;
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 16px;
  color: var(--ink);
}
.mode__list span {
  color: var(--ac);
}
</style>
