<script setup>
import EyebrowLabel from './EyebrowLabel.vue'

// Figma "Section Header": eyebrow + h2 + optionele beschrijving (slot).
defineProps({
  eyebrow: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  // Id voor de h2, zodat de sectie er met aria-labelledby naar kan verwijzen.
  titleId: {
    type: String,
    required: true,
  },
  align: {
    type: String,
    default: 'start',
    validator: (value) => ['start', 'center'].includes(value),
  },
})
</script>

<template>
  <header class="section-heading" :class="`section-heading--${align}`">
    <EyebrowLabel>{{ eyebrow }}</EyebrowLabel>
    <h2 :id="titleId" class="section-heading__title text-heading-h2">{{ title }}</h2>
    <p v-if="$slots.default" class="section-heading__text text-body-default">
      <slot />
    </p>
  </header>
</template>

<style scoped>
.section-heading {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.section-heading--center {
  align-items: center;
  text-align: center;
}

.section-heading__title {
  color: var(--color-text-primary);
}

.section-heading__text {
  color: var(--color-text-secondary);
}
</style>
