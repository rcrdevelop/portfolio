<template>
  <svg
    class="pcv"
    viewBox="0 0 640 280"
    preserveAspectRatio="xMidYMid slice"
    role="img"
    :aria-label="`Ilustración: ${label}`"
  >
    <defs>
      <linearGradient :id="`${uid}-bg`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#1b3a94" />
        <stop offset="1" stop-color="#0d0d10" />
      </linearGradient>
      <linearGradient :id="`${uid}-red`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#c8102e" />
        <stop offset="1" stop-color="#7a0a1b" />
      </linearGradient>
      <marker
        :id="`${uid}-ar`"
        markerWidth="8"
        markerHeight="8"
        refX="6"
        refY="4"
        orient="auto"
      >
        <path d="M0 0 L8 4 L0 8 z" fill="#7cc4ff" />
      </marker>
    </defs>
    <rect width="640" height="280" :fill="`url(#${uid}-bg)`" />
    <g opacity=".12" stroke="#fff">
      <path v-for="x in 12" :key="`v${x}`" :d="`M${x * 56} 0V280`" />
      <path v-for="y in 5" :key="`h${y}`" :d="`M0 ${y * 56}H640`" />
    </g>

    <!-- Pagos -->
    <g
      v-if="slug === 'pasarela-de-pagos-nodejs'"
      fill="none"
      stroke-linecap="round"
    >
      <g stroke="#fff" stroke-width="2.5">
        <rect x="50" y="95" width="130" height="90" rx="14" fill="#12121a" />
        <rect x="255" y="95" width="130" height="90" rx="14" fill="#12121a" />
        <rect
          x="460"
          y="95"
          width="130"
          height="90"
          rx="14"
          :fill="`url(#${uid}-red)`"
        />
      </g>
      <g
        fill="#fff"
        font-family="monospace"
        font-size="15"
        text-anchor="middle"
        stroke="none"
      >
        <text x="115" y="145">Cliente</text>
        <text x="320" y="145">API Node</text>
        <text x="525" y="145">Pasarela</text>
      </g>
      <path
        d="M182 125H252"
        stroke="#7cc4ff"
        stroke-width="3"
        :marker-end="`url(#${uid}-ar)`"
      />
      <path
        d="M387 125H457"
        stroke="#7cc4ff"
        stroke-width="3"
        :marker-end="`url(#${uid}-ar)`"
      />
      <path
        d="M525 190 Q525 245 320 245 Q320 245 322 190"
        stroke="#7cc4ff"
        stroke-width="3"
        stroke-dasharray="7 7"
        :marker-end="`url(#${uid}-ar)`"
      />
      <text
        x="420"
        y="238"
        fill="#7cc4ff"
        font-family="monospace"
        font-size="13"
        stroke="none"
      >
        webhook ✓
      </text>
      <circle
        cx="320"
        cy="60"
        r="22"
        fill="#0f2a1d"
        stroke="#6ee7a8"
        stroke-width="3"
      />
      <path d="M310 60l7 8 14-16" stroke="#6ee7a8" stroke-width="4" />
    </g>

    <!-- C# → API -->
    <g
      v-else-if="slug === 'de-csharp-desktop-a-api-web'"
      fill="none"
      stroke-linecap="round"
    >
      <rect
        x="55"
        y="70"
        width="190"
        height="140"
        rx="12"
        fill="#12121a"
        stroke="#fff"
        stroke-width="2.5"
      />
      <path d="M55 98H245" stroke="#fff" stroke-width="2.5" />
      <g stroke="none">
        <circle cx="75" cy="84" r="5" fill="#c8102e" />
        <circle cx="93" cy="84" r="5" fill="#ffb020" />
        <circle cx="111" cy="84" r="5" fill="#6ee7a8" />
      </g>
      <text
        x="150"
        y="165"
        fill="#fff"
        font-family="monospace"
        font-size="34"
        text-anchor="middle"
        stroke="none"
      >
        C#
      </text>
      <path
        d="M262 140H370"
        stroke="#7cc4ff"
        stroke-width="4"
        stroke-dasharray="2 10"
        :marker-end="`url(#${uid}-ar)`"
      />
      <g transform="translate(395 70)">
        <path
          d="M45 75a30 30 0 0 1 8-58 38 38 0 0 1 72 6 28 28 0 0 1-2 52z"
          fill="#12121a"
          stroke="#7cc4ff"
          stroke-width="3"
        />
        <text
          x="90"
          y="62"
          fill="#7cc4ff"
          font-family="monospace"
          font-size="26"
          text-anchor="middle"
          stroke="none"
        >
          { API }
        </text>
      </g>
      <g stroke="#fff" stroke-width="2.5" fill="#12121a">
        <rect x="400" y="170" width="60" height="40" rx="8" />
        <rect x="480" y="170" width="60" height="40" rx="8" />
      </g>
      <text
        x="430"
        y="196"
        fill="#fff"
        font-family="monospace"
        font-size="12"
        text-anchor="middle"
        stroke="none"
      >
        web
      </text>
      <text
        x="510"
        y="196"
        fill="#fff"
        font-family="monospace"
        font-size="12"
        text-anchor="middle"
        stroke="none"
      >
        móvil
      </text>
    </g>

    <!-- Cloud Run -->
    <g
      v-else-if="slug === 'cloud-run-o-servidor-propio'"
      fill="none"
      stroke-linecap="round"
    >
      <path
        d="M120 150a38 38 0 0 1 8-74 52 52 0 0 1 98 8 36 36 0 0 1-4 66z"
        fill="#12121a"
        stroke="#7cc4ff"
        stroke-width="3"
      />
      <g fill="#7cc4ff" stroke="none">
        <rect x="145" y="105" width="22" height="18" rx="3" />
        <rect x="172" y="105" width="22" height="18" rx="3" />
        <rect x="199" y="105" width="22" height="18" rx="3" />
        <rect x="159" y="85" width="22" height="18" rx="3" />
        <rect x="186" y="85" width="22" height="18" rx="3" />
      </g>
      <text
        x="170"
        y="185"
        fill="#fff"
        font-family="monospace"
        font-size="14"
        text-anchor="middle"
        stroke="none"
      >
        Cloud Run
      </text>
      <path d="M290 140H350" stroke="#fff" stroke-width="3" />
      <text
        x="320"
        y="130"
        fill="#a9b1c4"
        font-family="monospace"
        font-size="13"
        text-anchor="middle"
        stroke="none"
      >
        vs
      </text>
      <g stroke="#fff" stroke-width="2.5" fill="#12121a">
        <rect x="400" y="75" width="150" height="40" rx="8" />
        <rect x="400" y="125" width="150" height="40" rx="8" />
        <rect x="400" y="175" width="150" height="40" rx="8" />
      </g>
      <g fill="#6ee7a8" stroke="none">
        <circle cx="418" cy="95" r="5" />
        <circle cx="418" cy="145" r="5" />
        <circle cx="418" cy="195" r="5" />
      </g>
      <text
        x="475"
        y="236"
        fill="#fff"
        font-family="monospace"
        font-size="14"
        text-anchor="middle"
        stroke="none"
      >
        Servidor propio
      </text>
      <path
        d="M215 220l25-25 25 25M240 195v55"
        stroke="#7cc4ff"
        stroke-width="3"
        transform="translate(-70 -10) scale(.7)"
      />
    </g>

    <!-- Vue + Quasar -->
    <g
      v-else-if="slug === 'vue3-quasar-mvp'"
      fill="none"
      stroke-linecap="round"
    >
      <g stroke="#7cc4ff" stroke-width="2.5">
        <path
          d="M130 80V120M130 120H70V160M130 120H190V160M190 160V200M190 160H250V200"
        />
      </g>
      <g fill="#12121a" stroke="#fff" stroke-width="2.5">
        <rect x="95" y="50" width="70" height="30" rx="8" />
        <rect x="35" y="160" width="70" height="30" rx="8" />
        <rect x="155" y="160" width="70" height="30" rx="8" />
        <rect x="155" y="200" width="70" height="30" rx="8" />
        <rect x="215" y="200" width="70" height="30" rx="8" />
      </g>
      <text
        x="130"
        y="70"
        fill="#fff"
        font-family="monospace"
        font-size="12"
        text-anchor="middle"
        stroke="none"
      >
        App
      </text>
      <rect
        x="340"
        y="50"
        width="250"
        height="180"
        rx="14"
        fill="#12121a"
        stroke="#fff"
        stroke-width="2.5"
      />
      <rect
        x="340"
        y="50"
        width="250"
        height="28"
        rx="14"
        fill="#1b3a94"
        stroke="none"
      />
      <g stroke="none">
        <rect x="358" y="95" width="100" height="14" rx="7" fill="#7cc4ff" />
        <rect x="358" y="120" width="214" height="8" rx="4" fill="#3d3d50" />
        <rect x="358" y="136" width="180" height="8" rx="4" fill="#3d3d50" />
        <rect x="358" y="160" width="64" height="50" rx="8" fill="#1b3a94" />
        <rect x="432" y="160" width="64" height="50" rx="8" fill="#1b3a94" />
        <rect x="506" y="160" width="64" height="50" rx="8" fill="#1b3a94" />
      </g>
    </g>

    <!-- Alt text IA -->
    <g
      v-else-if="slug === 'alt-text-ia-shopify-ovs'"
      fill="none"
      stroke-linecap="round"
    >
      <rect
        x="50"
        y="55"
        width="210"
        height="170"
        rx="14"
        fill="#12121a"
        stroke="#fff"
        stroke-width="2.5"
      />
      <path
        d="M50 190l60-55 45 40 35-30 70 60"
        stroke="#7cc4ff"
        stroke-width="3"
      />
      <circle cx="200" cy="105" r="16" fill="#ffb020" stroke="none" />
      <path
        d="M280 140H350"
        stroke="#7cc4ff"
        stroke-width="3"
        :marker-end="`url(#${uid}-ar)`"
      />
      <g transform="translate(365 60)">
        <rect
          width="225"
          height="160"
          rx="14"
          fill="#12121a"
          stroke="#7cc4ff"
          stroke-width="2.5"
        />
        <text
          x="16"
          y="34"
          fill="#7cc4ff"
          font-family="monospace"
          font-size="14"
          stroke="none"
        >
          alt="…"
        </text>
        <g stroke="none">
          <rect x="16" y="52" width="190" height="9" rx="4" fill="#3d3d50" />
          <rect x="16" y="72" width="160" height="9" rx="4" fill="#3d3d50" />
          <rect x="16" y="92" width="120" height="9" rx="4" fill="#3d3d50" />
        </g>
        <rect
          x="16"
          y="116"
          width="62"
          height="26"
          rx="13"
          fill="#6ee7a8"
          stroke="none"
        />
        <text
          x="47"
          y="134"
          fill="#08130d"
          font-family="monospace"
          font-size="13"
          font-weight="700"
          text-anchor="middle"
          stroke="none"
        >
          WebP
        </text>
        <path
          d="M185 118l6 12 12 2-9 9 2 13-11-6-11 6 2-13-9-9 12-2z"
          fill="#ffb020"
          stroke="none"
        />
      </g>
    </g>

    <!-- Formulario serverless -->
    <g
      v-else-if="slug === 'formulario-contacto-serverless'"
      fill="none"
      stroke-linecap="round"
    >
      <g stroke="#fff" stroke-width="2.5">
        <rect x="50" y="100" width="130" height="80" rx="14" fill="#12121a" />
        <rect x="255" y="100" width="130" height="80" rx="14" fill="#12121a" />
        <rect
          x="460"
          y="100"
          width="130"
          height="80"
          rx="14"
          :fill="`url(#${uid}-red)`"
        />
      </g>
      <text
        x="115"
        y="145"
        fill="#fff"
        font-family="monospace"
        font-size="15"
        text-anchor="middle"
        stroke="none"
      >
        Formulario
      </text>
      <text
        x="320"
        y="145"
        fill="#fff"
        font-family="monospace"
        font-size="15"
        text-anchor="middle"
        stroke="none"
      >
        Función
      </text>
      <text
        x="525"
        y="145"
        fill="#fff"
        font-family="monospace"
        font-size="15"
        text-anchor="middle"
        stroke="none"
      >
        Correo ✉
      </text>
      <path
        d="M182 140H252"
        stroke="#7cc4ff"
        stroke-width="3"
        :marker-end="`url(#${uid}-ar)`"
      />
      <path
        d="M387 140H457"
        stroke="#7cc4ff"
        stroke-width="3"
        :marker-end="`url(#${uid}-ar)`"
      />
      <text
        x="320"
        y="225"
        fill="#6ee7a8"
        font-family="monospace"
        font-size="15"
        text-anchor="middle"
        stroke="none"
      >
        validar · limitar · escapar
      </text>
    </g>

    <!-- Sincronización de APIs -->
    <g
      v-else-if="slug === 'sincronizar-datos-api-sin-duplicados'"
      fill="none"
      stroke-linecap="round"
    >
      <g stroke="#fff" stroke-width="2.5">
        <rect x="90" y="100" width="130" height="80" rx="14" fill="#12121a" />
        <rect x="420" y="100" width="130" height="80" rx="14" fill="#12121a" />
      </g>
      <text
        x="155"
        y="145"
        fill="#fff"
        font-family="monospace"
        font-size="15"
        text-anchor="middle"
        stroke="none"
      >
        API externa
      </text>
      <text
        x="485"
        y="145"
        fill="#fff"
        font-family="monospace"
        font-size="15"
        text-anchor="middle"
        stroke="none"
      >
        Tu base
      </text>
      <path
        d="M205 92Q320 30 432 90"
        stroke="#7cc4ff"
        stroke-width="3"
        :marker-end="`url(#${uid}-ar)`"
      />
      <path
        d="M435 190Q320 250 208 192"
        stroke="#7cc4ff"
        stroke-width="3"
        :marker-end="`url(#${uid}-ar)`"
      />
      <text
        x="320"
        y="145"
        fill="#6ee7a8"
        font-family="monospace"
        font-size="15"
        text-anchor="middle"
        stroke="none"
      >
        upsert ✓
      </text>
      <text
        x="320"
        y="250"
        fill="#7cc4ff"
        font-family="monospace"
        font-size="15"
        text-anchor="middle"
        stroke="none"
      >
        cursor
      </text>
    </g>

    <!-- IA -->
    <g
      v-else-if="slug === 'programar-con-ia-devin-claude-jarvis'"
      fill="none"
      stroke-linecap="round"
    >
      <g stroke="#7cc4ff" stroke-width="3">
        <path d="M180 140H255M385 140H460" stroke-dasharray="2 10" />
      </g>
      <g stroke="#fff" stroke-width="2.5">
        <rect x="50" y="100" width="130" height="80" rx="14" fill="#12121a" />
        <rect x="460" y="100" width="130" height="80" rx="14" fill="#12121a" />
        <circle cx="320" cy="140" r="62" :fill="`url(#${uid}-red)`" />
      </g>
      <text
        x="115"
        y="145"
        fill="#fff"
        font-family="monospace"
        font-size="15"
        text-anchor="middle"
        stroke="none"
      >
        Devin
      </text>
      <text
        x="525"
        y="145"
        fill="#fff"
        font-family="monospace"
        font-size="15"
        text-anchor="middle"
        stroke="none"
      >
        Claude
      </text>
      <text
        x="320"
        y="145"
        fill="#fff"
        font-family="monospace"
        font-size="15"
        text-anchor="middle"
        stroke="none"
      >
        Jarvis
      </text>
      <text
        x="320"
        y="240"
        fill="#6ee7a8"
        font-family="monospace"
        font-size="15"
        text-anchor="middle"
        stroke="none"
      >
        tú revisas ✓
      </text>
    </g>

    <!-- Trading → arquitectura -->
    <g v-else fill="none" stroke-linecap="round">
      <g stroke-width="3">
        <g stroke="#6ee7a8">
          <path d="M90 150V210M90 165h0" />
          <rect x="80" y="165" width="20" height="30" fill="#6ee7a8" />
        </g>
        <g stroke="#ff8a8a">
          <path d="M150 120V200" />
          <rect x="140" y="135" width="20" height="45" fill="#ff8a8a" />
        </g>
        <g stroke="#6ee7a8">
          <path d="M210 100V180" />
          <rect x="200" y="115" width="20" height="45" fill="#6ee7a8" />
        </g>
        <g stroke="#ff8a8a">
          <path d="M270 110V200" />
          <rect x="260" y="125" width="20" height="55" fill="#ff8a8a" />
        </g>
        <g stroke="#6ee7a8">
          <path d="M330 70V160" />
          <rect x="320" y="85" width="20" height="55" fill="#6ee7a8" />
        </g>
        <g stroke="#6ee7a8">
          <path d="M390 55V140" />
          <rect x="380" y="70" width="20" height="50" fill="#6ee7a8" />
        </g>
      </g>
      <path
        d="M60 225H430"
        stroke="#ff8a8a"
        stroke-width="2.5"
        stroke-dasharray="8 8"
      />
      <text
        x="435"
        y="230"
        fill="#ff8a8a"
        font-family="monospace"
        font-size="13"
        stroke="none"
      >
        stop
      </text>
      <g transform="translate(480 70)">
        <path
          d="M50 0l50 18v50c0 36-24 62-50 74C24 130 0 104 0 68V18z"
          fill="#12121a"
          stroke="#7cc4ff"
          stroke-width="3"
        />
        <path d="M30 70l16 16 28-32" stroke="#6ee7a8" stroke-width="5" />
      </g>
    </g>
  </svg>
</template>

<script setup lang="ts">
import { useId } from "vue";

defineProps<{ slug: string; label: string }>();
const uid = `pcv${useId()}`;
</script>

<style scoped>
.pcv {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
