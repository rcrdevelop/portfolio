<template>
  <main id="main">
    <!-- Hero -->
    <section class="wrap hero">
      <div class="hero__coin-stage">
        <div class="hero__persp">
          <div class="coin-wrap">
            <div
              class="coin"
              role="img"
              aria-label="Ficha 3D con el logo RCR girando"
            >
              <div
                v-for="e in edge"
                :key="e"
                class="coin__edge"
                :style="{ transform: `translateZ(${e}px)` }"
              ></div>
              <div class="coin__face" style="transform: translateZ(11px)"
                ><RcrLogo :size="130"
              /></div>
              <div
                class="coin__face"
                style="transform: rotateY(180deg) translateZ(11px)"
                ><RcrLogo :size="130"
              /></div>
            </div>
          </div>
        </div>
        <div class="coin-shadow"></div>
      </div>
      <div class="eyebrow"
        >RICARDO CONTRERAS · FULLSTACK FREELANCE · 6+ AÑOS</div
      >
      <h1 class="h1-xl hero__title">
        <span
          v-for="(w, i) in titlePlain"
          :key="w"
          class="hw"
          :style="{ animationDelay: `${i * 0.1}s` }"
          >{{ w + " " }}</span
        >
        <em>
          <span
            v-for="(w, i) in titleAccent"
            :key="w"
            class="hw"
            :style="{ animationDelay: `${0.25 + i * 0.1}s` }"
            >{{ w + " " }}</span
          >
        </em>
      </h1>
      <p class="lede hw hero__lede" style="animation-delay: 0.7s">
        Mi fuerte es el backend, pero entrego el producto entero. Toca una carta
        y explora cómo conecto cada pieza de la arquitectura.
      </p>
      <div class="hero__cta hw" style="animation-delay: 0.85s">
        <a class="btn btn--primary" href="#contacto">Hablemos</a>
        <a class="btn btn--outline" href="#proyectos">Ver proyectos</a>
      </div>
    </section>

    <!-- Marquee -->
    <div class="marquee" :class="{ 'is-paused': paused }">
      <div class="marquee__track">
        <ul class="marquee__list" aria-label="Tecnologías">
          <li v-for="m in tech" :key="m" class="marquee__item">
            <span aria-hidden="true">◆</span> {{ m }}
          </li>
        </ul>
        <ul class="marquee__list" aria-hidden="true">
          <li v-for="m in tech" :key="m" class="marquee__item">
            <span>◆</span> {{ m }}
          </li>
        </ul>
      </div>
      <button
        type="button"
        class="marquee__pause"
        :aria-pressed="paused"
        :aria-label="paused ? 'Reanudar animación' : 'Pausar animación'"
        @click="paused = !paused"
      >
        <span aria-hidden="true">{{ paused ? "▶" : "❚❚" }}</span>
      </button>
    </div>

    <!-- Arquitectura -->
    <section id="arq" class="wrap arq rv" aria-label="Capas de la arquitectura">
      <h2 class="sr-only">Capas de la arquitectura</h2>
      <div class="arq__desk">
        <div class="arq__cards">
          <div v-for="(n, i) in nodes" :key="n.name" class="arq__slot">
            <button
              type="button"
              class="pc"
              :class="{ 'is-on': i === sel }"
              :aria-pressed="i === sel"
              aria-controls="arq-panel"
              @click="sel = i"
            >
              <span class="pc__idx suit" :style="{ color: suitColor(n.suit) }"
                >{{ n.rank }}<br />{{ n.suit }}</span
              >
              <span class="pc__name">{{ n.name }}</span>
              <span class="pc__tag">{{ n.tag }}</span>
              <span class="sr-only">: ver detalle</span>
              <span class="pc__bar"></span>
            </button>
            <div class="arq__ptr" :style="{ opacity: i === sel ? 1 : 0 }"
              ><span class="ptr"></span
            ></div>
          </div>
        </div>
        <div id="arq-panel" class="panel" aria-live="polite">
          <div :key="sel" class="psweep"></div>
          <div :key="`c${sel}`" class="pcont">
            <div
              class="panel__card suit"
              :style="{ color: suitColor(cur.suit) }"
            >
              <span>{{ cur.rank }}</span
              ><span>{{ cur.suit }}</span>
            </div>
            <div class="panel__txt">
              <div class="panel__eyebrow"
                >CAPA {{ sel + 1 }} DE {{ nodes.length }} · {{ cur.tag }}</div
              >
              <div class="panel__title">{{ cur.name }}</div>
              <p class="panel__desc">{{ cur.desc }}</p>
            </div>
            <div class="panel__items">
              <span
                v-for="(t, i) in cur.items"
                :key="t"
                class="chip fd"
                :style="{ animationDelay: `${i * 0.06}s` }"
                >{{ t }}</span
              >
            </div>
          </div>
        </div>
      </div>
      <ul class="arq__list">
        <li v-for="(n, i) in nodes" :key="n.name" class="lay">
          <div
            class="lay__card suit"
            :style="{ color: suitColor(n.suit) }"
            aria-hidden="true"
          >
            <span>{{ n.rank }}</span>
            <span>{{ n.suit }}</span>
          </div>
          <div class="lay__body">
            <div class="lay__eyebrow">CAPA {{ i + 1 }} · {{ n.tag }}</div>
            <h3 class="lay__title">{{ n.name }}</h3>
            <p class="lay__desc">{{ n.desc }}</p>
            <div class="lay__chips">
              <span v-for="t in n.items" :key="t" class="chip">{{ t }}</span>
            </div>
          </div>
        </li>
      </ul>
    </section>

    <!-- Historial -->
    <section id="log" class="wrap section rv log-sec">
      <div class="log-sec__head">
        <div class="sec-label"><span class="suit">♥</span> HISTORIAL</div>
        <h2 class="h2-xl">git log de mi carrera</h2>
        <p class="lede"
          >6+ años evolucionando el stack sin perder la base sólida.</p
        >
      </div>
      <ol class="log-sec__list">
        <li
          v-for="(g, i) in log"
          :key="g.tag"
          class="log"
          :style="{ animationDelay: `${i * 0.15}s` }"
        >
          <div class="log__rail">
            <span
              class="log__dot"
              :style="{ background: g.c, boxShadow: `0 0 14px ${g.c}` }"
            ></span>
            <span class="log__line"></span>
          </div>
          <div>
            <div class="log__tag" :style="{ color: g.c }">{{ g.tag }}</div>
            <div class="log__msg">{{ g.msg }}</div>
            <div class="log__sub">{{ g.sub }}</div>
          </div>
        </li>
      </ol>
    </section>

    <!-- Servicios -->
    <section id="hacer" class="wrap section rv">
      <div class="sec-label"><span class="suit">♣</span> SERVICIOS</div>
      <h2 class="h2-xl section__head">Lo que puedo construir contigo</h2>
      <div class="grid">
        <div
          v-for="v in services"
          :key="v.n"
          class="tile"
          style="padding: 26px"
        >
          <div class="tile__num">{{ v.n }}</div>
          <h3 class="tile__title">{{ v.t }}</h3>
          <div class="tile__text">{{ v.d }}</div>
        </div>
      </div>
    </section>

    <!-- Proyectos -->
    <section id="proyectos" class="wrap section rv">
      <div class="sec-label"><span class="suit">♦</span> PROYECTOS</div>
      <h2 class="h2-xl">Proyectos reales</h2>
      <p class="lede section__head"
        >{{ projects.length }} proyectos desarrollados a lo largo de 6+ años.</p
      >
      <ProjectCards :limit="4" />
      <div class="more"
        ><router-link to="/projects" class="btn btn--outline"
          >Ver los {{ projects.length }} proyectos →</router-link
        ></div
      >
    </section>

    <!-- Sobre mí (teaser) -->
    <section class="wrap section rv about-t">
      <img
        :src="photoSrc('ricardo')"
        :srcset="photoSrcset('ricardo')"
        sizes="(max-width: 600px) 80vw, 300px"
        alt="Ricardo Contreras"
        class="about-t__img"
        width="300"
        height="400"
        loading="lazy"
      />
      <div class="about-t__txt">
        <h2 class="h2-xl">Cabeza fría, equipo y buen juego.</h2>
        <p class="lede">
          Póker, trading y LoL me dieron criterio para decidir bajo presión y
          coordinar con otros. Eso es lo que llevo a cada proyecto de software.
        </p>
        <router-link to="/about" class="btn btn--outline"
          >Conocer más sobre mí →</router-link
        >
      </div>
    </section>

    <div class="wrap"><ContactSection /></div>
  </main>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import ContactSection from "@/components/ContactSection.vue";
