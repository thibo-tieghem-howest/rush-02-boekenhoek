<script setup>
import { CircleAlert } from 'lucide-vue-next'

// Figma "Input" → laag "Error": alert-icoon + Caption/Default in text/error.
defineProps({
  id: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <p :id="id" class="field-error text-caption-default">
    <CircleAlert :size="14" aria-hidden="true" class="field-error__icon" />
    {{ message }}
  </p>
</template>

<style scoped>
.field-error {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  color: var(--color-text-error);
}

.field-error__icon {
  flex-shrink: 0;
}
</style>
