<script setup>
import { BookOpen } from 'lucide-vue-next'
</script>

<template>
  <!-- href="#" brengt de bezoeker terug naar de bovenkant van de pagina. -->
  <a class="site-logo" href="#">
    <span class="site-logo__mark" aria-hidden="true">
      <BookOpen :size="20" />
    </span>
    <span class="site-logo__name">Boekenhoek</span>
  </a>
</template>

<style scoped>
.site-logo {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  color: var(--color-text-primary);
  text-decoration: none;
}

.site-logo__mark {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 38px;
  height: 38px;
  border-radius: var(--radius-full);
  background-color: var(--color-illustration-orange);
  color: var(--color-icon-on-accent);
}

.site-logo__name {
  font-size: var(--font-title-logo-size);
  font-weight: var(--font-title-logo-weight);
  line-height: var(--font-title-logo-line-height);
  white-space: nowrap;
}
</style>
