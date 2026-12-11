<template>
  <section id="contacto" class="csec rv">
    <div class="csec__info">
      <div class="sec-label"><span class="suit">♠</span> CONTACTO</div>
      <h2 class="h2-xl">Cuéntame qué vamos a construir.</h2>
      <p class="lede">
        Describe tu idea o el problema que quieres resolver y te respondo con un
        plan claro, normalmente en menos de 24 horas.
      </p>
      <ul class="csec__facts">
        <li><span class="suit">✓</span> Respuesta en menos de 24 h</li>
        <li><span class="suit">✓</span> Proyecto cerrado u horas / retainer</li>
        <li
          ><span class="suit">✓</span> Remoto · {{ SITE.location.city }} ({{
            SITE.location.tz
          }}) · ES / EN</li
        >
      </ul>
    </div>
    <div class="csec__form">
      <ContactForm />
    </div>
  </section>
</template>

<script setup lang="ts">
import ContactForm from "@/components/ContactForm.vue";
import { SITE } from "@/config/site";
</script>

<style scoped lang="scss">
.csec {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
  background: #0e0e15;
  border: 1px solid var(--line);
  border-radius: 26px;
  padding: clamp(24px, 5vw, 56px);
  margin-bottom: 48px;
}
.csec__info {
  flex: 1 1 320px;
  min-width: 0;
}
.csec__form {
  flex: 1 1 420px;
  min-width: 0;
}
.csec__facts {
  list-style: none;
  padding: 0;
  margin: 24px 0 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  color: var(--ink);
  font-size: 16px;
}
.csec__facts .suit {
  color: var(--ac);
}
</style>
