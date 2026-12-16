<script setup>
// Figma "Tag": genrelabel op een reviewkaart.
defineProps({
  genre: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <span class="tag text-caption-tag">{{ genre }}</span>
</template>

<style scoped>
.tag {
  display: inline-block;
  flex-shrink: 0;
  padding: var(--space-1) var(--space-3);
  border-radius: var(--radius-full);
  background-color: var(--color-bg-brand-subtle);
  color: var(--color-text-brand);
  white-space: nowrap;
}
</style>
