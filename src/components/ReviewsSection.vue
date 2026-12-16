<script setup>
import { ref } from 'vue'
import { ALL_GENRES, useReviews } from '../composables/useReviews.js'
import ReviewForm from './ReviewForm.vue'
import ReviewList from './ReviewList.vue'
import SectionHeading from './SectionHeading.vue'

const { reviews } = useReviews()

// Filter en sortering staan hier, zodat ze na een nieuwe review gereset kunnen worden:
// zo staat de nieuwe review gegarandeerd bovenaan (spec review-list).
const selectedGenre = ref(ALL_GENRES)
const sortOrder = ref('newest')

function showNewestReviews() {
  selectedGenre.value = ALL_GENRES
  sortOrder.value = 'newest'
}
</script>

<template>
  <section id="reviews" class="reviews" aria-labelledby="reviews-title">
    <SectionHeading
      eyebrow="Reviews"
      title="Laat een review achter voor de volgende lezer"
      title-id="reviews-title"
    >
      {{ reviews.length }} reviews van leden uit onze leesclub.
    </SectionHeading>

    <div class="reviews__content">
      <ReviewForm class="reviews__form" @submitted="showNewestReviews" />
      <ReviewList v-model:genre="selectedGenre" v-model:sort="sortOrder" />
    </div>
  </section>
</template>

<style scoped>
.reviews {
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
  padding-block: var(--space-12);
  padding-inline: var(--layout-gutter);
  background-color: var(--color-bg-section);
}

.reviews__content {
  display: grid;
  gap: var(--space-8);
}

@media (min-width: 768px) {
  .reviews {
    gap: var(--space-10);
    padding-block: var(--space-16);
  }
}

/* Desktop: formulier 400 px links, lijst vult de rest. */
@media (min-width: 1024px) {
  .reviews__content {
    grid-template-columns: 400px minmax(0, 1fr);
    align-items: start;
  }
}
</style>
