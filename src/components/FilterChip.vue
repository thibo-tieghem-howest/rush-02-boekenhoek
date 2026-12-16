<script setup>
// Figma "Chip": State Default / Hover / Active. Een toggle-knop: aria-pressed geeft de status door.
defineProps({
  label: {
    type: String,
    required: true,
  },
  isActive: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <button
    type="button"
    class="chip text-body-default"
    :class="{ 'chip--active': isActive }"
    :aria-pressed="isActive"
  >
    {{ label }}
  </button>
</template>

<style scoped>
.chip {
  padding: var(--space-2) var(--space-5);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-full);
  background-color: var(--color-bg-surface);
  color: var(--color-text-primary);
  font-family: inherit;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;
}

.chip:hover {
  border-color: var(--color-border-control);
  background-color: var(--color-bg-hover);
}

/* Actief: gevuld, zonder rand (in Figma 2 px kleiner dan Default). */
.chip--active,
.chip--active:hover {
  padding: calc(var(--space-2) + 1px) calc(var(--space-5) + 1px);
  border: 0;
  background-color: var(--color-bg-brand);
  color: var(--color-text-on-brand);
}
</style>
