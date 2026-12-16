<script setup>
// Figma "Feature Card": icoon (INSTANCE_SWAP in Figma → hier een component als prop),
// titel en beschrijving.
defineProps({
  icon: {
    type: [Object, Function],
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <article class="feature-card">
    <span class="feature-card__badge" aria-hidden="true">
      <component :is="icon" :size="22" />
    </span>
    <div class="feature-card__text">
      <h3 class="feature-card__title text-heading-h4">{{ title }}</h3>
      <p class="feature-card__description text-body-default">{{ description }}</p>
    </div>
  </article>
</template>

<style scoped>
.feature-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding: var(--space-7);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-lg);
  background-color: var(--color-bg-surface);
  /* Bij een ankerlink niet vlak onder de bovenrand van het scherm stoppen. */
  scroll-margin-top: var(--space-6);
}

.feature-card__badge {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: var(--radius-full);
  background-color: var(--color-bg-brand-subtle);
  color: var(--color-icon-brand);
}

.feature-card__text {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.feature-card__title {
  color: var(--color-text-primary);
}

.feature-card__description {
  color: var(--color-text-secondary);
}
</style>
