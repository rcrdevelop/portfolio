<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 120 120"
    role="img"
    aria-label="Logo RCR Develop"
  >
    <circle cx="60" cy="60" r="56" fill="#C8102E" />
    <circle
      cx="60"
      cy="60"
      r="47"
      fill="none"
      stroke="#fff"
      stroke-width="9"
      stroke-dasharray="14 14"
    />
    <circle
      cx="60"
      cy="60"
      r="36"
      fill="#0B0F1A"
      stroke="#3B82F6"
      stroke-width="3"
    />
    <text
      x="60"
      y="69"
      text-anchor="middle"
      font-family="Space Grotesk, Inter Variable, sans-serif"
      font-weight="700"
      font-size="25"
      fill="#fff"
    >
      RCR
    </text>
  </svg>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ size?: number }>(), { size: 42 });
</script>
