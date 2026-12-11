<template>
  <div v-if="enabled" class="cur" aria-hidden="true">
    <div
      ref="ring"
      class="cur__ring"
      :class="{
        'is-hover': hover,
        'is-down': down,
        'is-hidden': hidden,
        'is-text': text
      }"
    >
      <svg ref="chip" viewBox="0 0 40 40" width="44" height="44">
        <circle cx="20" cy="20" r="18" fill="#c8102e" />
        <g
          stroke="#fff"
          stroke-width="4"
          stroke-dasharray="5.2 5.2"
          fill="none"
        >
          <circle cx="20" cy="20" r="15.5" />
        </g>
        <circle
          cx="20"
          cy="20"
          r="10.5"
          fill="#0d0d10"
          stroke="#7cc4ff"
          stroke-width="1.5"
        />
        <text
          x="20"
          y="23.6"
          text-anchor="middle"
          font-size="9"
          font-weight="800"
          fill="#fff"
          font-family="Inter, sans-serif"
        >
          RCR
        </text>
      </svg>
    </div>
    <div
      ref="dot"
      class="cur__dot"
      :class="{ 'is-hidden': hidden || text }"
    ></div>
    <div ref="tag" class="cur__tag" :class="{ 'is-on': !!label && !hidden }">{{
      label
    }}</div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

const enabled = ref(false);
const hover = ref(false);
const down = ref(false);
const hidden = ref(true);
const text = ref(false);
const label = ref("");
const ring = ref<HTMLElement | null>(null);
const chip = ref<SVGElement | null>(null);
const dot = ref<HTMLElement | null>(null);
const tag = ref<HTMLElement | null>(null);

const SUITS = ["♠", "♥", "♦", "♣"];
const INTERACTIVE = "a, button, [role='button'], summary, label, .pc, .lay";
let raf = 0;
let mx = 0,
  my = 0; // puntero
let tx = 0,
  ty = 0; // objetivo del aro (con imán)
let x = 0,
  y = 0; // posición del aro
let rot = 0;
let lastSuit = 0;

function labelFor(t: Element): string {
  const el = t.closest<HTMLElement>("[data-cursor]");
  if (el) return el.dataset.cursor ?? "";
  if (t.closest("input, textarea, select")) return "";
  if (t.closest(".pc")) return "elegir ♠";
  if (t.closest("a[href^='mailto:']")) return "escribir ✉";
  if (t.closest("a[target='_blank'], a[href^='http']")) return "abrir ↗";
  if (t.closest("a")) return "ir →";
  if (t.closest("button, [role='button'], summary")) return "clic";
  return "";
}

function onMove(e: PointerEvent) {
  mx = e.clientX;
  my = e.clientY;
  hidden.value = false;
  const t = e.target as Element | null;
  if (!t || !t.closest) return;
  text.value = !!t.closest("input, textarea, select");
  const it = t.closest<HTMLElement>(INTERACTIVE);
  hover.value = !!it;
  label.value = it ? labelFor(t) : "";
  // imán: el aro se inclina hacia el centro de elementos pequeños
  tx = mx;
  ty = my;
  if (it) {
    const r = it.getBoundingClientRect();
    if (r.width < 260 && r.height < 90) {
      tx = mx + (r.left + r.width / 2 - mx) * 0.35;
      ty = my + (r.top + r.height / 2 - my) * 0.35;
    }
  }
  // estela de palos mientras te mueves rápido
  const now = performance.now();
  if (now - lastSuit > 90 && Math.hypot(e.movementX, e.movementY) > 14) {
    lastSuit = now;
    spawn(mx, my, 1, 22, 600, 0.7);
  }
}

