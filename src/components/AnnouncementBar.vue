<script setup>
import { X } from 'lucide-vue-next'

// Figma-component "Announcement Bar". Het component beslist niet zelf of het zichtbaar is:
// het meldt enkel "close" en de ouder (App.vue) verbergt het.
defineProps({
  message: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['close'])
</script>

<template>
  <section class="announcement-bar" aria-label="Aankondiging">
    <p class="announcement-bar__message">{{ message }}</p>
    <button
      type="button"
      class="announcement-bar__close"
      aria-label="Aankondiging sluiten"
      @click="emit('close')"
    >
      <X :size="18" aria-hidden="true" />
    </button>
  </section>
</template>

<style scoped>
.announcement-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding-block: var(--space-3);
  padding-inline: var(--layout-gutter);
  background-color: var(--color-bg-inverse);
  color: var(--color-text-on-inverse);
}

/* Mobiel: Caption/Default (12 px), tekst mag over meerdere regels lopen. */
.announcement-bar__message {
  margin: 0;
  font-size: var(--font-caption-default-size);
  line-height: var(--font-caption-default-line-height);
}

/* Minstens 24 × 24 px klikoppervlak (WCAG 2.5.8), het icoon zelf is 18 px zoals in Figma. */
.announcement-bar__close {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: var(--radius-sm);
  background: none;
  color: var(--color-icon-on-inverse);
  cursor: pointer;
}

/* De standaard teal focusrand valt weg op de donkere balk; gebruik de tekstkleur. */
.announcement-bar__close:focus-visible {
  outline-color: var(--color-text-on-inverse);
}

/* Desktop: Body/Small (14 px). */
@media (min-width: 768px) {
  .announcement-bar__message {
    font-size: var(--font-body-small-size);
    line-height: var(--font-body-small-line-height);
  }
}
</style>