import ProjectCards from "@/components/ProjectCards.vue";
import RcrLogo from "@/components/RcrLogo.vue";
import { personLd, usePageMeta } from "@/composables/seo";
import { photoSrc, photoSrcset, SITE } from "@/config/site";
import { projects } from "@/data/projects";

usePageMeta(
  "Desarrollador fullstack freelance",
  "Ricardo Contreras — desarrollador fullstack freelance con 6+ años de experiencia. Backend sólido, integraciones de pagos y telefonía, y despliegue en la nube.",
  "/",
  {
    jsonLd: [
      personLd,
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: SITE.url,
        name: "RCR Develop",
        inLanguage: "es",
        publisher: { "@id": `${SITE.url}/#person` }
      },
      {
        "@type": "ProfessionalService",
        name: "RCR Develop",
        url: SITE.url,
        provider: { "@id": `${SITE.url}/#person` },
        areaServed: "Worldwide",
        serviceType: [
          "Desarrollo web fullstack",
          "APIs y backend",
          "Integración de pasarelas de pago",
          "Aplicaciones móviles"
        ]
      }
    ]
  }
);

const nodes = [
  {
    rank: "A",
    suit: "♠",
    name: "API",
    tag: "backend",
    desc: "El corazón del sistema: servicios y APIs robustos, con lógica de negocio bien separada.",
    items: ["Node.js", "Express", ".NET", "Spring Boot"]
  },
  {
    rank: "K",
    suit: "♥",
    name: "Cliente",
    tag: "frontend",
    desc: "Interfaces web rápidas y mantenibles que consumen la API sin fricción.",
    items: ["Vue 3", "Quasar", "Angular", "React", "Vuetify", "Liquid"]
  },
  {
    rank: "Q",
    suit: "♦",
    name: "Datos",
    tag: "persistencia",
    desc: "Modelado y consultas para bases relacionales y documentales.",
    items: ["MongoDB", "MariaDB", "MySQL", "Firestore", "SQL"]
  },
  {
    rank: "J",
    suit: "♣",
    name: "Pagos",
    tag: "integración",
    desc: "Integración de pasarelas de pago en productos reales, con foco en cobros fiables.",
    items: ["Pasarelas de pago"]
  },
  {
    rank: "10",
    suit: "♠",
    name: "Telefonía",
    tag: "integración",
    desc: "Integración de plataformas de telefonía y SMS dentro de tu producto.",
    items: ["Plataformas de telefonía", "SMS"]
  },
  {
    rank: "9",
    suit: "♦",
    name: "Nube",
    tag: "despliegue",
    desc: "Despliegue y operación en la nube, con contenedores y control de versiones.",
    items: ["Firebase", "Cloud Run", "Docker", "Git", "Vite"]
  }
];
const sel = ref(0);
const cur = computed(() => nodes[sel.value]!);
const suitColor = (s: string) =>
  s === "♥" ? "#A3112A" : s === "♦" ? "#1E3A9F" : "#14141A";

