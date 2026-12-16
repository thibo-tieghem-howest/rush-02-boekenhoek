<script setup>
// Figma "Stat": kerncijfer met label. Hoort in een <dl> (beschrijvingslijst).
defineProps({
  value: {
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
  <!-- In de HTML komt het label (dt) eerst, zoals een schermlezer het best voorleest;
       visueel staat het cijfer bovenaan dankzij column-reverse. -->
  <div class="stat">
    <dt class="stat__label text-body-small">{{ label }}</dt>
    <dd class="stat__value text-stat-number">{{ value }}</dd>
  </div>
</template>

<style scoped>
.stat {
  display: flex;
  flex-direction: column-reverse;
  gap: var(--space-1);
  white-space: nowrap;
}

.stat__label {
  color: var(--color-text-secondary);
}

.stat__value {
  margin: 0;
  color: var(--color-text-brand);
}
</style>
