<script setup>
import { Star } from 'lucide-vue-next'

// Figma "Rating": vijf "Star"-instances, Filled of Empty.
defineProps({
  rating: {
    type: Number,
    required: true,
    validator: (value) => Number.isInteger(value) && value >= 1 && value <= 5,
  },
})
</script>

<template>
  <span class="star-rating">
    <span class="visually-hidden">{{ rating }} van 5 sterren</span>
    <Star
      v-for="position in 5"
      :key="position"
      :size="18"
      :stroke-width="1.5"
      fill="currentColor"
      class="star-rating__star"
      :class="{ 'star-rating__star--filled': position <= rating }"
      aria-hidden="true"
    />
  </span>
</template>

<style scoped>
.star-rating {
  display: inline-flex;
  flex-shrink: 0;
  gap: 2px;
}

.star-rating__star {
  color: var(--color-icon-rating-empty);
}

/* Lege ster in Figma: enkel de omtrek. */
.star-rating__star:not(.star-rating__star--filled) {
  fill: none;
}

.star-rating__star--filled {
  color: var(--color-icon-rating);
}
</style>