const titlePlain = ["Sistemas", "completos,"];
const titleAccent = ["del", "backend", "al", "cliente."];
const edge = [-9, -7, -5, -3, -1, 1, 3, 5, 7, 9];
const tech = [
  "Node.js",
  ".NET",
  "Spring Boot",
  "Express",
  "TypeScript",
  "JavaScript",
  "C#",
  "PHP",
  "Java",
  "SQL",
  "Vue 3",
  "Quasar",
  "Angular",
  "React",
  "Vuetify",
  "Liquid",
  "MongoDB",
  "MariaDB",
  "MySQL",
  "Firestore",
  "Firebase",
  "Cloud Run",
  "Docker",
  "Git",
  "Vite"
];
const paused = ref(false);

const log = [
  {
    c: "#7CC4FF",
    tag: "HEAD → main",
    msg: "feat: telefonía, pagos y nube integrados",
    sub: "Arquitecturas complejas en producción"
  },
  {
    c: "#9DBBFF",
    tag: "v2",
    msg: "feat: producto fullstack",
    sub: "Vue · Angular · React + Node.js · .NET · Spring Boot"
  },
  {
    c: "#B4AFBA",
    tag: "init",
    msg: "init: aplicaciones desktop en C# .NET",
    sub: "Donde empezó todo"
  }
];

const services = [
  {
    n: "01",
    t: "APIs y backends",
    d: "Servicios en Node.js, .NET o Spring Boot, listos para crecer."
  },
  {
    n: "02",
    t: "Integraciones",
    d: "Conecto pasarelas de pago y plataformas de telefonía a tu producto."
  },
  {
    n: "03",
    t: "Frontends",
    d: "Vue, Angular o React con una UI cuidada y accesible."
  },
  {
    n: "04",
    t: "Nube y despliegue",
    d: "Docker, Cloud Run y Firebase para publicar sin dolor."
  }
];
</script>

