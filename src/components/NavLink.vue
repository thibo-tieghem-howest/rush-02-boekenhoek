<script setup>
// Figma-component "Nav Link": State Default / Hover.
defineProps({
  href: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <a class="nav-link" :href="href">{{ label }}</a>
</template>

<style scoped>
.nav-link {
  display: inline-block;
  padding-block: var(--space-2);
  color: var(--color-text-primary);
  font-size: var(--font-label-nav-size);
  font-weight: var(--font-label-nav-weight);
  line-height: var(--font-label-nav-line-height);
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.15s ease;
}

.nav-link:hover {
  color: var(--color-text-brand);
}
</style>
