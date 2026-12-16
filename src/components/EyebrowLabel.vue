<template>
  <!-- Figma: tekststijl Label/Eyebrow in text/accent, boven elke sectietitel. -->
  <p class="eyebrow text-label-eyebrow"><slot /></p>
</template>

<style scoped>
.eyebrow {
  color: var(--color-text-accent);
}
</style>