<style scoped lang="scss">
@keyframes coinSpin {
  to {
    transform: rotateY(360deg);
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-14px);
  }
}
@keyframes shadow {
  0%,
  100% {
    transform: scale(1);
    opacity: 0.5;
  }
  50% {
    transform: scale(0.8);
    opacity: 0.3;
  }
}
@keyframes marq {
  to {
    transform: translateX(-50%);
  }
}
@keyframes pt {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(5px);
  }
}
@keyframes sweep {
  from {
    width: 0;
  }
  to {
    width: 100%;
  }
}

.hero {
  text-align: center;
  padding-top: 36px;
  padding-bottom: 40px;
}
.hero__coin-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 26px;
}
.hero__persp {
  perspective: 900px;
  height: 150px;
  display: flex;
  align-items: center;
}
.coin-wrap {
  animation: bob 4s ease-in-out infinite;
  transform-style: preserve-3d;
}
.coin {
  width: 130px;
  height: 130px;
  position: relative;
  transform-style: preserve-3d;
  animation: coinSpin 5s linear infinite;
}
.coin > * {
  position: absolute;
  inset: 0;
  border-radius: 50%;
}
.coin__edge {
  background: #7a0a1b;
  border: 2px solid #4d0612;
}
.coin__face {
  backface-visibility: hidden;
}
.coin-shadow {
  width: 110px;
  height: 14px;
  border-radius: 50%;
  background: #000;
  filter: blur(6px);
  margin-top: 14px;
  animation: shadow 4s ease-in-out infinite;
}
.hero__title .hw + .hw,
.hero__title em {
  margin-left: 0.22em;
}
.hero__title {
  max-width: 960px;
  margin-left: auto;
  margin-right: auto;
}
.hero__lede {
  max-width: 660px;
  margin: 24px auto 0;
}
.hero__cta {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  justify-content: center;
  margin-top: 30px;
}

.marquee {
  position: relative;
  overflow: hidden;
  border-top: 1px solid #2a2a36;
  border-bottom: 1px solid #2a2a36;
  padding-top: 16px;
  padding-bottom: 16px;
  margin: 8px 0 56px;
}
.marquee__track {
  display: flex;
  width: max-content;
  animation: marq 34s linear infinite;
}
.marquee:hover .marquee__track,
.marquee.is-paused .marquee__track {
  animation-play-state: paused;
}
.marquee__list {
  display: flex;
  margin: 0;
  padding: 0;
  list-style: none;
}
.marquee__pause {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  min-width: 44px;
  min-height: 44px;
  border-radius: 50%;
  border: 1px solid #2a2a36;
  background: #0a0a0a;
  color: var(--ac);
  font-size: 12px;
  cursor: pointer;
  z-index: 2;
}
.marquee__pause:focus-visible {
  outline: 2px solid var(--ac);
  outline-offset: 2px;
}
.marquee__item {
  font-family: var(--f-mono);
  font-size: 15px;
  color: var(--body);
  padding: 0 22px;
  white-space: nowrap;
}
.marquee__item span {
  color: var(--ac);
}