function spawn(
  px: number,
  py: number,
  n: number,
  dist: number,
  ms: number,
  size: number
) {
  for (let i = 0; i < n; i++) {
    const s = SUITS[Math.floor(Math.random() * 4)]!;
    const p = document.createElement("span");
    p.textContent = s;
    p.className = "cur-p";
    const red = s === "♥";
    const blue = s === "♦";
    p.style.cssText = `position:fixed;left:${px}px;top:${py}px;z-index:9998;pointer-events:none;font:900 ${16 * size + 6}px 'Playfair Display Variable',serif;color:${red ? "#ff4d6a" : blue ? "#7cc4ff" : "#fff"};text-shadow:0 2px 8px #000a;`;
    document.body.appendChild(p);
    const a = Math.random() * Math.PI * 2;
    const d = dist * (0.5 + Math.random());
    p.animate(
      [
        {
          transform: "translate(-50%,-50%) scale(.4) rotate(0deg)",
          opacity: 1
        },
        {
          transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d + 14}px)) scale(1) rotate(${(Math.random() - 0.5) * 240}deg)`,
          opacity: 0
        }
      ],
      { duration: ms, easing: "cubic-bezier(.2,.8,.3,1)" }
    ).finished.then(
      () => p.remove(),
      () => p.remove()
    );
  }
}

function onDown(e: PointerEvent) {
  down.value = true;
  spawn(e.clientX, e.clientY, 9, 70, 800, 1);
}
const onUp = () => (down.value = false);
const onLeave = () => (hidden.value = true);

function tick() {
  const dx = tx - x;
  x += dx * 0.2;
  y += (ty - y) * 0.2;
  rot += dx * 0.5 + (hover.value ? 3 : 0.7);
  if (ring.value)
    ring.value.style.transform = `translate3d(${x - 22}px, ${y - 22}px, 0)`;
  if (chip.value)
    (chip.value as unknown as HTMLElement).style.transform =
      `rotate(${rot}deg)`;
  if (dot.value)
    dot.value.style.transform = `translate3d(${mx - 3}px, ${my - 3}px, 0)`;
  if (tag.value)
    tag.value.style.transform = `translate3d(${x + 30}px, ${y + 14}px, 0)`;
  raf = requestAnimationFrame(tick);
}

onMounted(() => {
  const ok =
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!ok) return;
  enabled.value = true;
  document.documentElement.classList.add("has-cursor");
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", onDown);
  window.addEventListener("pointerup", onUp);
  document.documentElement.addEventListener("mouseleave", onLeave);
  raf = requestAnimationFrame(tick);
});
onBeforeUnmount(() => {
  cancelAnimationFrame(raf);
  document.documentElement.classList.remove("has-cursor");
  window.removeEventListener("pointermove", onMove);
  window.removeEventListener("pointerdown", onDown);
  window.removeEventListener("pointerup", onUp);
  document.documentElement.removeEventListener("mouseleave", onLeave);
});
</script>

<style lang="scss">
html.has-cursor,
html.has-cursor * {
  cursor: none !important;
}
html.has-cursor input,
html.has-cursor textarea,
html.has-cursor select {
  cursor: text !important;
}
.cur__ring,
.cur__dot,
.cur__tag {
  position: fixed;
  left: 0;
  top: 0;
  z-index: 9999;
  pointer-events: none;
  will-change: transform;
}
.cur__ring {
  width: 44px;
  height: 44px;
  filter: drop-shadow(0 4px 10px #000a);
  transition: opacity 0.25s;
}
.cur__ring svg {
  display: block;
  transition: scale 0.3s cubic-bezier(0.3, 1.6, 0.5, 1);
}
.cur__ring.is-hover svg {
  scale: 1.45;
}
.cur__ring.is-down svg {
  scale: 0.75;
}
.cur__ring.is-text svg {
  scale: 0.5;
  opacity: 0.5;
}
.cur__ring.is-hidden,
.cur__dot.is-hidden {
  opacity: 0;
}
.cur__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 0 2px #1b3a94;
  transition: opacity 0.2s;
}
.cur__tag {
  font-family: var(--f-mono, monospace);
  font-size: 12px;
  letter-spacing: 1px;
  color: #fff;
  background: #1b3a94;
  border: 1px solid #7cc4ff;
  border-radius: 999px;
  padding: 3px 10px;
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.2s;
}
.cur__tag.is-on {
  opacity: 1;
}
</style>