.arq {
  padding-top: 24px;
  padding-bottom: 72px;
}
.arq__cards {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  justify-content: center;
}
.arq__slot {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.pc {
  width: 150px;
  height: 230px;
  border-radius: 16px;
  background: #fff;
  border: 3px solid #e5e7eb;
  box-shadow: 0 10px 24px #0008;
  padding: 12px 12px 16px;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  cursor: pointer;
  font: inherit;
  text-align: left;
  transform: scale(0.94);
  transition:
    transform 0.4s cubic-bezier(0.3, 1.5, 0.5, 1),
    box-shadow 0.35s,
    border-color 0.35s;
}
.pc:hover {
  border-color: var(--ac);
}
.pc.is-on {
  border-color: var(--ac2);
  transform: translateY(-12px) scale(1.06);
  box-shadow:
    0 0 0 4px var(--ac),
    0 0 40px #7cc4ff88,
    0 18px 40px #000a;
}
.pc__idx {
  font-family: var(--f-serif);
  font-weight: 900;
  font-size: 20px;
  line-height: 1.05;
}
.pc__name {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-family: var(--f-serif);
  font-weight: 900;
  font-size: 20px;
  line-height: 1.1;
  color: #14141a;
  padding: 6px 0;
}
.pc__tag {
  font-family: var(--f-mono);
  font-size: 11px;
  color: #4b5563;
  margin-bottom: 6px;
}
.pc__bar {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 6px;
  background: #fff;
  transition: background 0.3s;
}
.pc.is-on .pc__bar {
  background: var(--ac2);
}
.arq__ptr {
  height: 30px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  width: 100%;
  transition: opacity 0.3s;
}
.ptr {
  width: 0;
  height: 0;
  border-left: 13px solid transparent;
  border-right: 13px solid transparent;
  border-top: 16px solid var(--ac);
  animation: pt 1.2s ease-in-out infinite;
}
.panel {
  position: relative;
  background: #0e0e15;
  border: 1px solid var(--ac);
  border-radius: 20px;
  padding: 36px 30px 30px;
  overflow: hidden;
  box-shadow:
    0 0 0 1px #7cc4ff33,
    0 24px 60px #000a;
}
.psweep {
  position: absolute;
  left: 0;
  top: 0;
  height: 5px;
  background: var(--ac);
  animation: sweep 0.7s ease-out both;
}
.pcont {
  display: flex;
  flex-wrap: wrap;
  gap: 28px;
  align-items: center;
  animation: fade 0.5s ease-out both;
}
.panel__card {
  width: 56px;
  height: 78px;
  background: #fff;
  border-radius: 10px;
  font-family: var(--f-serif);
  font-weight: 900;
  font-size: 20px;
  line-height: 1.05;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: none;
  box-shadow: 0 8px 20px #000a;
}
.panel__txt {
  flex: 1 1 340px;
  min-width: 0;
}
.panel__eyebrow {
  font-family: var(--f-mono);
  font-size: 12px;
  letter-spacing: 2px;
  color: var(--ac);
}
.panel__title {
  font-family: var(--f-serif);
  font-size: 32px;
  font-weight: 900;
  color: #fff;
  margin-top: 4px;
}
.panel__desc {
  font-size: 17px;
  line-height: 1.6;
  color: var(--body);
  margin: 8px 0 0;
}
.panel__items {
  flex: 1 1 280px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.arq__list {
  display: none;
}
@media (max-width: 899px) {
  .arq__desk {
    display: none;
  }
  .arq__list {
    display: grid;
  }
}
.arq__list {
  list-style: none;
  margin: 0;
  padding: 0;
  grid-template-columns: minmax(0, 1fr);
  gap: 20px;
}
.lay {
  display: flex;
  gap: 20px;
  align-items: flex-start;
  background: #0e0e15;
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: 22px;
  transition:
    border-color 0.3s,
    transform 0.3s;
}
.lay:hover {
  border-color: var(--ac);
  transform: translateY(-3px);
}
.lay__card {
  flex: none;
  width: 84px;
  height: 118px;
  background: #fff;
  border-radius: 12px;
  border: 3px solid #e5e7eb;
  box-shadow: 0 10px 24px #0008;
  font-family: var(--f-serif);
  font-weight: 900;
  font-size: 30px;
  line-height: 1.1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.lay__body {
  min-width: 0;
  flex: 1;
}
.lay__eyebrow {
  font-family: var(--f-mono);
  font-size: 12px;
  letter-spacing: 2px;
  color: var(--ac);
}
.lay__title {
  font-family: var(--f-serif);
  font-size: 28px;
  font-weight: 900;
  color: #fff;
  margin: 4px 0 0;
}
.lay__desc {
  font-size: 16px;
  line-height: 1.6;
  color: var(--body);
  margin: 8px 0 14px;
}
.lay__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
@media (max-width: 479px) {
  .lay {
    padding: 18px;
    gap: 16px;
  }
  .lay__card {
    width: 62px;
    height: 88px;
    font-size: 22px;
    border-radius: 10px;
  }
  .lay__title {
    font-size: 24px;
  }
}

.log-sec {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
.log-sec__head {
  flex: 1 1 320px;
  min-width: 0;
}
.log-sec__list {
  flex: 1 1 460px;
  min-width: 0;
  list-style: none;
  padding: 0;
  margin: 0;
  font-family: var(--f-mono);
  font-size: 15px;
  line-height: 1.5;
}
.log {
  display: flex;
  gap: 18px;
  padding: 0 0 30px;
}
.log__rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: none;
}
.log__dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
}
.log__line {
  flex: 1;
  width: 2px;
  background: #3d3d50;
  margin-top: 6px;
}
.log__tag {
  font-weight: 500;
}
.log__msg {
  color: #fff;
  font-size: 17px;
  margin-top: 4px;
}
.log__sub {
  color: var(--muted);
  font-size: 13px;
  margin-top: 6px;
}

.more {
  margin-top: 28px;
}
.about-t {
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
  align-items: center;
}
.about-t__img {
  flex: 0 1 300px;
  width: 300px;
  max-width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  object-position: 50% 35%;
  border-radius: 18px;
  border: 1px solid #3d3d50;
  box-shadow: 10px 10px 0 var(--ac2);
}
.about-t__txt {
  flex: 1 1 420px;
  min-width: 0;
}
.about-t__txt .lede {
  margin: 0 0 24px;
}
</style>
